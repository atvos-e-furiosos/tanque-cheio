import { pool } from '../config/connection';
import {
  AtualizadadosAtualizar,
  NovaAtualizadados,
  atualizaproducao,
} from './models/atualizaproducao.model';

type QueryValue = string | number | Date | null;

export class atualizaproducaoRepository {
  async findAll(): Promise<atualizaproducao[]> {
    const result = await pool.query<atualizaproducao>(
      `SELECT id, quantidade, status, observacao, created_at, updated_at
         FROM atualizadados
        WHERE status <> 'inativo'
        ORDER BY created_at DESC;`,
    );

    return result.rows;
  }

  async create(data: NovaAtualizadados): Promise<atualizaproducao> {
    const sql = `
      INSERT INTO atualizadados (quantidade, status, observacao)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const params: QueryValue[] = [data.quantidade, data.status, data.observacao ?? null];
    const result = await pool.query<atualizaproducao>(sql, params);
    return result.rows[0];
  }

  async update(id: number, dados: AtualizadadosAtualizar): Promise<atualizaproducao> {
    const campos: string[] = [];
    const valores: QueryValue[] = [];
    let paramIndex = 1;

    if ('quantidade' in dados && dados.quantidade !== undefined) {
      campos.push(`quantidade = $${paramIndex++}`);
      valores.push(dados.quantidade);
    }
    if ('status' in dados && dados.status !== undefined) {
      campos.push(`status = $${paramIndex++}`);
      valores.push(dados.status);
    }
    if ('observacao' in dados && dados.observacao !== undefined) {
      campos.push(`observacao = $${paramIndex++}`);
      valores.push(dados.observacao);
    }

    if (campos.length === 0) {
      throw new Error('Nenhum campo para atualizar');
    }

    campos.push(`updated_at = $${paramIndex++}`);
    valores.push(new Date());
    valores.push(id);

    const sql = `
      UPDATE atualizadados
      SET ${campos.join(', ')}
      WHERE id = $${paramIndex} AND status <> 'inativo'
      RETURNING *;
    `;

    const result = await pool.query<atualizaproducao>(sql, valores);

    if (result.rows.length === 0) {
      throw new Error(`Registro com id=${id} nao encontrado.`);
    }

    return result.rows[0];
  }
}
