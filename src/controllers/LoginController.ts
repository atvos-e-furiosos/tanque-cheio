import { Request, Response } from 'express';
import { LoginService } from '../services/LoginService';

export class LoginController {
  static async login(req: Request, res: Response) {
    console.log('[LoginController] login chamado', req.body);
    const { email, senha } = req.body;

    if (typeof email !== 'string' || !email.includes('@') || typeof senha !== 'string' || senha.length === 0) {
      return res.status(400).json({ errors: ['Dados de login invalidos'] });
    }

    const loginService = new LoginService();
    const token = await loginService.authenticate(email, senha);

    if (!token) {
      return res.status(401).json({ message: 'Usuario ou senha invalidos' });
    }

    return res.status(200).json({ token });
  }
}
