import { Request, Response } from 'express';
import { DashboardUsuario, DashboardFilters } from '../repositories/models/dashboard.model';
import { DashboardService, PermissionError } from '../services/dashboard.service';

type SessionUser = {
  id?: number | string;
  nome?: string;
  perfil?: string;
};

export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  index = async (req: Request, res: Response): Promise<void> => {
    const usuario = this.extrairUsuario(req, res);

    if (!usuario) {
      res.status(401).json({ error: 'Usuario nao informado' });
      return;
    }

    try {
      const filtros = req.query as DashboardFilters;
      const [kpis, opcoesFiltro] = await Promise.all([
        this.service.visualizarKpis(usuario, filtros),
        this.service.obterOpcoesFiltro(usuario)
      ]);
      res.render('dashboard/index', { usuario, kpis, opcoesFiltro });
    } catch (err) {
      if (err instanceof PermissionError) {
        res.status(403).send(err.message);
        return;
      }

      res.status(500).send('Erro interno ao processar dashboard');
    }
  };

  kpis = async (req: Request, res: Response): Promise<void> => {
    const usuario = this.extrairUsuario(req, res);

    if (!usuario) {
      res.status(401).json({ error: 'Usuario nao informado' });
      return;
    }

    try {
      const filtros = req.query as DashboardFilters;
      const kpis = await this.service.visualizarKpis(usuario, filtros);
      res.status(200).json(kpis);
    } catch (err) {
      if (err instanceof PermissionError) {
        res.status(403).json({ error: err.message });
        return;
      }

      res.status(500).json({ error: 'Erro interno ao processar dashboard' });
    }
  };

  private extrairUsuario(req: Request, res: Response): DashboardUsuario | null {
    const authUser = res.locals?.user as SessionUser | undefined;

    if (authUser?.id && authUser?.nome && authUser?.perfil) {
      return {
        id: String(authUser.id),
        nome: authUser.nome,
        perfil: authUser.perfil,
      };
    }

    const id = req.header('x-usuario-id');
    const nome = req.header('x-usuario-nome');
    const perfil = req.header('x-usuario-perfil');

    if (!id || !nome || !perfil) {
      return null;
    }

    return { id, nome, perfil };
  }
}
