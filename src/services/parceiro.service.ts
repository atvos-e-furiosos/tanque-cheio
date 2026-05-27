import { ParceiroRepository } from '../repositories/parceiro.repository';
import { Parceiro } from '../models/parceiro.model';

export class ParceiroService {
    constructor(private parceiroRepository: ParceiroRepository) {}


    async listarParceiros(): Promise<Parceiro[]> {
        const result = await this.parceiroRepository.buscarParceiros();
        console.log('[SERVICE] Parceiros buscados com sucesso: \n' + result);
        return result;
    }
}