import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  showLoginPage = (req: Request, res: Response): void => {
    res.render('auth/login', { error: null });
  };

  showRegisterPage = (req: Request, res: Response): void => {
    res.render('auth/register', { error: null, success: null });
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    const result = await this.authService.login({ email, password });

    if (result.success && result.user) {
      req.session.current_id = result.user.id;
      req.session.current_email = result.user.email;
      req.session.current_name = result.user.name;
      req.session.current_role = result.user.role;

      res.redirect('/');
    } else {
      res.render('auth/login', { error: result.error });
    }
  };

  register = async (req: Request, res: Response): Promise<void> => {
    const { name, email, password } = req.body;

    const result = await this.authService.register({ name, email, password });

    if (result.success) {
      res.render('auth/register', { error: null, success: 'Cadastro realizado com sucesso! Faça login para continuar.' });
    } else {
      res.render('auth/register', { error: result.error, success: null });
    }
  };

  logout = (req: Request, res: Response): void => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Erro ao fazer logout:', err);
      }
      res.redirect('/auth/login');
    });
  };
}
