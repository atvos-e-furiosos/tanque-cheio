import { NotFoundError, ValidationError } from '../errors/AppError';
import { AprovacaoRepository } from '../repositories/aprovacao.repository';

const statuses = new Set(['pendente', 'aprovado', 'recusado']);

function validarId(id: number): void {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('id inválido');
  }
}

export const AprovacaoService = {
  listar() {
    return AprovacaoRepository.listar();
  },

  async buscarPorId(id: number) {
    validarId(id);
    const aprovacao = await AprovacaoRepository.buscarPorId(id);
    if (!aprovacao) {
      throw new NotFoundError('Aprovação não encontrada');
    }
    return aprovacao;
  },

  async decidir(id: number, body: Record<string, unknown>, decisorId: number | null) {
    validarId(id);
    const status = String(body.status ?? '').trim().toLowerCase();
    if (!statuses.has(status) || status === 'pendente') {
      throw new ValidationError('status deve ser aprovado ou recusado');
    }

    return AprovacaoRepository.decidir(id, {
      status,
      justificativa: body.justificativa
        ? String(body.justificativa)
        : body.observacao
          ? String(body.observacao)
          : undefined,
      decisor_id: decisorId,
    });
  },
};
