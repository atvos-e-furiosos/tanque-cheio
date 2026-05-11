import fs from 'fs';
import path from 'path';
import { pool } from './db/pool';

const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

async function runMigrations(): Promise<void> {
  console.log('Iniciando execucao das migrations...');

  if (!fs.existsSync(MIGRATIONS_DIR)) {
    console.error(`Diretorio de migrations nao encontrado: ${MIGRATIONS_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  if (files.length === 0) {
    console.log('Nenhum arquivo .sql encontrado em src/migrations/.');
    await pool.end();
    return;
  }

  const client = await pool.connect();

  try {
    for (const file of files) {
      const filePath = path.join(MIGRATIONS_DIR, file);
      const sql = fs.readFileSync(filePath, 'utf-8');

      console.log(`Executando migration: ${file}`);

      try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('COMMIT');
        console.log(`Migration ${file} executada com sucesso.`);
      } catch (err) {
        await client.query('ROLLBACK');
        console.error(`Erro ao executar a migration ${file}:`, err);
        throw err;
      }
    }

    console.log('Todas as migrations foram aplicadas com sucesso.');
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations().catch((err) => {
  console.error('Falha ao executar migrations:', err);
  process.exit(1);
});
