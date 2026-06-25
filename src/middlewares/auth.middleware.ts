import { NextFunction, Request, Response } from 'express';
import { AuthUser, verifyJwtToken } from '../helpers/jwt';

function parseCookies(cookieHeader?: string): Record<string, string> {
  if (!cookieHeader) {
    return {};
  }

  return cookieHeader.split(';').reduce<Record<string, string>>((cookies, cookie) => {
    const separator = cookie.indexOf('=');
    if (separator === -1) {
      return cookies;
    }

    const key = cookie.slice(0, separator).trim();
    const value = cookie.slice(separator + 1).trim();
    cookies[key] = decodeURIComponent(value);
    return cookies;
  }, {});
}

function tokenFromRequest(req: Request): string | null {
  const authorization = req.header('authorization');
  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice('Bearer '.length).trim();
  }

  const cookies = parseCookies(req.header('cookie'));
  return cookies.access_token ?? cookies.atvos_token ?? null;
}

function attachUser(req: Request, res: Response, user: AuthUser): void {
  req.headers['x-usuario-id'] = String(user.id);
  req.headers['x-usuario-nome'] = user.nome;
  req.headers['x-usuario-perfil'] = user.perfil;
  res.locals.user = user;
}

function legacyTestUser(req: Request): AuthUser | null {
  if (process.env.NODE_ENV !== 'test') {
    return null;
  }

  const id = Number(req.header('x-usuario-id'));
  const nome = req.header('x-usuario-nome');
  const perfil = req.header('x-usuario-perfil');

  if (!Number.isInteger(id) || id <= 0 || !nome || !perfil) {
    return null;
  }

  return {
    id,
    nome,
    email: `${nome.toLowerCase().replace(/\s+/g, '.') }@teste.local`,
    perfil,
  };
}

export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const token = tokenFromRequest(req);
  if (!token) {
    const user = legacyTestUser(req);
    if (user) {
      attachUser(req, res, user);
    }
    next();
    return;
  }

  try {
    attachUser(req, res, verifyJwtToken(token));
  } catch {
    res.clearCookie('access_token');
    res.clearCookie('atvos_token');
  }

  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  optionalAuth(req, res, () => {
    if (res.locals.user) {
      next();
      return;
    }

    res.status(401).json({ message: 'Autenticacao obrigatoria' });
  });
}

/**
 * Middleware para restrição de rotas exclusivas para Administradores.
 * Ele reaproveita o 'requireAuth' para garantir que o usuário esteja logado
 * e depois valida se o campo 'perfil' condiz com um Administrador.
 */
export function isAdmin(req: Request, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    const user = res.locals.user as AuthUser;

    // Ajuste o termo 'ADMIN' caso a string no seu banco de dados use letras minúsculas (ex: 'admin' ou 'administrador')
    if (user && (user.perfil === 'ADMIN' || user.perfil === 'admin')) {
      next();
      return;
    }

    // Se não for admin, impede o acesso. Para rotas de páginas (Views), você pode alterar para res.render('erros/403') se preferir
    res.status(403).json({ message: 'Acesso proibido: Apenas administradores têm permissão.' });
  });
}