import { pool } from '../../../src/config/connection';

export async function resetDatabase() {
  await pool.query('TRUNCATE TABLE fornecedores RESTART IDENTITY CASCADE;');
}

export async function findFornecedorByCnpj(cnpj: string) {
  try {
    const result = await pool.query('SELECT * FROM fornecedores WHERE cnpj = $1;', [cnpj]);
    return result.rows[0];
  } catch (error) {
    return null;
  }
}

export async function closeDatabase() {
  await pool.end();
}