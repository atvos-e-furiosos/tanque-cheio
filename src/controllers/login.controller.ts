/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Controller de login/validação — peça central da gestão de sessão. A melhorar:
 *  - validate() usa require('jsonwebtoken') inline (inconsistente com o import
 *    do projeto) e fallback de segredo 'secret', DIFERENTE do 'jwt-secret-123'
 *    do login.service. Sem JWT_SECRET no ambiente, o token gerado no login
 *    nem valida aqui. Unificar segredo e estilo de import.
 *  - ENTREGA DE SEXTA: este é o endpoint que o front vai usar para sustentar a
 *    sessão (validar token ao carregar páginas protegidas). Vale extrair a
 *    verificação para um middleware reaproveitável e proteger as rotas com ele.
 * ========================================================================== */
import { Request, Response } from 'express';
import { logSystemEvent } from '../helpers/system.log';
import { verifyJwtToken } from '../helpers/jwt';
import { LoginService } from '../services/login.service';

function errorStatus(error: unknown): number {
  return typeof error === 'object' && error !== null && 'statusCode' in error
    ? Number((error as { statusCode?: number }).statusCode ?? 500)
    : 500;
}

function errorPayload(error: unknown): { message: string; errors?: string[] } {
  const message = error instanceof Error ? error.message : 'Erro interno ao processar login';
  const errors = typeof error === 'object' && error !== null && 'errors' in error
    ? (error as { errors?: string[] }).errors
    : undefined;

  return errors ? { message, errors } : { message };
}

export class LoginController {
  static form(req: Request, res: Response) {
    res.render('login', {
      title: 'Login',
      error: null,
      email: typeof req.query.email === 'string' ? req.query.email : '',
      hideNav: true,
    });
  }

  static async loginPage(req: Request, res: Response) {
    const loginService = new LoginService();

    try {
      const token = await loginService.authenticate(req.body.email, req.body.senha);

      res.cookie('access_token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 1000,
      });

      return res.redirect('/');
    } catch (error: unknown) {
      return res.status(errorStatus(error)).render('login', {
        title: 'Login',
        error: errorPayload(error).message,
        email: req.body.email ?? '',
        hideNav: true,
      });
    }
  }

  static async login(req: Request, res: Response) {
    const loginService = new LoginService();

    try {
      const token = await loginService.authenticate(req.body.email, req.body.senha);

      await logSystemEvent({
        event: 'login_success',
        email: req.body.email,
        timestamp: new Date().toISOString(),
        details: 'Login realizado com sucesso',
      });

      return res.status(200).json({ token });
    } catch (error: unknown) {
      const status = errorStatus(error);
      const payload = errorPayload(error);

      await logSystemEvent({
        event: 'login_failure',
        email: req.body.email,
        timestamp: new Date().toISOString(),
        details: payload.message,
        status,
      });

      return res.status(status).json(payload);
    }
  }

  static logout(_req: Request, res: Response) {
    res.clearCookie('access_token');
    return res.redirect('/login');
  }

  static async validate(req: Request, res: Response) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token não fornecido' });
    }

    try {
      const user = verifyJwtToken(token);
      return res.status(200).json({ valid: true, user });
    } catch (error) {
      return res.status(401).json({ message: 'Token inválido' });
    }
  }
}