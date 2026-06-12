import { Request, Response } from 'express';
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

  static async validate(req: Request, res: Response) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token não fornecido' });
    }
    
    try {
      const jwt = require('jsonwebtoken');
      jwt.verify(token, process.env.JWT_SECRET || 'jwt-secret-123');
      return res.status(200).json({ valid: true });
    } catch (error) {
      return res.status(401).json({ message: 'Token inválido' });
    }
  }
}
