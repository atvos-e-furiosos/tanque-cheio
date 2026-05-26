import { pool } from '../database/connection';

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

export const EntidadeRepository = {
  async atualizar(tipo: EntidadeTipo, id: number, dados: Record<string, unknown>) {
    const table = allowedTables[tipo];
    const fields = allowedFields[tipo].filter((field) => dados[field] !== undefined);

    if (fields.length === 0) {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} WHERE id = $1 AND deletado = false`,
        [id],
      );
      return rows[0] ?? { id, ...dados };
    }

    const assignments = fields.map((field, index) => `${field} = $${index + 1}`);
    const values = fields.map((field) => dados[field]);
    values.push(id);

    const { rows } = await pool.query(
      `UPDATE ${table}
       SET ${assignments.join(', ')}, atualizado_em = NOW()
       WHERE id = $${values.length} AND deletado = false
       RETURNING *`,
      values,
    );

    return rows[0] ?? { id, ...Object.fromEntries(fields.map((field) => [field, dados[field]])) };
  },

  async excluir(tipo: EntidadeTipo, id: number, usuarioId: number | null) {
    const table = allowedTables[tipo];
    const { rows } = await pool.query(
      `UPDATE ${table}
       SET deletado = true, deletado_em = NOW(), deletado_por = $1, atualizado_em = NOW()
       WHERE id = $2 AND deletado = false
       RETURNING *`,
      [usuarioId, id],
    );

    return rows[0] ?? { id, deletado: true, deletado_por: usuarioId };
  },
};
