import { Request, Response } from 'express';
import { UserService } from '../services/UserService';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  index = async (req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();
      res.render('users/index', { users });
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      res.render('users/index', { users: [], error: 'Erro ao carregar usuários' });
    }
  };

  show = async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await this.userService.getUserById(parseInt(req.params.id));
      if (!user) {
        res.redirect('/users');
        return;
      }
      res.render('users/show', { user });
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
      res.redirect('/users');
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    res.render('users/create', { user: null, error: null });
  };

  store = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, password, role } = req.body;

      const result = await this.userService.createUser({
        name,
        email,
        password,
        role: role || 'customer',
      });

      if (result.success) {
        res.redirect('/users');
      } else {
        res.render('users/create', { user: req.body, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      res.render('users/create', { user: req.body, error: 'Erro ao criar usuário' });
    }
  };

  edit = async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await this.userService.getUserById(parseInt(req.params.id));
      if (!user) {
        res.redirect('/users');
        return;
      }
      res.render('users/edit', { user, error: null });
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
      res.redirect('/users');
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, is_active } = req.body;

      const result = await this.userService.updateUser(parseInt(req.params.id), {
        name,
        email,
        is_active: is_active === 'on',
      });

      if (result.success) {
        res.redirect('/users');
      } else {
        const user = await this.userService.getUserById(parseInt(req.params.id));
        res.render('users/edit', { user, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      const user = await this.userService.getUserById(parseInt(req.params.id));
      res.render('users/edit', { user, error: 'Erro ao atualizar usuário' });
    }
  };

  destroy = async (req: Request, res: Response): Promise<void> => {
    try {
      await this.userService.deleteUser(parseInt(req.params.id));
      res.redirect('/users');
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      res.redirect('/users');
    }
  };
}
