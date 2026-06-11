import { EntidadeRepository, EntidadeTipo } from '../repositories/entidade.repository';
import { ConflictError, ValidationError } from '../helpers/app.error';

function validarId(id: number): void {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError('id inválido');
  }
}

async function validarUnicidade(
  tipo: EntidadeTipo,
  chave: 'cpf' | 'cnpj',
  valor: unknown,
): Promise<void> {
  if (!valor) {
    return;
  }

  const records = await EntidadeRepository.listar(tipo, { [chave]: valor });
  if (records.length > 0) {
    throw new ConflictError(`${tipo} já cadastrado com o ${chave.toUpperCase()} informado`);
  }
}

export const EntidadeService = {
  async cadastrar(tipo: EntidadeTipo, dados: Record<string, unknown>) {
    if (typeof dados.nome !== 'string' || dados.nome.trim().length === 0) {
      throw new ValidationError('nome é obrigatório');
    }

    await Promise.all([
      validarUnicidade(tipo, 'cpf', dados.cpf),
      validarUnicidade(tipo, 'cnpj', dados.cnpj),
    ]);

    try {
      return await EntidadeRepository.cadastrar(tipo, dados);
    } catch (error) {
      if (error instanceof Error && /duplicate key value/i.test(error.message)) {
        throw new ConflictError(`${tipo} já cadastrado com os dados informados`);
      }

      throw error;
    }
  },

  async listar(tipo: EntidadeTipo, filtros?: Record<string, unknown>) {
    return EntidadeRepository.listar(tipo, filtros);
  },

  async atualizar(tipo: EntidadeTipo, id: number, dados: Record<string, unknown>, usuarioId: number | null = null) {
    validarId(id);
    return EntidadeRepository.atualizar(tipo, id, dados, usuarioId);
  },

  async excluir(tipo: EntidadeTipo, id: number, usuarioId: number | null) {
    validarId(id);
    return EntidadeRepository.excluir(tipo, id, usuarioId);
  },
};
