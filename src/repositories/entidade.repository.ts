import { pool } from '../config/connection';
import { NotFoundError } from '../helpers/app.error';

export type EntidadeTipo = 'parceiro' | 'fornecedores';

const allowedTables: Record<EntidadeTipo, string> = {
  parceiro: 'parceiro',
  fornecedores: 'fornecedores',
};

const allowedFields: Record<EntidadeTipo, string[]> = {
  parceiro: [
    'nome',
    'cpf',
    'cnpj',
    'telefone',
    'email',
    'cidade',
    'estado',
    'unidade',
    'fazenda',
    'area_contratada',
    'area_potencial',
    'modalidade_contrato',
    'top15',
    'relevancia_area',
    'acesso_portal',
    'nome_portal',
    'data_nascimento',
    'observacoes',
    'status',
    'responsavel_id',
  ],
  fornecedores: [
    'nome',
    'nome_empresa',
    'sigla_empresa',
    'cpf',
    'cnpj',
    'telefone',
    'email',
    'cidade',
    'estado',
    'unidade',
    'instancia',
    'embaixador_unidade',
    'nome_contrato',
    'bp',
    'codigo_fornecedor',
    'data_nascimento',
    'modalidade_contrato',
    'meta_acordada',
    'volume_fornecimento',
    'status',
    'responsavel_id',
  ],
};

const FIELD_LABELS: Record<string, string> = {
  nome:               'Nome',
  cpf:                'CPF',
  cnpj:               'CNPJ',
  telefone:           'Telefone',
  email:              'E-mail',
  cidade:             'Cidade',
  estado:             'Estado',
  unidade:            'Unidade',
  fazenda:            'Fazenda',
  area_contratada:    'Área contratada',
  area_potencial:     'Área potencial',
  modalidade_contrato:'Modalidade do contrato',
  top15:              'Top 15',
  relevancia_area:    'Relevância da área',
  acesso_portal:      'Acesso ao portal',
  nome_portal:        'Nome no portal',
  data_nascimento:    'Data de nascimento',
  observacoes:        'Observações',
  status:             'Status',
  responsavel_id:     'Responsável',
  nome_empresa:       'Nome da empresa',
  sigla_empresa:      'Sigla da empresa',
  instancia:          'Instância',
  embaixador_unidade: 'Embaixador da unidade',
  nome_contrato:      'Nome do contrato',
  bp:                 'BP',
  codigo_fornecedor:  'Código do fornecedor',
  meta_acordada:      'Meta acordada',
  volume_fornecimento:'Volume de fornecimento',
};

const CAMPOS_SISTEMA = new Set([
  'id', 'criado_em', 'atualizado_em', 'deletado', 'deletado_em', 'deletado_por',
]);

function buildDiffDescription(
  antigo: Record<string, unknown>,
  novo: Record<string, unknown>,
): string {
  const linhas: string[] = [];

  for (const campo of Object.keys(novo)) {
    if (CAMPOS_SISTEMA.has(campo)) continue;
    if (!(campo in FIELD_LABELS)) continue; // ignora campos sem label legível

    const vAnteriorRaw = antigo[campo];
    const vNovoRaw     = novo[campo];

    if (String(vAnteriorRaw ?? '') === String(vNovoRaw ?? '')) continue;

    const vAnterior = vAnteriorRaw !== null && vAnteriorRaw !== undefined && vAnteriorRaw !== ''
      ? String(vAnteriorRaw) : null;
    const vNovo = vNovoRaw !== null && vNovoRaw !== undefined && vNovoRaw !== ''
      ? String(vNovoRaw) : null;

    const label = FIELD_LABELS[campo];

    if (vAnterior && vNovo) {
      linhas.push(`${label} alterado de "${vAnterior}" para "${vNovo}".`);
    } else if (!vAnterior && vNovo) {
      linhas.push(`${label} definido como "${vNovo}".`);
    } else if (vAnterior && !vNovo) {
      linhas.push(`${label} removido (era "${vAnterior}").`);
    }
  }

  return linhas.length > 0 ? linhas.join('\n') : 'Cadastro atualizado.';
}

async function registrarAuditoria(
  tipo: EntidadeTipo,
  id: number,
  operacao: 'atualizacao' | 'inativacao' | 'cadastro',
  usuarioId: number | null,
  valorAnterior?: unknown,
  valorNovo?: unknown,
) {
  // 1. Insere na tabela de auditoria (log técnico detalhado)
  const { rows: auditoriaRows } = await pool.query<{ id: number }>(
    `INSERT INTO auditoria (usuario_id, tabela_afetada, registro_id, campo_alterado, valor_anterior, valor_novo, operacao)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [
      usuarioId,
      allowedTables[tipo],
      id,
      null,
      valorAnterior === undefined ? null : JSON.stringify(valorAnterior),
      valorNovo === undefined ? null : JSON.stringify(valorNovo),
      operacao,
    ],
  );

  const auditoriaId = auditoriaRows[0]?.id ?? null;

  // 2. Insere em historico_alteracao (resumo legível exibido na tela de histórico)
  let descricao: string;
  if (operacao === 'atualizacao' && valorAnterior && valorNovo) {
    descricao = buildDiffDescription(
      valorAnterior as Record<string, unknown>,
      valorNovo as Record<string, unknown>,
    );
  } else if (operacao === 'inativacao') {
    descricao = 'Cadastro inativado.';
  } else {
    descricao = 'Cadastro criado.';
  }

  await pool.query(
    `INSERT INTO historico_alteracao (auditoria_id, entidade_tipo, entidade_id, descricao_resumida)
     VALUES ($1, $2, $3, $4)`,
    [auditoriaId, tipo, id, descricao],
  );
}


export const EntidadeRepository = {
  async cadastrar(tipo: EntidadeTipo, dados: Record<string, unknown>, usuarioId: number | null = null) {
    const table = allowedTables[tipo];
    const fields = allowedFields[tipo].filter((field) => dados[field] !== undefined);

    if (fields.length === 0) {
      throw new Error('Nenhum dado válido fornecido para cadastro');
    }

    const placeholders = fields.map((_, index) => `$${index + 1}`);
    const values = fields.map((field) => dados[field]);

    const { rows } = await pool.query<Record<string, unknown>>(
      `INSERT INTO ${table} (${fields.join(', ')})
       VALUES (${placeholders.join(', ')})
       RETURNING *`,
      values,
    );

    const created = rows[0];
    if (created?.id) {
      // Registra a criação no histórico sem bloquear em caso de falha
      await registrarAuditoria(tipo, Number(created.id), 'cadastro', usuarioId, undefined, created).catch(() => {});
    }
    return created;
  },


  async listar(tipo: EntidadeTipo, filtros: Record<string, unknown> = {}) {
    const table = allowedTables[tipo];
    let query = `SELECT * FROM ${table} WHERE deletado = false`;
    const values: unknown[] = [];
    
    // Filtros básicos
    const filterKeys = Object.keys(filtros).filter(k => k === 'id' || allowedFields[tipo].includes(k));
    filterKeys.forEach((key, index) => {
      values.push(filtros[key]);
      query += ` AND ${key} = $${index + 1}`;
    });

    const { rows } = await pool.query<Record<string, unknown>>(query, values);
    return rows;
  },

  async atualizar(tipo: EntidadeTipo, id: number, dados: Record<string, unknown>, usuarioId: number | null = null) {
    const table = allowedTables[tipo];
    const fields = allowedFields[tipo].filter((field) => dados[field] !== undefined);

    // Busca o registro atual ANTES da atualização para gerar o diff
    const { rows: oldRows } = await pool.query<Record<string, unknown>>(
      `SELECT * FROM ${table} WHERE id = $1 AND deletado = false`,
      [id],
    );
    if (!oldRows[0]) throw new NotFoundError('Registro nao encontrado');
    const dadosAntigos = oldRows[0];

    if (fields.length === 0) {
      return dadosAntigos;
    }

    const assignments = fields.map((field, index) => `${field} = $${index + 1}`);
    const values = fields.map((field) => dados[field]);
    values.push(id);

    const { rows } = await pool.query<Record<string, unknown>>(
      `UPDATE ${table}
       SET ${assignments.join(', ')}, atualizado_em = NOW()
       WHERE id = $${values.length} AND deletado = false
       RETURNING *`,
      values,
    );

    if (!rows[0]) throw new NotFoundError('Registro nao encontrado');
    const data = rows[0];
    await registrarAuditoria(tipo, id, 'atualizacao', usuarioId, dadosAntigos, data);

    return data;
  },

  async migrar(
    tipoAntigo: EntidadeTipo,
    tipoNovo: EntidadeTipo,
    id: number,
    dados: Record<string, unknown>,
    usuarioId: number | null = null,
  ) {
    const tableAntiga = allowedTables[tipoAntigo];
    const tableNova = allowedTables[tipoNovo];

    const { rows: oldRows } = await pool.query<Record<string, unknown>>(
      `SELECT * FROM ${tableAntiga} WHERE id = $1 AND deletado = false`,
      [id],
    );
    if (!oldRows[0]) throw new NotFoundError('Registro nao encontrado');
    const dadosAntigos = oldRows[0];

    // Mescla dados antigos + payload novo, filtrando só campos válidos na tabela destino
    const merged = { ...dadosAntigos, ...dados };
    const fields = allowedFields[tipoNovo].filter((f) => merged[f] !== undefined);
    const placeholders = fields.map((_, i) => `$${i + 1}`);
    const values = fields.map((f) => merged[f]);

    const { rows: newRows } = await pool.query<Record<string, unknown>>(
      `INSERT INTO ${tableNova} (${fields.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`,
      values,
    );
    const novoRegistro = newRows[0];

    // Soft-delete da tabela antiga
    await pool.query(
      `UPDATE ${tableAntiga} SET deletado = true, deletado_em = NOW(), deletado_por = $1, atualizado_em = NOW() WHERE id = $2`,
      [usuarioId, id],
    );

    await registrarAuditoria(tipoAntigo, id, 'inativacao', usuarioId, dadosAntigos).catch(() => {});
    if (novoRegistro?.id) {
      await registrarAuditoria(tipoNovo, Number(novoRegistro.id), 'cadastro', usuarioId, undefined, novoRegistro).catch(() => {});
    }

    return { tipoNovo, novoId: Number(novoRegistro?.id), data: novoRegistro };
  },

  async excluir(tipo: EntidadeTipo, id: number, usuarioId: number | null) {
    const table = allowedTables[tipo];
    const { rows } = await pool.query<Record<string, unknown>>(
      `UPDATE ${table}
       SET deletado = true, deletado_em = NOW(), deletado_por = $1, atualizado_em = NOW()
       WHERE id = $2 AND deletado = false
       RETURNING *`,
      [usuarioId, id],
    );

    if (!rows[0]) throw new NotFoundError('Registro nao encontrado');
    const data = rows[0];
    await registrarAuditoria(tipo, id, 'inativacao', usuarioId, data);

    return data;
  },
};
