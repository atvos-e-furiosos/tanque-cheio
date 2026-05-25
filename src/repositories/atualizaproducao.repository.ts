import { pool } from '../database/connection';
import { atualizaproducao, NovaAtualizadados, AtualizadadosAtualizar } from '../models/atualizaproducao.model';

export class atualizaproducaoRepository {
  async findAll(): Promise<atualizaproducao[]> {
    console.log('[REPOSITORY] atualizaproducaoRepository.findAll() - Executando query SELECT');
    const result = await pool.query<atualizaproducao>(
      'SELECT id, quantidade, status, observacao, created_at, updated_at FROM atualizadados ORDER BY created_at DESC;',
    );
    console.log('[REPOSITORY] atualizaproducaoRepository.findAll() - Query executada com sucesso, retornando', result.rows.length, 'registros');
    return result.rows;
  }

  async create(data: NovaAtualizadados): Promise<atualizaproducao> {
    console.log('[REPOSITORY] atualizaproducaoRepository.create() - Iniciado com dados', data);
    const sql = `
      INSERT INTO atualizadados (quantidade, status, observacao)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const params = [data.quantidade, data.status, data.observacao];
    console.log('[REPOSITORY] atualizaproducaoRepository.create() - Executando INSERT com parâmetros', params);
    const result = await pool.query<atualizaproducao>(sql, params);
    console.log('[REPOSITORY] atualizaproducaoRepository.create() - INSERT executado com sucesso, ID:', result.rows[0].id);
    return result.rows[0];
  }

  async update(id: number, dados: AtualizadadosAtualizar): Promise<atualizaproducao> {
    console.log('[REPOSITORY] atualizaproducaoRepository.update() - Iniciado com id:', id, 'dados:', dados);

    // Construir a query dinamicamente baseado nos campos fornecidos
    const campos: string[] = [];
    const valores: any[] = [];
    let paramIndex = 1;

    if ('quantidade' in dados && dados.quantidade !== undefined) {
      campos.push(`quantidade = $${paramIndex++}`);
      valores.push(dados.quantidade);
    }
    if ('status' in dados && dados.status !== undefined) {
      campos.push(`status = $${paramIndex++}`);
      valores.push(dados.status);
    }
    if ('observacao' in dados && dados.observacao !== undefined) {
      campos.push(`observacao = $${paramIndex++}`);
      valores.push(dados.observacao);
    }

    if (campos.length === 0) {
      console.log('[REPOSITORY] AtualizadadosRepository.update() - Nenhum campo para atualizar');
      throw new Error('Nenhum campo para atualizar');
    }

    campos.push(`updated_at = $${paramIndex++}`);
    valores.push(new Date());
    valores.push(id);

    const sql = `
      UPDATE atualizadados
      SET ${campos.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *;
    `;

    console.log('[REPOSITORY] atualizaproducaoRepository.update() - Executando UPDATE com SQL:', sql, 'e parâmetros:', valores);
    const result = await pool.query<atualizaproducao>(sql, valores);

    if (result.rows.length === 0) {
      console.log('[REPOSITORY] AtualizadadosRepository.update() - Registro não encontrado com id:', id);
      throw new Error(`Registro com id=${id} não encontrado.`);
    }

    console.log('[REPOSITORY] AtualizadadosRepository.update() - UPDATE executado com sucesso, ID:', result.rows[0].id);
    return result.rows[0];
  }
}
