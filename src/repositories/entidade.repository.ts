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

async function registrarAuditoria(
  tipo: EntidadeTipo,
  id: number,
  operacao: 'atualizacao' | 'inativacao' | 'cadastro',
  usuarioId: number | null,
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
      null,
      valorNovo === undefined ? null : JSON.stringify(valorNovo),
      operacao,
    ],
  );

  const auditoriaId = auditoriaRows[0]?.id ?? null;

  // 2. Insere em historico_alteracao (resumo legível exibido na tela de histórico)
  const descricaoMap: Record<string, string> = {
    atualizacao: 'Cadastro atualizado.',
    inativacao: 'Cadastro inativado.',
    cadastro: 'Cadastro criado.',
  };
  const descricao = descricaoMap[operacao] ?? 'Alteração registrada.';

  await pool.query(
    `INSERT INTO historico_alteracao (auditoria_id, entidade_tipo, entidade_id, descricao_resumida)
     VALUES ($1, $2, $3, $4)`,
    [auditoriaId, tipo, id, descricao],
  );
}


export const EntidadeRepository = {
  async cadastrar(tipo: EntidadeTipo, dados: Record<string, unknown>) {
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
      await registrarAuditoria(tipo, Number(created.id), 'cadastro', null, created).catch(() => {});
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

    if (fields.length === 0) {
      const { rows } = await pool.query<Record<string, unknown>>(
        `SELECT * FROM ${table} WHERE id = $1 AND deletado = false`,
        [id],
      );
      if (!rows[0]) throw new NotFoundError('Registro nao encontrado');
      return rows[0];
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
    await registrarAuditoria(tipo, id, 'atualizacao', usuarioId, data);

    return data;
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
