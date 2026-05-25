import { Fornecedor } from '../models/Fornecedor';


export interface CadastroLogPayload {
  timestamp: Date;
  usuario: string;
  fornecedor: Pick<Fornecedor, 'id' | 'nome' | 'cnpj'>;
}


export class SistemaLogService {
  async registrarCadastro(payload: CadastroLogPayload): Promise<void> {
    console.log('[SistemaLog] registrarCadastro', {
      timestamp: payload.timestamp.toISOString(),
      usuario: payload.usuario,
      fornecedorId: payload.fornecedor.id
    });
  }
}


