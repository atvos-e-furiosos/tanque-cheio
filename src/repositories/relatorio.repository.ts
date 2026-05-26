import { pool } from '../database/connection';

export const RelatorioRepository = {
  async resumo() {
    const [parceiros, fornecedores, interacoes, aprovacoes] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS total FROM parceiro WHERE deletado = false'),
      pool.query('SELECT COUNT(*)::int AS total FROM fornecedores WHERE deletado = false'),
      pool.query('SELECT COUNT(*)::int AS total FROM interacao'),
      pool.query("SELECT COUNT(*)::int AS total FROM aprovacao WHERE status = 'pendente'"),
    ]);

    return {
      parceiros: parceiros.rows[0]?.total ?? 0,
      fornecedores: fornecedores.rows[0]?.total ?? 0,
      interacoes: interacoes.rows[0]?.total ?? 0,
      aprovacoesPendentes: aprovacoes.rows[0]?.total ?? 0,
    };
  },

  async exportar(tipo: string) {
    if (tipo === 'interacoes') {
      const { rows } = await pool.query('SELECT * FROM interacao ORDER BY criado_em DESC');
      return rows;
    }

    if (tipo === 'aprovacoes') {
      const { rows } = await pool.query('SELECT * FROM aprovacao ORDER BY solicitado_em DESC');
      return rows;
    }

    const { rows } = await pool.query('SELECT * FROM fornecedores WHERE deletado = false ORDER BY id');
    return rows;
  },
};
