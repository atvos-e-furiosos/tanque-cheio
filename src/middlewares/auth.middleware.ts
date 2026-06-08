import { NextFunction, Request, Response } from 'express';
import { verifyJwtToken, AuthUser } from '../helpers/jwt';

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

  return parseCookies(req.header('cookie')).access_token ?? null;
}

function shouldRedirectToLogin(req: Request): boolean {
  const isWebPage = req.path === '/'
    || req.path.startsWith('/contratos')
    || req.path === '/validacao-webapi';

  return isWebPage && req.accepts(['html', 'json']) === 'html';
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
    email: `${nome.toLowerCase().replace(/\s+/g, '.')}@teste.local`,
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
  }

  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  optionalAuth(req, res, () => {
    if (res.locals.user) {
      next();
      return;
    }

    if (shouldRedirectToLogin(req)) {
      res.redirect('/login');
      return;
    }

    res.status(401).json({ message: 'Autenticacao obrigatoria' });
  });
}