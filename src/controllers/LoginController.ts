import { Request, Response } from 'express';
import { LoginService } from '../services/LoginService';

export class LoginController {
  static async login(req: Request, res: Response) {
    console.log('[LoginController] login chamado', req.body);
    const loginService = new LoginService();
    await loginService.authenticate(req.body.email, req.body.senha);

    return res.status(500).json({ message: 'Login ainda não implementado' });
  }
}
