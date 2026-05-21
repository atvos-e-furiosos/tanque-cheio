import { pool } from '../config/database';
import { Fornecedor } from '../models/fornecedor.model';

export class FornecedorRepository {
    async buscarFornecedores(): Promise<Fornecedor[]> {
        throw new Error('Não implementado');
    }
}