/**
 * Integração externa assíncrona com SistemaLog.
 * Em produção, este módulo encaminharia os eventos para um serviço externo
 * (mensageria, webhook, etc.). Aqui apenas logamos no console.
 * Em testes, é mockado com jest.mock('../helpers/sistema.log').
 */

export async function registrarCadastro(
  _timestamp: Date,
  _usuario: string,
  fornecedorId: number
): Promise<void> {
  console.log(`[LOG] cadastro fornecedor ${fornecedorId}`);
}

export async function registrarAtualizacao(
  _timestamp: Date,
  _usuario: string,
  fornecedorId: number
): Promise<void> {
  console.log(`[LOG] atualização fornecedor ${fornecedorId}`);
}

export async function registrarExclusao(
  _timestamp: Date,
  _usuario: string,
  fornecedorId: number
): Promise<void> {
  console.log(`[LOG] exclusão fornecedor ${fornecedorId}`);
}
