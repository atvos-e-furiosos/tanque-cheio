import { ContratoRepository } from '../repositories/contrato.repository';
import { Contrato, AtualizarContrato } from '../repositories/models/contrato.model';
import { NotFoundError, ValidationError } from '../helpers/app.error';
import {
  registrarCadastro,
  registrarAtualizacao,
  registrarExclusao,
} from '../helpers/sistema.log';

interface DadosCadastro {
  descricao?: unknown;
  valor?: unknown;
  data_inicio?: unknown;
  data_fim?: unknown;
}

/**
 * Validação centralizada das regras de negócio RN-02, RN-03 e RN-04.
 * Em criação, todos os campos são obrigatórios.
 * Em atualização (parcial), valida apenas o que foi enviado.
 */
function validarDados(dados: DadosCadastro, parcial = false): void {
  // RN-02: descricao é obrigatório
  if (!parcial || dados.descricao !== undefined) {
    if (
      dados.descricao === undefined ||
      dados.descricao === null ||
      (typeof dados.descricao === 'string' && dados.descricao.trim() === '')
    ) {
      throw new ValidationError('descricao é obrigatório');
    }
  }

  // RN-03: valor deve ser maior que zero
  if (!parcial || dados.valor !== undefined) {
    if (dados.valor === undefined || dados.valor === null) {
      throw new ValidationError('valor é obrigatório');
    }
    const valorNum = Number(dados.valor);
    if (Number.isNaN(valorNum) || valorNum <= 0) {
      throw new ValidationError('valor deve ser maior que zero');
    }
  }

  // datas obrigatórias em criação
  if (!parcial) {
    if (!dados.data_inicio) {
      throw new ValidationError('data_inicio é obrigatório');
    }
    if (!dados.data_fim) {
      throw new ValidationError('data_fim é obrigatório');
    }
  }

  // RN-04: data_fim deve ser posterior a data_inicio
  if (dados.data_inicio && dados.data_fim) {
    const inicio = new Date(String(dados.data_inicio));
    const fim = new Date(String(dados.data_fim));
    if (Number.isNaN(inicio.getTime()) || Number.isNaN(fim.getTime())) {
      throw new ValidationError('Formato de data inválido');
    }
    if (fim <= inicio) {
      throw new ValidationError('data_fim deve ser posterior a data_inicio');
    }
  }
}

export const ContratoService = {
  async buscarPorFornecedor(fornecedorId: number): Promise<Contrato> {
    const contrato = await ContratoRepository.buscarAtivoPorFornecedor(fornecedorId);
    // RN-01: Contrato não encontrado (ou excluido = true) → NotFoundError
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

    // Integração externa assíncrona — não bloqueia a resposta.
    void registrarCadastro(new Date(), 'system', fornecedorId);

    return contrato;
  },

  async atualizarContrato(
    fornecedorId: number,
    dados: AtualizarContrato
  ): Promise<Contrato> {
    // Garante que existe contrato ativo antes de atualizar (RN-01)
    const atual = await ContratoRepository.buscarAtivoPorFornecedor(fornecedorId);
    if (!atual) {
      throw new NotFoundError('Contrato não encontrado para o fornecedor');
    }

    // Combina valores atuais com a atualização para validar RN-04 corretamente
    // quando uma das datas vem só na atualização
    const combinado: DadosCadastro = {
      descricao: dados.descricao !== undefined ? dados.descricao : atual.descricao,
      valor: dados.valor !== undefined ? dados.valor : atual.valor,
      data_inicio:
        dados.data_inicio !== undefined ? dados.data_inicio : atual.data_inicio,
      data_fim: dados.data_fim !== undefined ? dados.data_fim : atual.data_fim,
    };
    validarDados(combinado, false);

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
