import { Request, Response } from 'express';
import { AppError } from '../helpers/app.error';
import { EntidadeService } from '../services/entidade.service';
import { LoginService } from '../services/login.service';
import { EntidadeTipo } from '../repositories/entidade.repository';
import { AprovacaoService } from '../services/aprovacao.service';
import { Solicitacao } from '../repositories/models/solicitacao';
import { verifyJwtToken } from '../helpers/jwt';
import { NotificacaoService } from '../services/notificacao.service';
import { NotificacaoRecord } from '../repositories/notificacao.repository';
import { DashboardService } from '../services/dashboard.service';
import { DashboardRepository } from '../repositories/dashboard.repository';
import { UserRepository } from '../repositories/user.repository';

type UsuarioSessao = {
  id: number | null;
  nome: string;
  email: string;
  perfil: string;
};

type EntidadeView = Record<string, unknown> & {
  id?: number;
  nome?: string;
  cpf?: string;
  cnpj?: string;
  telefone?: string;
  email?: string;
  cidade?: string;
  estado?: string;
  status?: string;
  responsavel_id?: number;
  atualizado_em?: string | Date;
  tipoCadastro?: EntidadeTipo;
};

type CadastroTipo = EntidadeTipo | 'ambos';

type SolicitacaoView = Solicitacao & {
  solicitante: string;
  tipo: string;
  contrato: string;
  responsavel: string;
  dataSolicitacao: string;
  statusLabel: string;
  statusClasse: string;
  iniciaisResponsavel: string;
  comparacoes: Array<{
    campo: string;
    atual: string;
    solicitado: string;
    status: string;
  }>;
};

type NotificacaoView = NotificacaoRecord & {
  categoria: string;
  statusLabel: string;
  tempo: string;
  icon: string;
};

type GrupoNotificacao = {
  titulo: string;
  notificacoes: NotificacaoView[];
};

function wantsHtml(req: Request): boolean {
  return req.accepts(['html', 'json']) === 'html';
}

function getErrorMessage(error: unknown): string {
  if (error instanceof AppError || error instanceof Error) {
    return error.message;
  }
  return 'Nao foi possivel processar a solicitacao.';
}

function readCookie(req: Request, name: string): string | null {
  const header = req.headers.cookie;
  if (!header) return null;

  const cookie = header
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
}

function usuarioAtual(req: Request): UsuarioSessao | null {
  if (process.env.NODE_ENV === 'test') {
    const id = Number(req.headers['x-usuario-id']);
    const nome = req.headers['x-usuario-nome'];
    const perfil = req.headers['x-usuario-perfil'];

    if (Number.isInteger(id) && typeof nome === 'string' && typeof perfil === 'string') {
      return {
        id,
        nome,
        email: typeof req.headers['x-usuario-email'] === 'string' ? req.headers['x-usuario-email'] : '',
        perfil,
      };
    }
  }

  const token = readCookie(req, 'atvos_token') ?? readCookie(req, 'access_token');
  if (!token) return null;

  try {
    const payload = verifyJwtToken(token);
    return {
      id: payload.id,
      nome: payload.nome,
      email: payload.email,
      perfil: payload.perfil,
    };
  } catch {
    return null;
  }
}

function requireUsuario(req: Request, res: Response): UsuarioSessao | null {
  const usuario = usuarioAtual(req);
  if (!usuario) {
    res.redirect('/login?error=sessao');
    return null;
  }
  applyPermissionLocals(res, usuario);
  return usuario;
}

function applyPermissionLocals(res: Response, usuario: UsuarioSessao): void {
  res.locals.usuario = usuario;
  res.locals.canAccessSolicitacoes = canAccessSolicitacoes(usuario);
  res.locals.canAccessNotificacoes = canAccessNotificacoes(usuario);
  res.locals.canAccessConsulta = canAccessConsulta(usuario);
  res.locals.canAccessCadastro = canAccessCadastro(usuario);
  res.locals.canAccessPerfil = true;
  res.locals.canAccessInicio = true;
}

function asTipo(value: unknown): EntidadeTipo {
  return value === 'fornecedores' ? 'fornecedores' : 'parceiro';
}

function asCadastroTipo(value: unknown): CadastroTipo {
  if (value === 'ambos') return 'ambos';
  return asTipo(value);
}

function sanitizeText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function sanitizeNumber(value: unknown): number | undefined {
  const text = sanitizeText(value);
  if (!text) return undefined;
  const parsed = Number(text.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : undefined;
}

function sanitizeBoolean(value: unknown): boolean | undefined {
  if (value === 'true' || value === 'sim' || value === 'on') return true;
  if (value === 'false' || value === 'nao') return false;
  return undefined;
}

function montarPayload(req: Request, usuario: UsuarioSessao): Record<string, unknown> {
  const body = req.body as Record<string, unknown>;
  return {
    nome: sanitizeText(body.nome),
    cpf: sanitizeText(body.cpf),
    cnpj: sanitizeText(body.cnpj),
    telefone: sanitizeText(body.telefone),
    email: sanitizeText(body.email),
    cidade: sanitizeText(body.cidade),
    estado: sanitizeText(body.estado),
    unidade: sanitizeText(body.unidade),
    fazenda: sanitizeText(body.fazenda),
    nome_empresa: sanitizeText(body.nome_empresa),
    sigla_empresa: sanitizeText(body.sigla_empresa),
    instancia: sanitizeText(body.instancia),
    nome_contrato: sanitizeText(body.nome_contrato),
    codigo_fornecedor: sanitizeText(body.codigo_fornecedor),
    data_nascimento: sanitizeText(body.data_nascimento),
    observacoes: sanitizeText(body.observacoes),
    acesso_portal: sanitizeBoolean(body.acesso_portal),
    area_contratada: sanitizeNumber(body.area_contratada),
    area_potencial: sanitizeNumber(body.area_potencial),
    volume_fornecimento: sanitizeNumber(body.volume_fornecimento),
    status: sanitizeText(body.status) ?? 'ativo',
    responsavel_id: usuario.id ?? sanitizeNumber(body.responsavel_id) ?? 1,
  };
}

function stripUndefined(payload: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== undefined));
}

function formatDate(value: unknown): string {
  if (!value) return '-';
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? '-' : date.toLocaleDateString('pt-BR');
}

function formatDateTime(value: unknown): string {
  if (!value) return '-';
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime())
    ? '-'
    : date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
}

function relativeDate(value: unknown): string {
  if (!value) return '-';
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return '-';

  const diffMs = Date.now() - date.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) return 'agora';
  if (diffMs < hour) return `ha ${Math.floor(diffMs / minute)} min`;
  if (diffMs < day) return `ha ${Math.floor(diffMs / hour)} hora${Math.floor(diffMs / hour) > 1 ? 's' : ''}`;
  if (diffMs < 7 * day) return `${Math.floor(diffMs / day)} dias atras`;

  return formatDateTime(date);
}

function canAccessSolicitacoes(usuario: UsuarioSessao): boolean {
  return isAdministrador(usuario);
}

function canAccessNotificacoes(usuario: UsuarioSessao): boolean {
  return isAdministrador(usuario);
}

function canAccessConsulta(usuario: UsuarioSessao): boolean {
  return isAdministrador(usuario) || isCoordenador(usuario);
}

function canAccessCadastro(usuario: UsuarioSessao): boolean {
  return isAdministrador(usuario) || isCoordenador(usuario) || isOperador(usuario);
}

function normalizePerfil(perfil: string): string {
  return perfil
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function isAdministrador(usuario: UsuarioSessao): boolean {
  return ['administrador', 'admin'].includes(normalizePerfil(usuario.perfil));
}

function isCoordenador(usuario: UsuarioSessao): boolean {
  return normalizePerfil(usuario.perfil) === 'coordenador';
}

function isOperador(usuario: UsuarioSessao): boolean {
  return normalizePerfil(usuario.perfil) === 'operador';
}

function renderAccessDenied(res: Response, usuario: UsuarioSessao, message: string): void {
  res.status(403).render('erro/index', {
    usuario,
    canAccessSolicitacoes: canAccessSolicitacoes(usuario),
    canAccessNotificacoes: canAccessNotificacoes(usuario),
    canAccessPerfil: true,
    title: 'Acesso restrito',
    message,
  });
}

function requireCadastro(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  if (!canAccessCadastro(usuario)) {
    renderAccessDenied(res, usuario, 'Seu perfil nao possui acesso a esta area.');
    return null;
  }

  return usuario;
}

function requireConsulta(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  if (!canAccessConsulta(usuario)) {
    renderAccessDenied(res, usuario, 'Seu perfil nao possui acesso a esta area.');
    return null;
  }

  return usuario;
}

function requireEdicao(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  if (!isAdministrador(usuario) && !isCoordenador(usuario)) {
    renderAccessDenied(res, usuario, 'Seu perfil nao possui acesso a esta area.');
    return null;
  }

  return usuario;
}

function requireFullProfile(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  return usuario;
}

function requireAdmin(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  if (!isAdministrador(usuario)) {
    renderAccessDenied(res, usuario, 'Esta area esta disponivel somente para administradores.');
    return null;
  }

  return usuario;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function valueAsText(value: unknown): string {
  if (value === null || value === undefined || value === '') return '-';
  if (value instanceof Date) return formatDate(value);
  if (typeof value === 'boolean') return value ? 'Sim' : 'Nao';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function firstString(data: Record<string, unknown>, keys: string[], fallback: string): string {
  for (const key of keys) {
    const value = data[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }

  return fallback;
}

function statusLabel(status: Solicitacao['status']): string {
  const labels: Record<Solicitacao['status'], string> = {
    PENDENTE: 'Pendente',
    APROVADA: 'Aprovada',
    REJEITADA: 'Rejeitada',
  };

  return labels[status] ?? status;
}

function statusClasse(status: Solicitacao['status']): string {
  const classes: Record<Solicitacao['status'], string> = {
    PENDENTE: 'pending',
    APROVADA: 'approved',
    REJEITADA: 'rejected',
  };

  return classes[status] ?? 'pending';
}

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return letters || 'AD';
}

function notificacaoIcon(tipo: string, titulo: string): string {
  const text = `${tipo} ${titulo}`.toLowerCase();
  if (text.includes('aprov')) return '/assets/icons/aprovado-icon.svg';
  if (text.includes('reprov') || text.includes('rejeit')) return '/assets/icons/reprova-icon.svg';
  if (text.includes('alter')) return '/assets/icons/altera-icon.svg';
  if (text.includes('atual')) return '/assets/icons/atualiza-icon.svg';
  return '/assets/icons/cadastro-criado-icon.svg';
}

function notificacaoCategoria(tipo: string, titulo: string): string {
  const text = `${tipo} ${titulo}`.toLowerCase();
  if (text.includes('aprov') || text.includes('reprov') || text.includes('rejeit')) return 'aprovacoes';
  if (text.includes('alter') || text.includes('atual')) return 'alteracoes';
  if (text.includes('cadastro')) return 'cadastros';
  return 'geral';
}

function notificacaoStatusLabel(notificacao: NotificacaoRecord): string {
  if (notificacao.lida) return 'Lida';
  if (notificacao.email_status === 'sent') return 'E-mail enviado';
  if (notificacao.email_status === 'failed') return 'Falha no e-mail';
  if (notificacao.email_status === 'pending_smtp') return 'E-mail pendente';
  return 'Nova';
}

function montarNotificacaoView(notificacao: NotificacaoRecord): NotificacaoView {
  const categoria = notificacaoCategoria(notificacao.tipo, notificacao.titulo);

  return {
    ...notificacao,
    categoria,
    statusLabel: notificacaoStatusLabel(notificacao),
    tempo: relativeDate(notificacao.criado_em),
    icon: notificacaoIcon(notificacao.tipo, notificacao.titulo),
  };
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function agruparNotificacoes(notificacoes: NotificacaoView[]): GrupoNotificacao[] {
  const today = startOfDay(new Date());
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const groups: GrupoNotificacao[] = [
    { titulo: 'HOJE', notificacoes: [] },
    { titulo: 'ONTEM', notificacoes: [] },
    { titulo: 'ULTIMOS 7 DIAS', notificacoes: [] },
  ];

  for (const notificacao of notificacoes) {
    const date = new Date(notificacao.criado_em);
    if (date >= today) {
      groups[0].notificacoes.push(notificacao);
    } else if (date >= yesterday) {
      groups[1].notificacoes.push(notificacao);
    } else if (date >= sevenDaysAgo) {
      groups[2].notificacoes.push(notificacao);
    }
  }

  return groups.filter((group) => group.notificacoes.length > 0);
}

function filtrarNotificacoes(rows: NotificacaoView[], query: Request['query']): NotificacaoView[] {
  const categoria = typeof query.tipo === 'string' ? query.tipo : 'todas';

  if (categoria === 'todas') return rows;
  return rows.filter((row) => row.categoria === categoria);
}

function montarComparacoes(solicitacao: Solicitacao): SolicitacaoView['comparacoes'] {
  const data = asRecord(solicitacao.dados_alteracao);
  const comparacoes = data.comparacoes ?? data.alteracoes ?? data.campos;

  if (Array.isArray(comparacoes)) {
    return comparacoes.map((item) => {
      const row = asRecord(item);
      return {
        campo: valueAsText(row.campo ?? row.nome ?? row.label),
        atual: valueAsText(row.atual ?? row.valor_atual ?? row.anterior),
        solicitado: valueAsText(row.solicitado ?? row.valor_solicitado ?? row.novo ?? row.valor),
        status: valueAsText(row.status ?? 'Alterado'),
      };
    });
  }

  if (comparacoes && typeof comparacoes === 'object') {
    return Object.entries(comparacoes as Record<string, unknown>).map(([campo, value]) => {
      const row = asRecord(value);
      return {
        campo,
        atual: valueAsText(row.atual ?? row.valor_atual ?? row.anterior),
        solicitado: valueAsText(row.solicitado ?? row.valor_solicitado ?? row.novo ?? row.valor ?? value),
        status: 'Alterado',
      };
    });
  }

  if (typeof data.campo === 'string') {
    return [{
      campo: data.campo,
      atual: valueAsText(data.valor_atual ?? data.anterior),
      solicitado: valueAsText(data.valor ?? data.novo ?? data.valor_solicitado),
      status: 'Alterado',
    }];
  }

  return [{
    campo: 'Descricao',
    atual: '-',
    solicitado: valueAsText(solicitacao.descricao),
    status: 'Novo valor',
  }];
}

function montarSolicitacaoView(solicitacao: Solicitacao, usuario: UsuarioSessao): SolicitacaoView {
  const data = asRecord(solicitacao.dados_alteracao);
  const responsavel = firstString(data, ['responsavel', 'responsavel_nome', 'aprovador'], usuario.nome);

  return {
    ...solicitacao,
    solicitante: firstString(data, ['solicitante', 'solicitante_nome', 'usuario', 'autor'], 'Solicitante'),
    tipo: firstString(data, ['tipo', 'tipo_solicitacao', 'motivo'], solicitacao.titulo),
    contrato: firstString(data, ['contrato', 'nome_contrato', 'entidade', 'entidade_nome'], solicitacao.titulo),
    responsavel,
    dataSolicitacao: formatDateTime(solicitacao.criado_em),
    statusLabel: statusLabel(solicitacao.status),
    statusClasse: statusClasse(solicitacao.status),
    iniciaisResponsavel: initials(responsavel),
    comparacoes: montarComparacoes(solicitacao),
  };
}

function montarComparacoesAlteracao(
  atual: Record<string, unknown>,
  solicitado: Record<string, unknown>,
): SolicitacaoView['comparacoes'] {
  return Object.entries(solicitado).map(([campo, valorSolicitado]) => ({
    campo,
    atual: valueAsText(atual[campo]),
    solicitado: valueAsText(valorSolicitado),
    status: 'Pendente',
  }));
}

async function notificarAdministradores(solicitacao: Solicitacao, usuario: UsuarioSessao): Promise<void> {
  const repository = new UserRepository();
  const administradores = await repository.listarPorPerfis(['administrador', 'admin']);

  await Promise.all(administradores.map((administrador) =>
    NotificacaoService.criar({
      destinatarioId: administrador.id,
      titulo: 'Nova solicitacao de alteracao',
      tipo: 'alteracoes',
      mensagem: `${usuario.nome} enviou a solicitacao #${solicitacao.id} para analise administrativa.`,
      aprovacaoId: null,
    }),
  ));
}

function filtrarSolicitacoes(rows: SolicitacaoView[], query: Request['query']): SolicitacaoView[] {
  const busca = typeof query.busca === 'string' ? query.busca.trim().toLowerCase() : '';
  const status = typeof query.status === 'string' ? query.status.toUpperCase() : 'TODOS';
  const tipo = typeof query.tipo === 'string' ? query.tipo.trim().toLowerCase() : 'todos';

  return rows.filter((row) => {
    const matchesBusca = !busca || [
      row.solicitante,
      row.tipo,
      row.contrato,
      row.titulo,
      row.descricao,
    ].filter(Boolean).some((value) => String(value).toLowerCase().includes(busca));

    const matchesStatus = status === 'TODOS' || row.status === status;
    const matchesTipo = tipo === 'todos' || row.tipo.toLowerCase().includes(tipo);

    return matchesBusca && matchesStatus && matchesTipo;
  });
}

function filtrarBusca(rows: EntidadeView[], busca: string): EntidadeView[] {
  if (!busca) return rows;
  const normalized = busca.toLowerCase();
  return rows.filter((row) =>
    [row.nome, row.cpf, row.cnpj, row.email, row.cidade, row.estado]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(normalized)),
  );
}

async function carregarEntidades(tipoFiltro: string, busca: string): Promise<EntidadeView[]> {
  const tipos: EntidadeTipo[] = tipoFiltro === 'todos'
    ? ['parceiro', 'fornecedores']
    : [asTipo(tipoFiltro)];

  const results = await Promise.all(
    tipos.map(async (tipo) => {
      const rows = await EntidadeService.listar(tipo);
      return rows.map((row) => ({ ...row, tipoCadastro: tipo })) as EntidadeView[];
    }),
  );

  return filtrarBusca(results.flat(), busca);
}

export const WebController = {
  loginPage(req: Request, res: Response): void {
    const error = req.query.error === 'sessao'
      ? 'Faca login para acessar o sistema.'
      : null;

    res.render('login/index', {
      error,
      email: '',
    });
  },

  async login(req: Request, res: Response): Promise<Response | void> {
    const loginService = new LoginService();
    const email = sanitizeText(req.body.email) ?? '';
    const senha = sanitizeText(req.body.senha) ?? sanitizeText(req.body.password) ?? '';

    try {
      const token = await loginService.authenticate(email, senha);
      res.cookie('atvos_token', token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000,
      });
      res.cookie('access_token', token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000,
      });

      if (wantsHtml(req)) return res.redirect('/inicio');
      return res.status(200).json({ token });
    } catch (error) {
      if (wantsHtml(req)) {
        return res.status(401).render('login/index', {
          error: getErrorMessage(error),
          email,
        });
      }

      return res.status(401).json({ message: getErrorMessage(error) });
    }
  },

  logout(_req: Request, res: Response): void {
    res.clearCookie('atvos_token');
    res.clearCookie('access_token');
    res.redirect('/login');
  },

  async inicio(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    try {
      const repo = new DashboardRepository();
      const dashService = new DashboardService(repo);
      const [kpis, opcoesFiltro] = await Promise.all([
        dashService.visualizarKpis(usuario as any, {}),
        dashService.obterOpcoesFiltro(usuario as any)
      ]);

      res.render('inicio/index', {
        usuario,
        activePage: 'inicio',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        kpis,
        opcoesFiltro
      });
    } catch(e) {
      res.render('inicio/index', {
        usuario,
        activePage: 'inicio',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        kpis: {},
        opcoesFiltro: { estados: [], fazendas: [] }
      });
    }
  },

  async perfil(req: Request, res: Response): Promise<void> {
    const usuario = requireFullProfile(req, res);
    if (!usuario) return;

    res.render('perfil/index', {
      usuario,
      activePage: 'perfil',
      canAccessSolicitacoes: canAccessSolicitacoes(usuario),
      canAccessNotificacoes: canAccessNotificacoes(usuario),
      canAccessPerfil: true,
    });
  },

  async notificacoes(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    const destinatarioId = usuario.id ?? 0;

    try {
      const notificacoes = (await NotificacaoService.listar(destinatarioId)).map(montarNotificacaoView);
      const filtradas = filtrarNotificacoes(notificacoes, req.query);
      const naoLidas = await NotificacaoService.contarNaoLidas(destinatarioId);
      const filtroAtivo = typeof req.query.tipo === 'string' ? req.query.tipo : 'todas';

      res.render('notificacoes/index', {
        usuario,
        activePage: 'notificacoes',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        grupos: agruparNotificacoes(filtradas),
        notificacoes: filtradas,
        totalNotificacoes: notificacoes.length,
        naoLidas,
        filtroAtivo,
        error: null,
      });
    } catch (error) {
      res.status(500).render('notificacoes/index', {
        usuario,
        activePage: 'notificacoes',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        grupos: [],
        notificacoes: [],
        totalNotificacoes: 0,
        naoLidas: 0,
        filtroAtivo: 'todas',
        error: getErrorMessage(error),
      });
    }
  },

  async marcarNotificacaoLida(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    const id = Number(req.params.id);
    if (Number.isInteger(id) && id > 0 && usuario.id) {
      await NotificacaoService.marcarComoLida(id, usuario.id);
    }

    res.redirect('/notificacoes');
  },

  async marcarTodasNotificacoesLidas(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    if (usuario.id) {
      await NotificacaoService.marcarTodasComoLidas(usuario.id);
    }

    res.redirect('/notificacoes');
  },

  async consulta(req: Request, res: Response): Promise<void> {
    const usuario = requireConsulta(req, res);
    if (!usuario) return;

    const tipo = typeof req.query.tipo === 'string' ? req.query.tipo : 'todos';
    const busca = typeof req.query.busca === 'string' ? req.query.busca.trim() : '';
    const success = typeof req.query.success === 'string' ? req.query.success : null;

    try {
      const entidades = await carregarEntidades(tipo, busca);
      res.render('consulta/index', {
        usuario,
        activePage: 'consulta',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        entidades,
        tipo,
        busca,
        success,
        error: null,
        formatDate,
      });
    } catch (error) {
      res.render('consulta/index', {
        usuario,
        activePage: 'consulta',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        entidades: [],
        tipo,
        busca,
        success: null,
        error: getErrorMessage(error),
        formatDate,
      });
    }
  },

  novoCadastro(req: Request, res: Response): void {
    const usuario = requireCadastro(req, res);
    if (!usuario) return;

    res.render('novo-cadastro/index', {
      usuario,
      activePage: 'cadastro',
      canAccessSolicitacoes: canAccessSolicitacoes(usuario),
      canAccessNotificacoes: canAccessNotificacoes(usuario),
      canAccessPerfil: true,
      values: {},
      tipo: req.query.tipo === 'fornecedores' ? 'fornecedores' : 'parceiro',
      error: null,
    });
  },

  async cadastrar(req: Request, res: Response): Promise<void> {
    const usuario = requireCadastro(req, res);
    if (!usuario) return;

    const tipo = asCadastroTipo(req.body.tipo);
    const payload = stripUndefined(montarPayload(req, usuario));

    try {
      const tipos: EntidadeTipo[] = tipo === 'ambos' ? ['parceiro', 'fornecedores'] : [tipo];
      await Promise.all(tipos.map((tipoCadastro) => EntidadeService.cadastrar(tipoCadastro, payload)));
      res.redirect(`/consulta?tipo=${tipo === 'ambos' ? 'todos' : tipo}&success=cadastrado`);
    } catch (error) {
      res.status(400).render('novo-cadastro/index', {
        usuario,
        activePage: 'cadastro',
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        values: req.body,
        tipo,
        error: getErrorMessage(error),
        formatDate,
      });
    }
  },

  async editar(req: Request, res: Response): Promise<void> {
    const usuario = requireEdicao(req, res);
    if (!usuario) return;

    const tipo = asTipo(req.params.tipo);
    const id = Number(req.params.id);

    try {
      const rows = await EntidadeService.listar(tipo, { id });
      const entidade = rows[0] ?? null;

      if (!entidade) {
        res.redirect('/consulta?error=nao-encontrado');
        return;
      }

      res.render('editar/index', {
        usuario,
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        entidade,
        tipo,
        error: null,
        formatDate,
      });
    } catch (error) {
      res.redirect(`/consulta?error=${encodeURIComponent(getErrorMessage(error))}`);
    }
  },

  async atualizar(req: Request, res: Response): Promise<void> {
    const usuario = requireEdicao(req, res);
    if (!usuario) return;

    const tipo = asTipo(req.params.tipo);
    const id = Number(req.params.id);
    const payload = stripUndefined(montarPayload(req, usuario));

    try {
      if (isCoordenador(usuario)) {
        const rows = await EntidadeService.listar(tipo, { id });
        const entidadeAtual = rows[0] ?? null;

        if (!entidadeAtual) {
          res.redirect('/consulta?error=nao-encontrado');
          return;
        }

        const service = new AprovacaoService();
        const solicitacao = await service.criarSolicitacao({
          titulo: 'Alteracao cadastral',
          descricao: `Solicitacao de alteracao de ${tipo} #${id}`,
          dados_alteracao: {
            tipo: 'Alteracao cadastral',
            entidade_tipo: tipo,
            entidade_id: id,
            entidade: String(entidadeAtual.nome ?? entidadeAtual.nome_contrato ?? `Registro ${id}`),
            contrato: String(entidadeAtual.nome_contrato ?? entidadeAtual.nome ?? `Registro ${id}`),
            solicitante: usuario.nome,
            solicitante_id: usuario.id,
            responsavel: 'Administrador',
            dados_atuais: entidadeAtual,
            dados_solicitados: payload,
            comparacoes: montarComparacoesAlteracao(entidadeAtual, payload),
          },
        });

        await notificarAdministradores(solicitacao, usuario);
        res.redirect(`/consulta?tipo=${tipo}&success=solicitacao`);
        return;
      }

      await EntidadeService.atualizar(tipo, id, payload, usuario.id);
      res.redirect(`/consulta?tipo=${tipo}&success=atualizado`);
    } catch (error) {
      res.status(400).render('editar/index', {
        usuario,
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        canAccessNotificacoes: canAccessNotificacoes(usuario),
        canAccessPerfil: true,
        entidade: { ...req.body, id },
        tipo,
        error: getErrorMessage(error),
        formatDate,
      });
    }
  },

  async excluir(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    const tipo = asTipo(req.params.tipo);
    const id = Number(req.params.id);

    try {
      await EntidadeService.excluir(tipo, id, usuario.id);
      res.redirect(`/consulta?tipo=${tipo}&success=excluido`);
    } catch (error) {
      res.redirect(`/consulta?error=${encodeURIComponent(getErrorMessage(error))}`);
    }
  },

  async solicitacoes(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    try {
      const service = new AprovacaoService();
      const solicitacoes = (await service.listar()).map((row) => montarSolicitacaoView(row, usuario));
      const filtradas = filtrarSolicitacoes(solicitacoes, req.query);

      res.render('solicitacoes/index', {
        usuario,
        activePage: 'solicitacoes',
        canAccessSolicitacoes: true,
        solicitacoes: filtradas,
        totalSolicitacoes: solicitacoes.length,
        filtros: {
          busca: typeof req.query.busca === 'string' ? req.query.busca : '',
          status: typeof req.query.status === 'string' ? req.query.status : 'TODOS',
          tipo: typeof req.query.tipo === 'string' ? req.query.tipo : 'todos',
        },
      });
    } catch (error) {
      res.status(500).render('solicitacoes/index', {
        usuario,
        activePage: 'solicitacoes',
        canAccessSolicitacoes: true,
        solicitacoes: [],
        totalSolicitacoes: 0,
        filtros: { busca: '', status: 'TODOS', tipo: 'todos' },
        error: getErrorMessage(error),
      });
    }
  },

  async avaliarSolicitacao(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.redirect('/solicitacoes?error=solicitacao-invalida');
      return;
    }

    const service = new AprovacaoService();
    const solicitacao = (await service.listar()).find((row) => row.id === id);

    if (!solicitacao) {
      res.status(404).render('erro/index', {
        usuario,
        canAccessSolicitacoes: true,
        title: 'Solicitacao nao encontrada',
        message: 'Nao foi possivel localizar a solicitacao informada.',
      });
      return;
    }

    res.render('avaliar/index', {
      usuario,
      canAccessSolicitacoes: true,
      solicitacao: montarSolicitacaoView(solicitacao, usuario),
      error: null,
    });
  },

  async processarSolicitacao(req: Request, res: Response): Promise<void> {
    const usuario = requireAdmin(req, res);
    if (!usuario) return;

    const id = Number(req.params.id);
    const decisao = req.body.decisao === 'REJEITAR' ? 'REJEITAR' : 'APROVAR';
    const justificativa = sanitizeText(req.body.justificativa);

    try {
      const service = new AprovacaoService();
      await service.processar(id, {
        decisao,
        justificativa,
        aprovadorId: usuario.id ?? 0,
        perfilUsuario: usuario.perfil,
      });
      res.redirect('/solicitacoes');
    } catch (error) {
      const service = new AprovacaoService();
      const solicitacao = (await service.listar()).find((row) => row.id === id);

      res.status(400).render('avaliar/index', {
        usuario,
        canAccessSolicitacoes: true,
        solicitacao: solicitacao ? montarSolicitacaoView(solicitacao, usuario) : null,
        error: getErrorMessage(error),
      });
    }
  },
};
