import { Request, Response } from 'express';
import { AppError } from '../helpers/app.error';
import { EntidadeService } from '../services/entidade.service';
import { LoginService } from '../services/login.service';
import { EntidadeTipo } from '../repositories/entidade.repository';
import { AprovacaoService } from '../services/aprovacao.service';
import { Solicitacao } from '../repositories/models/solicitacao';
import { verifyJwtToken } from '../helpers/jwt';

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
  return usuario;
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

function canAccessSolicitacoes(usuario: UsuarioSessao): boolean {
  const perfil = usuario.perfil
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return ['admin', 'administrador', 'aprovador', 'coordenador', 'gerente'].includes(perfil);
}

function requireAdmin(req: Request, res: Response): UsuarioSessao | null {
  const usuario = requireUsuario(req, res);
  if (!usuario) return null;

  if (!canAccessSolicitacoes(usuario)) {
    res.status(403).render('erro/index', {
      usuario,
      canAccessSolicitacoes: false,
      title: 'Acesso restrito',
      message: 'A pagina de solicitacoes esta disponivel somente para administradores.',
    });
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

    res.render('inicio/index', {
      usuario,
      canAccessSolicitacoes: canAccessSolicitacoes(usuario),
    });
  },

  async perfil(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    res.render('perfil/index', {
      usuario,
      canAccessSolicitacoes: canAccessSolicitacoes(usuario),
    });
  },

  async consulta(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    const tipo = typeof req.query.tipo === 'string' ? req.query.tipo : 'todos';
    const busca = typeof req.query.busca === 'string' ? req.query.busca.trim() : '';
    const success = typeof req.query.success === 'string' ? req.query.success : null;

    try {
      const entidades = await carregarEntidades(tipo, busca);
      res.render('consulta/index', {
        usuario,
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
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
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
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
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    res.render('novo-cadastro/index', {
      usuario,
      canAccessSolicitacoes: canAccessSolicitacoes(usuario),
      values: {},
      tipo: req.query.tipo === 'fornecedores' ? 'fornecedores' : 'parceiro',
      error: null,
    });
  },

  async cadastrar(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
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
        values: req.body,
        tipo,
        error: getErrorMessage(error),
        formatDate,
      });
    }
  },

  async editar(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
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
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    const tipo = asTipo(req.params.tipo);
    const id = Number(req.params.id);
    const payload = stripUndefined(montarPayload(req, usuario));

    try {
      await EntidadeService.atualizar(tipo, id, payload, usuario.id);
      res.redirect(`/consulta?tipo=${tipo}&success=atualizado`);
    } catch (error) {
      res.status(400).render('editar/index', {
        usuario,
        canAccessSolicitacoes: canAccessSolicitacoes(usuario),
        entidade: { ...req.body, id },
        tipo,
        error: getErrorMessage(error),
        formatDate,
      });
    }
  },

  async excluir(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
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
