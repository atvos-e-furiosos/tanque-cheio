import { ContratoRepository } from '../repositories/contrato.repository';
import { Contrato, AtualizarContrato } from '../models/contrato.model';
import { NotFoundError } from '../errors/AppError';
import {
  registrarCadastro,
  registrarAtualizacao,
  registrarExclusao,
} from '../helpers/sistemaLog';

interface DadosCadastro {
  descricao?: unknown;
  valor?: unknown;
  data_inicio?: unknown;
  data_fim?: unknown;
}

/**
 * TODO: implementar as regras de negócio RN-02, RN-03 e RN-04.
 * Hoje a função é um no-op — por isso os testes de RN ainda quebram.
 */
function validarDados(_dados: DadosCadastro, _parcial = false): void {
  // sem validação ainda
}

export const ContratoService = {
  async buscarPorFornecedor(fornecedorId: number): Promise<Contrato> {
    const contrato = await ContratoRepository.buscarAtivoPorFornecedor(fornecedorId);
    if (!contrato) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }
    return contrato;
  },

  async cadastrarContrato(
    fornecedorId: number,
    dados: DadosCadastro
  ): Promise<Contrato> {
    validarDados(dados, false);

    const contrato = await ContratoRepository.salvarContrato(fornecedorId, {
      descricao: String(dados.descricao),
      valor: Number(dados.valor),
      data_inicio: String(dados.data_inicio),
      data_fim: String(dados.data_fim),
    });

    void registrarCadastro(new Date(), 'system', fornecedorId);

    return contrato;
  },

  async atualizarContrato(
    fornecedorId: number,
    dados: AtualizarContrato
  ): Promise<Contrato> {
    const atual = await ContratoRepository.buscarAtivoPorFornecedor(fornecedorId);
    if (!atual) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }

    validarDados(dados as DadosCadastro, true);

    const atualizado = await ContratoRepository.atualizarContrato(atual.id, dados);
    if (!atualizado) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }

    void registrarAtualizacao(new Date(), 'system', fornecedorId);

    return atualizado;
  },

  async excluirContrato(fornecedorId: number): Promise<Contrato> {
    const atual = await ContratoRepository.buscarAtivoPorFornecedor(fornecedorId);
    if (!atual) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }

    const excluido = await ContratoRepository.excluirContrato(atual.id);
    if (!excluido) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }

    void registrarExclusao(new Date(), 'system', fornecedorId);

    return excluido;
  },
};
