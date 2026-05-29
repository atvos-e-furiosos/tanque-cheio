import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Erro inesperado';
}

export class UserController {
  static async cadastrar(req: Request, res: Response, _next: NextFunction): Promise<void> {
    try {
      const { nome, email, password, perfil } = req.body;
      const userService = new UserService();
      const user = await userService.cadastrar(nome, email, password, perfil);

      res.status(201).json({
        message: 'Usuario cadastrado com sucesso',
        user: { id: user.id, email: user.email, status: user.status },
      });
    } catch (error: unknown) {
      res.status(400).json({ error: errorMessage(error) });
    }
  }

  static async aprovarOuReprovar(req: Request, res: Response, _next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const aprovadorId = Number(req.header('x-usuario-id') ?? 1);

      const userService = new UserService();
      const user = await userService.aprovarOuReprovar(Number(id), status, aprovadorId);

      res.status(200).json({
        message: 'Status do usuario atualizado',
        user: { id: user.id, status: user.status },
      });
    } catch (error: unknown) {
      res.status(400).json({ error: errorMessage(error) });
    }
  }
}
