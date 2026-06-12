import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../helpers/app.error';
import { EntidadeService } from '../services/entidade.service';
import { LoginService } from '../services/login.service';
import { EntidadeTipo } from '../repositories/entidade.repository';

const JWT_SECRET = process.env.JWT_SECRET ?? 'jwt-secret-123';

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
  const token = readCookie(req, 'atvos_token');
  if (!token) return null;

  try {
    const payload = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
    return {
      id: typeof payload.sub === 'string' ? Number(payload.sub) : null,
      nome: typeof payload.name === 'string' ? payload.name : 'Usuario',
      email: typeof payload.email === 'string' ? payload.email : '',
      perfil: typeof payload.permissoes === 'string' ? payload.permissoes : 'usuario',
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
    res.redirect('/login');
  },

  async inicio(req: Request, res: Response): Promise<void> {
    const usuario = requireUsuario(req, res);
    if (!usuario) return;

    res.render('inicio/index', { usuario });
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
};
