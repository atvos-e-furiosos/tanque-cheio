import { pool } from '../database/connection';
import { Fornecedor } from '../models/fornecedor.model';

export class FornecedorRepository {
    async buscarFornecedores(): Promise<Fornecedor[]> {
        const result = await pool.query(`
            SELECT id, nome, cnpj, email, telefone, endereco, created_at FROM fornecedores ORDER BY id;
        `);
        return result.rows;
    }
}
