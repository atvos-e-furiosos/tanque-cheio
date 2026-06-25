import { Request, Response, NextFunction } from 'express';
import { HistoricoService } from '../services/historico.service';
import { EntidadeService } from '../services/entidade.service';
import { EntidadeTipo } from '../repositories/entidade.repository';

function asTipo(value: unknown): EntidadeTipo {
  return value === 'fornecedores' ? 'fornecedores' : 'parceiro';
}

export const HistoricoViewController = {
  async renderizarPagina(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const tipo = asTipo(req.params.tipo);
      const id   = Number(req.params.id);

      // Carrega a entidade para garantir que ela existe e ter os dados de exibição
      const rows    = await EntidadeService.listar(tipo, { id });
      const entidade = rows[0] ?? null;

      if (!entidade) {
        res.redirect('/consulta?error=nao-encontrado');
        return;
      }

      // Busca o histórico na tabela historico_alteracao filtrado por entidade
      const historico = await HistoricoService.buscarPorEntidade(id, tipo);

      res.render('historico/index', {
        usuario:    res.locals.usuario ?? res.locals.user ?? null,
        activePage: 'consulta',
        canAccessSolicitacoes: true,
        canAccessNotificacoes: true,
        canAccessPerfil:       true,
        entidade,
        tipo,
        historico,
        error: null,
      });
    } catch (error) {
      next(error);
    }
  }
};