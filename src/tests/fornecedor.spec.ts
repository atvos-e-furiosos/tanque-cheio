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
            INSERT INTO fornecedores (nome, cnpj, email) 
            VALUES
            ('Ativos', '00000000000000', 'atvos@example.com'),
            ('Inativos', '11111111111111', 'inativos@example.com');
        `);
        
        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(2);

        expect(fornecedores[0]).toEqual(expect.objectContaining({nome: 'Ativos'}));
        expect(fornecedores[1]).toEqual(expect.objectContaining({nome: 'Inativos'}));

    });

    // Validar listagem de todos os registros existentes
    it('deve listar todos os fornecedores cadastrados', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome, cnpj, email) 
            VALUES
            ('Ativos', '00000000000000', 'atvos@example.com'),
            ('Inativos', '11111111111111', 'inativos@example.com');
        `);

        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(2);
        expect(fornecedores[0]).toEqual(expect.objectContaining({nome: 'Ativos'}));
    });

    //payload inválido
    it('não deve permitir cnpj duplicado', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome, cnpj, email) 
            VALUES
            ('Ativos', '00000000000000', 'atvos@example.com');
        `);

        await expect(pool.query(`
            INSERT INTO fornecedores (nome, cnpj, email) 
            VALUES
            ('Ativos 2', '00000000000000', 'atvos2@example.com');
        `)).rejects.toThrow();
    });

    // persistência de dados
    it('deve persistir os dados corretamente', async () => {
        await pool.query(`
            INSERT INTO fornecedores (nome, cnpj, email) 
            VALUES
            ('Ativos', '00000000000000', 'atvos@example.com');
        `);

        const fornecedores = await fornecedorRepository.buscarFornecedores();

        expect(fornecedores).toHaveLength(1);

        expect(fornecedores[0]).toEqual(expect.objectContaining({nome: 'Ativos', cnpj: '00000000000000'}));
    });
});