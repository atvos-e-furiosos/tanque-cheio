import { pool } from '../config/database';
import { Parceiro } from '../models/parceiro.model';

export class ParceiroRepository {
    async buscarParceiros(): Promise<Parceiro[]> {
        console.log('[REPOSITORY] Buscando parceiros no banco de dados...');
        const result = await pool.query(`
            SELECT id, nome, cnpj, email, telefone FROM parceiro ORDER BY id;
        `);
        return result.rows;
    }
}