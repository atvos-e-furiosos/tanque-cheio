import { ValidationError } from '../helpers/app.error';
import { InteracaoRepository } from '../repositories/alteracao.repository';

function obterEntidadeTipo(dados: Record<string, unknown>): string {
  const entidadeTipo = String(
    dados.entidadeTipo ?? dados.entidade_tipo ?? '',
  ).trim();

  if (!entidadeTipo) {
    throw new ValidationError('entidadeTipo é obrigatório');
  }

  return entidadeTipo;
}

function obterEntidadeId(dados: Record<string, unknown>): number {
  const entidadeId = Number(
    dados.entidadeId ?? dados.entidade_id,
  );

  if (!Number.isInteger(entidadeId) || entidadeId <= 0) {
    throw new ValidationError('entidadeId inválido');
  }

  return entidadeId;
}

function obterObservacoes(
  dados: Record<string, unknown>,
): string | undefined {
  if (dados.observacoes) {
    return String(dados.observacoes);
  }

  if (dados.descricao) {
    return String(dados.descricao);
  }

  return undefined;
}

export const InteracaoService = {
  async criar(dados: Record<string, unknown>, autorId: number | null) {
    return InteracaoRepository.criar({
      entidade_tipo: obterEntidadeTipo(dados),
      entidade_id: obterEntidadeId(dados),
      autor_id: autorId,
      tipo: dados.tipo ? String(dados.tipo) : undefined,
      observacoes: obterObservacoes(dados),
      data_interacao: dados.data_interacao
        ? String(dados.data_interacao)
        : undefined,
    });
  },

  async historico(entidadeId: number) {
    if (!Number.isInteger(entidadeId) || entidadeId <= 0) {
      throw new ValidationError('entidadeId inválido');
    }

    return InteracaoRepository.historico(entidadeId);
  },
};