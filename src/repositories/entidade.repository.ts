import { pool } from '../config/connection';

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
  operacao: 'atualizacao' | 'inativacao',
  usuarioId: number | null,
  valorNovo?: unknown,
) {
  await pool.query(
    `INSERT INTO auditoria (usuario_id, tabela_afetada, registro_id, campo_alterado, valor_anterior, valor_novo, operacao)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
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

    return rows[0];
  },

  async listar(tipo: EntidadeTipo, filtros: Record<string, unknown> = {}, buscaTexto?: string) {
    const table = allowedTables[tipo];
    let query = `SELECT * FROM ${table} WHERE deletado = false`;
    const values: unknown[] = [];
    
    // Filtros básicos
    const filterKeys = Object.keys(filtros).filter(k => k === 'id' || allowedFields[tipo].includes(k));
    filterKeys.forEach((key) => {
      values.push(filtros[key]);
      query += ` AND ${key} = $${values.length}`;
    });

    if (buscaTexto && buscaTexto.trim() !== '') {
      const textoLimpo = buscaTexto.replace(/[^\w\s]/g, '');
      const searchStr = `%${buscaTexto}%`;
      const searchNum = `%${textoLimpo}%`;
      
      values.push(searchStr);
      const strIndex = values.length;
      
      values.push(searchNum);
      const numIndex = values.length;
      
      if (tipo === 'parceiro') {
        query += ` AND (nome ILIKE $${strIndex} OR cpf ILIKE $${numIndex} OR cnpj ILIKE $${numIndex})`;
      } else {
        query += ` AND (nome ILIKE $${strIndex} OR nome_empresa ILIKE $${strIndex} OR cpf ILIKE $${numIndex} OR cnpj ILIKE $${numIndex})`;
      }
    }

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
      return rows[0] ?? { id, ...dados };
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

    const data = rows[0] ?? { id, ...Object.fromEntries(fields.map((field) => [field, dados[field]])) };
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

    const data = rows[0] ?? { id, deletado: true, deletado_por: usuarioId };
    await registrarAuditoria(tipo, id, 'inativacao', usuarioId, data);

    return data;
  },
};
