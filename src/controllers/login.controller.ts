import { Request, Response } from 'express';
import { logSystemEvent } from '../helpers/systemLog';
import { LoginService } from '../services/LoginService';

export class LoginController {
  static async login(req: Request, res: Response) {
    console.log('[LoginController] login chamado', req.body);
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
    } catch (error: any) {
      const status = error.statusCode ?? 500;
      const payload: { message: string; errors?: string[] } = {
        message: error.message ?? 'Erro interno ao processar login',
      };

      if (error.errors) {
        payload.errors = error.errors;
      }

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
    // Validação de token simplificada
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Token não fornecido' });
    }
    
    // A validação real deveria usar jwt.verify
    return res.status(200).json({ valid: true });
  }
}
