import { NotFoundError, ValidationError } from '../../helpers/app.error';
import { ContratoRepository } from '../../repositories/contrato.repository';
import { Contrato } from '../../repositories/models/contrato.model';
import { ContratoService } from '../../services/contrato.service';

jest.mock('../../helpers/sistema.log', () => ({
  registrarCadastro: jest.fn(),
  registrarAtualizacao: jest.fn(),
  registrarExclusao: jest.fn(),
}));

const contrato: Contrato = {
  id: 1,
  fornecedor_id: 10,
  descricao: 'Contrato vigente',
  valor: 1000,
  data_inicio: '2026-01-01',
  data_fim: '2026-12-31',
  excluido: false,
  created_at: new Date('2026-01-01T00:00:00.000Z'),
};

describe('ContratoService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retorna 404 quando fornecedor nao possui contrato ativo', async () => {
    jest.spyOn(ContratoRepository, 'buscarAtivoPorFornecedor').mockResolvedValue(null);

    await expect(ContratoService.buscarPorFornecedor(10))
      .rejects
      .toBeInstanceOf(NotFoundError);
  });

  it('rejeita cadastro sem descricao obrigatoria', async () => {
    await expect(ContratoService.cadastrarContrato(10, {
      valor: 1000,
      data_inicio: '2026-01-01',
      data_fim: '2026-12-31',
    }))
      .rejects
      .toBeInstanceOf(ValidationError);
  });

  it('rejeita cadastro com valor negativo', async () => {
    await expect(ContratoService.cadastrarContrato(10, {
      descricao: 'Contrato invalido',
      valor: -1,
      data_inicio: '2026-01-01',
      data_fim: '2026-12-31',
    }))
      .rejects
      .toBeInstanceOf(ValidationError);
  });

  it('atualiza contrato existente combinando dados atuais com payload parcial', async () => {
    jest.spyOn(ContratoRepository, 'buscarAtivoPorFornecedor').mockResolvedValue(contrato);
    jest.spyOn(ContratoRepository, 'atualizarContrato').mockResolvedValue({
      ...contrato,
      valor: 1500,
    });

    const result = await ContratoService.atualizarContrato(10, { valor: 1500 });

    expect(result.valor).toBe(1500);
    expect(ContratoRepository.atualizarContrato).toHaveBeenCalledWith(contrato.id, { valor: 1500 });
  });

  it('retorna 404 quando exclusao nao encontra contrato ativo', async () => {
    jest.spyOn(ContratoRepository, 'buscarAtivoPorFornecedor').mockResolvedValue(null);

    await expect(ContratoService.excluirContrato(10))
      .rejects
      .toBeInstanceOf(NotFoundError);
  });
});
