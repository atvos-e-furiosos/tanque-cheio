import { EntidadeRepository, EntidadeTipo } from '../repositories/entidade.repository';
import { ConflictError, ValidationError } from '../helpers/app.error';

const TEXT_LIMITS: Record<string, number> = {
  nome: 150,
  nome_contrato: 150,
  nome_empresa: 150,
  sigla_empresa: 50,
  email: 254,
  cidade: 100,
  estado: 2,
  unidade: 100,
  fazenda: 100,
  instancia: 100,
  embaixador_unidade: 255,
  modalidade_contrato: 100,
  bp: 100,
  codigo_fornecedor: 100,
  data_nascimento: 10,
  observacoes: 500,
  status: 50,
};

const DIGIT_LIMITS: Record<string, { min: number; max: number; label: string }> = {
  cpf: { min: 11, max: 11, label: 'CPF' },
  cnpj: { min: 14, max: 14, label: 'CNPJ' },
  telefone: { min: 10, max: 11, label: 'telefone' },
};

const NUMBER_LIMITS: Record<string, { min: number; max: number; decimals: number; label: string }> = {
  area_contratada: { min: 0, max: 99999999.99, decimals: 2, label: 'area contratada' },
  area_potencial: { min: 0, max: 99999999.99, decimals: 2, label: 'area potencial' },
  meta_acordada: { min: 0, max: 99999999.99, decimals: 2, label: 'meta acordada' },
  volume_fornecimento: { min: 0, max: 99999999.99, decimals: 2, label: 'volume de fornecimento' },
};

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

function normalizarDigitos(value: unknown): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  return String(value).replace(/\D/g, '');
}

function validarCampoTexto(field: string, value: unknown): void {
  if (typeof value !== 'string') {
    return;
  }

  const limit = TEXT_LIMITS[field];
  if (limit && value.length > limit) {
    throw new ValidationError(`${field} deve ter no maximo ${limit} caracteres`);
  }
}

function normalizarNumero(field: string, value: unknown, rule: { min: number; max: number; decimals: number; label: string }): number | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  const text = String(value).trim().replace(',', '.');
  const decimalPattern = new RegExp(`^\\d+(\\.\\d{1,${rule.decimals}})?$`);

  if (!decimalPattern.test(text)) {
    throw new ValidationError(`${rule.label} deve ser um numero decimal valido`);
  }

  if (text.length > String(rule.max).length) {
    throw new ValidationError(`${rule.label} deve ter no maximo ${String(rule.max).length} caracteres`);
  }

  const numberValue = Number(text);
  if (!Number.isFinite(numberValue) || numberValue < rule.min || numberValue > rule.max) {
    throw new ValidationError(`${rule.label} deve estar entre ${rule.min} e ${rule.max}`);
  }

  return numberValue;
}

function normalizarEValidarDados(dados: Record<string, unknown>): Record<string, unknown> {
  const normalizados = { ...dados };

  for (const [field, rule] of Object.entries(DIGIT_LIMITS)) {
    const digits = normalizarDigitos(normalizados[field]);
    if (digits === undefined) {
      continue;
    }

    if (digits.length < rule.min || digits.length > rule.max) {
      const expected = rule.min === rule.max ? `${rule.max}` : `entre ${rule.min} e ${rule.max}`;
      throw new ValidationError(`${rule.label} deve conter ${expected} digitos`);
    }

    normalizados[field] = digits;
  }

  for (const [field, rule] of Object.entries(NUMBER_LIMITS)) {
    const numberValue = normalizarNumero(field, normalizados[field], rule);
    if (numberValue !== undefined) {
      normalizados[field] = numberValue;
    }
  }

  for (const [field, value] of Object.entries(normalizados)) {
    validarCampoTexto(field, value);
  }

  return normalizados;
}

export const EntidadeService = {
  async cadastrar(tipo: EntidadeTipo, dados: Record<string, unknown>, usuarioId: number | null = null) {
    const dadosValidados = normalizarEValidarDados(dados);

    if (typeof dadosValidados.nome !== 'string' || dadosValidados.nome.trim().length === 0) {
      throw new ValidationError('nome é obrigatório');
    }

    await Promise.all([
      validarUnicidade(tipo, 'cpf', dadosValidados.cpf),
      validarUnicidade(tipo, 'cnpj', dadosValidados.cnpj),
    ]);

    try {
      return await EntidadeRepository.cadastrar(tipo, dadosValidados, usuarioId);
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
    return EntidadeRepository.atualizar(tipo, id, normalizarEValidarDados(dados), usuarioId);
  },

  async migrar(
    tipoAntigo: EntidadeTipo,
    tipoNovo: EntidadeTipo,
    id: number,
    dados: Record<string, unknown>,
    usuarioId: number | null = null,
  ) {
    validarId(id);
    return EntidadeRepository.migrar(tipoAntigo, tipoNovo, id, normalizarEValidarDados(dados), usuarioId);
  },

  async excluir(tipo: EntidadeTipo, id: number, usuarioId: number | null) {
    validarId(id);
    return EntidadeRepository.excluir(tipo, id, usuarioId);
  },
};
