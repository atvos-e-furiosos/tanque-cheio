import { Request, Response } from 'express';
import { verifyJwtToken } from '../helpers/jwt';
import { logSystemEvent } from '../helpers/system.log';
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
  static async login(req: Request, res: Response) {
    const loginService = new LoginService();
    const senha = req.body.senha ?? req.body.password;

    try {
      const token = await loginService.authenticate(req.body.email, senha);

      res.cookie('access_token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 1000,
      });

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
    return res.status(204).send();
  }

  static async validate(req: Request, res: Response) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token nao fornecido' });
    }

    try {
      const user = verifyJwtToken(token);
      return res.status(200).json({ valid: true, user });
    } catch {
      return res.status(401).json({ message: 'Token invalido' });
    }
  }
}
