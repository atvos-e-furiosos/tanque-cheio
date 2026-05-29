import { NextFunction, Request, Response } from 'express';
import { AppError } from '../helpers/app.error';
import { AprovacaoService } from '../services/aprovacao.service';
import { DecisaoAprovacao } from '../repositories/models/solicitacao';

export class AprovacaoController {
  constructor(private readonly aprovacaoService = new AprovacaoService()) {}

  listar = async (_request: Request, response: Response, next: NextFunction) => {
    try {
      const solicitacoes = await this.aprovacaoService.listar();
      return response.status(200).json({ data: solicitacoes });
    } catch (error) {
      return next(error);
    }
  };

  processar = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const id = Number(request.params.id);
      const decisao = request.body?.decisao as DecisaoAprovacao | undefined;
      const justificativa = request.body?.justificativa;
      const aprovadorId = Number(request.header('x-usuario-id'));
      const perfilUsuario = request.header('x-usuario-perfil') ?? '';

      if (!decisao || !['APROVAR', 'REJEITAR'].includes(decisao)) {
        throw new AppError('Campo decisao deve ser APROVAR ou REJEITAR', 400);
      }

      if (!Number.isInteger(aprovadorId) || aprovadorId <= 0) {
        throw new AppError('Cabecalho x-usuario-id e obrigatorio', 400);
      }

      if (!perfilUsuario.trim()) {
        throw new AppError('Cabecalho x-usuario-perfil e obrigatorio', 400);
      }

      if (
        decisao === 'REJEITAR' &&
        (typeof justificativa !== 'string' || justificativa.trim().length === 0)
      ) {
        throw new AppError('Justificativa e obrigatoria para rejeicao', 400);
      }

      const solicitacao = await this.aprovacaoService.processar(id, {
        decisao,
        justificativa: typeof justificativa === 'string' ? justificativa.trim() : undefined,
        aprovadorId,
        perfilUsuario,
      });

      return response.status(200).json({ data: solicitacao });
    } catch (error) {
      return next(error);
    }
  };
}
