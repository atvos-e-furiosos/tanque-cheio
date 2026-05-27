import { EntidadeRepository, EntidadeTipo } from '../repositories/entidade.repository';
import { ValidationError } from '../errors/AppError';

function validarId(id: number): void {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('id inválido');
  }
}

export const EntidadeService = {
  async atualizar(tipo: EntidadeTipo, id: number, dados: Record<string, unknown>) {
    validarId(id);
    return EntidadeRepository.atualizar(tipo, id, dados);
  },

  async excluir(tipo: EntidadeTipo, id: number, usuarioId: number | null) {
    validarId(id);
    return EntidadeRepository.excluir(tipo, id, usuarioId);
  },
};
