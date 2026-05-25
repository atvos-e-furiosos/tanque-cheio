import { pool } from '../database/connection';
import { CreateFornecedorInput, Fornecedor } from '../models/Fornecedor';

type Queryable = {
  query: <T = any>(text: string, params?: any[]) => Promise<{ rows: T[] }>;
};

export class FornecedorRepository {
  constructor(private readonly db: Queryable = pool as Queryable) {}


  async findById(id: string): Promise<Fornecedor | null> {
    console.log('[Repository] FornecedorRepository.findById');


    const result = await this.db.query<Fornecedor>(
      `SELECT id, nome, cnpj, email, telefone, endereco, created_at
       FROM fornecedores
       WHERE id = $1`,
      [id]
    );


    return result.rows[0] ?? null;
  }


  async findByCnpj(cnpj: string): Promise<Fornecedor | null> {
    console.log('[Repository] FornecedorRepository.findByCnpj');


    const result = await this.db.query<Fornecedor>(
      `SELECT id, nome, cnpj, email, telefone, endereco, created_at
       FROM fornecedores
       WHERE cnpj = $1`,
      [cnpj]
    );


    return result.rows[0] ?? null;
  }


  async save(data: CreateFornecedorInput): Promise<Fornecedor> {
    console.log('[Repository] FornecedorRepository.save');


    const result = await this.db.query<Fornecedor>(
      `INSERT INTO fornecedores (nome, cnpj, email, telefone, endereco)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, nome, cnpj, email, telefone, endereco, created_at`,
      [data.nome, data.cnpj, data.email, data.telefone, data.endereco]
    );


    return result.rows[0];
  }


  async findAll(): Promise<Fornecedor[]> {
    console.log('[Repository] FornecedorRepository.findAll');


    const result = await this.db.query<Fornecedor>(
      `SELECT id, nome, cnpj, email, telefone, endereco, created_at
       FROM fornecedores
       ORDER BY created_at DESC`
    );


    return result.rows;
  }


  async countByCnpj(cnpj: string): Promise<number> {
    console.log('[Repository] FornecedorRepository.countByCnpj');


    const result = await this.db.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count
       FROM fornecedores
       WHERE cnpj = $1`,
      [cnpj]
    );


    return Number(result.rows[0]?.count ?? 0);
  }
}
