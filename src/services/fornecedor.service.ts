import { FornecedorRepository } from '../repositories/fornecedor.repository';
import { Fornecedor } from '../models/fornecedor.model';


export class FornecedorService {
    constructor(private fornecedorRepository: FornecedorRepository) {}

    async listarFornecedores(): Promise<Fornecedor[]> {
        const result = await this.fornecedorRepository.buscarFornecedores();
        return result;
    }
}
