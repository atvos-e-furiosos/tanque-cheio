import { Request, Response, NextFunction } from 'express';
import { HistoricoService } from '../services/historico.service';

export const HistoricoViewController = {
  async renderizarPagina(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const tipoFiltro = req.query.tipo ? String(req.query.tipo) : 'Todos';
      const eventosFormatados = await HistoricoService.buscarHistoricoCompleto({ tipo: tipoFiltro });

      res.render('historico/index', {
        eventos: eventosFormatados,
        filtroAtivo: tipoFiltro,
        
        // Dados fundamentais para a sua Sidebar funcionar sem quebrar:
        activePage: 'historico', 
        usuario: res.locals.user // Repassa o administrador autenticado para a Sidebar ler o perfil
      });
    } catch (error) {
      next(error); 
    }
  }
};