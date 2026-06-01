import { Request, Response } from 'express';
import { DashboardUsuario } from '../repositories/models/dashboard.model';
import { DashboardService, PermissionError } from '../services/dashboard.service';

export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  kpis = async (req: Request, res: Response): Promise<void> => {
    const usuario = this.extrairUsuario(req);

    if (!usuario) {
      res.status(401).json({ error: 'Usuario nao informado' });
      return;
    }

    try {
      const kpis = await this.service.visualizarKpis(usuario);
      res.status(200).json(kpis);
    } catch (err) {
      if (err instanceof PermissionError) {
        res.status(403).json({ error: err.message });
        return;
      }

      res.status(500).json({ error: 'Erro interno ao processar dashboard' });
    }
  };

  private extrairUsuario(req: Request): DashboardUsuario | null {
    const id = req.header('x-usuario-id');
    const nome = req.header('x-usuario-nome');
    const perfil = req.header('x-usuario-perfil');

    if (!id || !nome || !perfil) {
      return null;
    }

    return { id, nome, perfil };
  }
}
