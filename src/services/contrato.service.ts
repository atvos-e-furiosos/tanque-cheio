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
function validarDescricao(descricao: unknown): void {
  if (
    descricao === undefined ||
    descricao === null ||
    (typeof descricao === 'string' && descricao.trim() === '')
  ) {
    throw new ValidationError('descricao é obrigatório');
  }
}

function validarValor(valor: unknown): void {
  if (valor === undefined || valor === null) {
    throw new ValidationError('valor é obrigatório');
  }

  const valorNum = Number(valor);

  if (Number.isNaN(valorNum) || valorNum <= 0) {
    throw new ValidationError('valor deve ser maior que zero');
  }
}

function validarDatas(
  dataInicio: unknown,
  dataFim: unknown,
): void {
  const inicio = new Date(String(dataInicio));
  const fim = new Date(String(dataFim));

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fim.getTime())) {
    throw new ValidationError('Formato de data inválido');
  }

  if (fim <= inicio) {
    throw new ValidationError('data_fim deve ser posterior a data_inicio');
  }
}

function validarDados(
  dados: DadosCadastro,
  parcial = false,
): void {
  const deveValidarDescricao = parcial ? dados.descricao !== undefined : true;
  const deveValidarValor = parcial ? dados.valor !== undefined : true;

  if (deveValidarDescricao) {
    validarDescricao(dados.descricao);
  }

  if (deveValidarValor) {
    validarValor(dados.valor);
  }

  if (!parcial) {
    validarDescricao(dados.data_inicio);
    validarDescricao(dados.data_fim);
  }

  validarDatasSeAplicavel(dados.data_inicio, dados.data_fim);
}

function validarDatasSeAplicavel(
  dataInicio: unknown,
  dataFim: unknown,
): void {
  if (dataInicio && dataFim) {
    validarDatas(dataInicio, dataFim);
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
