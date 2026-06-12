import { pool } from '../config/connection';
import { Contrato, NovoContrato, AtualizarContrato } from './models/contrato.model';

/**
 * Mapeia o retorno bruto do pg (valor vem como string em NUMERIC) para o tipo Contrato.
 */
function mapRow(row: any): Contrato {
  return {
    id: Number(row.id),
    fornecedor_id: Number(row.fornecedor_id),
    descricao: row.descricao,
    valor: Number(row.valor),
    data_inicio:
      row.data_inicio instanceof Date
        ? row.data_inicio.toISOString().slice(0, 10)
        : String(row.data_inicio),
    data_fim:
      row.data_fim instanceof Date
        ? row.data_fim.toISOString().slice(0, 10)
        : String(row.data_fim),
    excluido: Boolean(row.excluido),
    created_at: row.created_at,
  };
}

export const ContratoRepository = {
  async buscarAtivoPorFornecedor(fornecedorId: number): Promise<Contrato | null> {
    const { rows } = await pool.query(
      `SELECT * FROM contratos
        WHERE fornecedor_id = $1 AND excluido = false
        ORDER BY created_at DESC
        LIMIT 1`,
      [fornecedorId]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  },

  async salvarContrato(
    fornecedorId: number,
    dados: Omit<NovoContrato, 'fornecedor_id'>
  ): Promise<Contrato> {
    const { rows } = await pool.query(
      `INSERT INTO contratos (fornecedor_id, descricao, valor, data_inicio, data_fim)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [fornecedorId, dados.descricao, dados.valor, dados.data_inicio, dados.data_fim]
    );
    return mapRow(rows[0]);
  },

  async atualizarContrato(
    id: number,
    dados: AtualizarContrato
  ): Promise<Contrato | null> {
    const campos: string[] = [];
    const valores: any[] = [];
    let idx = 1;

    if (dados.descricao !== undefined) {
      campos.push(`descricao = $${idx++}`);
      valores.push(dados.descricao);
    }
    if (dados.valor !== undefined) {
      campos.push(`valor = $${idx++}`);
      valores.push(dados.valor);
    }
    if (dados.data_inicio !== undefined) {
      campos.push(`data_inicio = $${idx++}`);
      valores.push(dados.data_inicio);
    }
    if (dados.data_fim !== undefined) {
      campos.push(`data_fim = $${idx++}`);
      valores.push(dados.data_fim);
    }

    if (campos.length === 0) {
      const { rows } = await pool.query(
        `SELECT * FROM contratos WHERE id = $1 AND excluido = false`,
        [id]
      );
      return rows[0] ? mapRow(rows[0]) : null;
    }

    valores.push(id);
    const { rows } = await pool.query(
      `UPDATE contratos SET ${campos.join(', ')}
        WHERE id = $${idx} AND excluido = false
        RETURNING *`,
      valores
    );
    return rows[0] ? mapRow(rows[0]) : null;
  },

  /**
   * RN-05: Inativacao é sempre lógica; registros permanecem preservados no banco.
   */
  async excluirContrato(id: number): Promise<Contrato | null> {
    const { rows } = await pool.query(
      `UPDATE contratos SET excluido = true
        WHERE id = $1 AND excluido = false
        RETURNING *`,
      [id]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  },
};
