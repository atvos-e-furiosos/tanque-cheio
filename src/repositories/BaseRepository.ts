import { query } from '../config/database';

export interface BaseEntity {
  id: number;
  created_at: Date;
  updated_at: Date;
}

export abstract class BaseRepository<T extends BaseEntity> {
  protected tableName: string;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    const result = await query(`SELECT id, created_at, updated_at FROM ${this.tableName} ORDER BY id`);
    return result.rows as T[];
  }

  async findById(id: number): Promise<T | null> {
    const result = await query(`SELECT id, created_at, updated_at FROM ${this.tableName} WHERE id = $1`, [id]);
    return result.rows[0] as T | null;
  }

  async create(data: Omit<T, 'id' | 'created_at' | 'updated_at'>): Promise<T> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');

    const result = await query(
      `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${placeholders}) RETURNING id, created_at, updated_at`,
      values
    );
    return result.rows[0] as T;
  }

  async update(id: number, data: Partial<Omit<T, 'id' | 'created_at' | 'updated_at'>>): Promise<T | null> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');

    const result = await query(
      `UPDATE ${this.tableName} SET ${setClause}, updated_at = NOW() WHERE id = $${keys.length + 1} RETURNING id, created_at, updated_at`,
      [...values, id]
    );
    return result.rows[0] as T | null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}
