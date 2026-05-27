import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/userService';

export class UserController {
  static async cadastrar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { nome, email, password, perfil } = req.body;
      const userService = new UserService();
      const user = await userService.cadastrar(nome, email, password, perfil);
      res.status(201).json({ message: 'Usuário cadastrado com sucesso', user: { id: user.id, email: user.email, status: user.status } });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async aprovarOuReprovar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;
      // Pegar ID do aprovador caso usemos um middleware, ex: req.userId
      // Por enquanto mockaremos 1
      const aprovadorId = Number(req.header('x-usuario-id') ?? 1);
      
      const userService = new UserService();
      const user = await userService.aprovarOuReprovar(Number(id), status, aprovadorId);
      res.status(200).json({ message: 'Status do usuário atualizado', user: { id: user.id, status: user.status } });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
