import { FornecedorRepository } from '../repositories/fornecedor.repository';
import { Fornecedor } from '../models/fornecedor.model';


export class FornecedorService {
    constructor(private fornecedorRepository: FornecedorRepository) {}

    async listarFornecedores(): Promise<Fornecedor[]> {
        throw new Error('Não implementado');
    }
}
