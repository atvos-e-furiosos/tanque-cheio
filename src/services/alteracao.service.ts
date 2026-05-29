import { ValidationError } from '../helpers/app.error';
import { InteracaoRepository } from '../repositories/alteracao.repository';

export const InteracaoService = {
  async criar(dados: Record<string, unknown>, autorId: number | null) {
    const entidadeTipo = String(dados.entidadeTipo ?? dados.entidade_tipo ?? '').trim();
    const entidadeId = Number(dados.entidadeId ?? dados.entidade_id);

    if (!entidadeTipo) {
      throw new ValidationError('entidadeTipo é obrigatório');
    }
    if (!Number.isInteger(entidadeId) || entidadeId <= 0) {
      throw new ValidationError('entidadeId inválido');
    }

    return InteracaoRepository.criar({
      entidade_tipo: entidadeTipo,
      entidade_id: entidadeId,
      autor_id: autorId,
      tipo: dados.tipo ? String(dados.tipo) : undefined,
      observacoes: dados.observacoes
        ? String(dados.observacoes)
        : dados.descricao
          ? String(dados.descricao)
          : undefined,
      data_interacao: dados.data_interacao ? String(dados.data_interacao) : undefined,
    });
  },

  async historico(entidadeId: number) {
    if (!Number.isInteger(entidadeId) || entidadeId <= 0) {
      throw new ValidationError('entidadeId inválido');
    }
    return InteracaoRepository.historico(entidadeId);
  },
};
