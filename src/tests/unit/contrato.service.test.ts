import { ContratoService } from '../../services/contrato.service';
import { ContratoRepository } from '../../repositories/contrato.repository';
import { NotFoundError, ValidationError } from '../../helpers/app.error';

jest.mock('../../repositories/contrato.repository', () => ({
  ContratoRepository: {
    buscarAtivoPorFornecedor: jest.fn(),
    salvarContrato: jest.fn(),
    atualizarContrato: jest.fn(),
    excluirContrato: jest.fn(),
  },
}));

jest.mock('../../helpers/sistema.log', () => ({
  registrarCadastro: jest.fn().mockResolvedValue(undefined),
  registrarAtualizacao: jest.fn().mockResolvedValue(undefined),
  registrarExclusao: jest.fn().mockResolvedValue(undefined),
}));

const mockRepo = ContratoRepository as jest.Mocked<typeof ContratoRepository>;

const contratoBase = {
  id: 1,
  fornecedor_id: 10,
  descricao: 'Contrato teste',
  valor: 1000,
  data_inicio: '2025-01-01',
  data_fim: '2025-12-31',
};

describe('ContratoService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ─────────────────────────────────────────────
  // buscarPorFornecedor()
  // ─────────────────────────────────────────────

  it('lanca NotFoundError quando contrato nao existe', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(null);

    await expect(ContratoService.buscarPorFornecedor(99)).rejects.toBeInstanceOf(NotFoundError);
  });

  it('retorna contrato quando existe', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(contratoBase);

    const result = await ContratoService.buscarPorFornecedor(10);
    expect(result.id).toBe(1);
  });

  // ─────────────────────────────────────────────
  // cadastrarContrato()
  // ─────────────────────────────────────────────

  it('lanca ValidationError para descricao vazia', async () => {
    await expect(
      ContratoService.cadastrarContrato(10, { descricao: '', valor: 100, data_inicio: '2025-01-01', data_fim: '2025-12-31' }),
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it('lanca ValidationError para valor zero', async () => {
    await expect(
      ContratoService.cadastrarContrato(10, { descricao: 'ok', valor: 0, data_inicio: '2025-01-01', data_fim: '2025-12-31' }),
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it('lanca ValidationError quando data_fim antes de data_inicio', async () => {
    await expect(
      ContratoService.cadastrarContrato(10, { descricao: 'ok', valor: 100, data_inicio: '2025-12-31', data_fim: '2025-01-01' }),
    ).rejects.toBeInstanceOf(ValidationError);
  });

  it('cadastra contrato com dados validos', async () => {
    mockRepo.salvarContrato.mockResolvedValue(contratoBase);

    const result = await ContratoService.cadastrarContrato(10, {
      descricao: 'Contrato teste',
      valor: 1000,
      data_inicio: '2025-01-01',
      data_fim: '2025-12-31',
    });

    expect(result.id).toBe(1);
    expect(mockRepo.salvarContrato).toHaveBeenCalled();
  });

  // ─────────────────────────────────────────────
  // atualizarContrato()
  // ─────────────────────────────────────────────

  it('lanca NotFoundError ao atualizar contrato inexistente', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(null);

    await expect(ContratoService.atualizarContrato(99, { valor: 500 })).rejects.toBeInstanceOf(NotFoundError);
  });

  it('atualiza contrato existente', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(contratoBase);
    mockRepo.atualizarContrato.mockResolvedValue({ ...contratoBase, valor: 2000 });

    const result = await ContratoService.atualizarContrato(10, { valor: 2000 });
    expect(result.valor).toBe(2000);
  });

  // ─────────────────────────────────────────────
  // excluirContrato()
  // ─────────────────────────────────────────────

  it('lanca NotFoundError ao excluir contrato inexistente', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(null);

    await expect(ContratoService.excluirContrato(99)).rejects.toBeInstanceOf(NotFoundError);
  });

  it('exclui contrato existente', async () => {
    mockRepo.buscarAtivoPorFornecedor.mockResolvedValue(contratoBase);
    mockRepo.excluirContrato.mockResolvedValue(contratoBase);

    const result = await ContratoService.excluirContrato(10);
    expect(result.id).toBe(1);
  });
});
