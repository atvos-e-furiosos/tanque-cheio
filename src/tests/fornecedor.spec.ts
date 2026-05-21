import { pool } from '../config/database';
import { FornecedorRepository } from '../repositories/fornecedor.repository';

describe('FornecedorRepository', () => {

    const fornecedorRepository = new FornecedorRepository();

    beforeEach(async () => {

        await pool.query(`
        TRUNCATE TABLE fornecedores
        RESTART IDENTITY
        CASCADE;
        `);

    });

    afterAll(async () => {

        await pool.end();

    });

    // Esse é o de sucesos
    it('deve retornar fornecedores válidos cadastrados', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome_empresa, cnpj, deletado) 
            VALUES
            ('Ativos', '00000000000000', false),
            ('Inativos', '11111111111111', false);
        `);
        
        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(2);

        expect(fornecedores[0]).toEqual(expect.objectContaining({nome_empresa: 'Ativos'}));
        expect(fornecedores[1]).toEqual(expect.objectContaining({nome_empresa: 'Inativos'}));

    });

    // RN violada
    it('não deve retornar fornecedores deletados', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome_empresa, cnpj, deletado) 
            VALUES
            ('Ativos', '00000000000000', false),
            ('Inativos', '11111111111111', true);
        `);

        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(1);
        expect(fornecedores[0]).toEqual(expect.objectContaining({nome_empresa: 'Ativos'}));
    });

    //payload inválido
    it('não deve retornar fornecedores com dados duplicados', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome_empresa, cnpj, deletado) 
            VALUES
            ('Ativos', '00000000000000', false);
        `);

        await expect(pool.query(`
            INSERT INTO fornecedores (nome_empresa, cnpj, deletado) 
            VALUES
            ('Ativos 2', '00000000000000', false);
        `)).rejects.toThrow();
    });

    // persistência de dados
    it('deve persistir os dados corretamente', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome_empresa, cnpj, deletado) 
            VALUES
            ('Ativos', '00000000000000', false);
        `);

        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(1);

        expect(fornecedores[0]).toEqual(expect.objectContaining({nome_empresa: 'Ativos', cnpj: '00000000000000'}));
    });
});