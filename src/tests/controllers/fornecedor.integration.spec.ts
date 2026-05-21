import { FornecedorService } from '../../services/FornecedorService';
import { FornecedorRepository } from '../../repositories/FornecedorRepository';
import { resetDatabase } from '../helpers/testDb';
import { pool } from '../../database/connection';

describe('Testando as Regras de Negócio direto no Service', () => {
  let fornecedorService: FornecedorService;

  beforeEach(async () => {
    await resetDatabase();
    
    fornecedorService = new FornecedorService(new FornecedorRepository());
  });

  afterAll(async () => {
    await pool.end();
  });

  it('✕ Deve disparar throw new Error quando tentar cadastrar CNPJ duplicado', async () => {
    const dadosFornecedor = {
      nome: "Fornecedor Original",
      cnpj: "12345678000100",
      email: "teste@teste.com"
    };


    await fornecedorService.cadastrarFornecedor(dadosFornecedor);

    const acaoInvalida = async () => {
      await fornecedorService.cadastrarFornecedor({
        nome: "Fornecedor Pirata",
        cnpj: "12345678000100", // Duplicado!
        email: "outro@teste.com"
      });
    };

    
    await expect(acaoInvalida()).rejects.toThrow(Error);
  });
});