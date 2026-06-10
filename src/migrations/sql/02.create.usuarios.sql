<<<<<<< src/migrations/sql/02.create.usuarios.sql
-- =============================================================================
-- REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
-- Esta migration está DESALINHADA do código (src/repositories/user.repository.ts):
--   - aqui: tabela `usuarios` (plural), colunas `name` e `permissoes`, sem `status`;
--   - no código: tabela `usuario` (singular), colunas `nome`, `perfil`, `status`.
-- Em banco real, login/cadastro de usuário falham. Para a ENTREGA DE SEXTA
-- (login ponta a ponta), padronizar nome de tabela e colunas entre migration e
-- repositório, e confirmar com `npm run migrate` num Postgres limpo.
-- =============================================================================

CREATE TABLE IF NOT EXISTS usuario (
>>>>>>> src/migrations/sql/02.create.usuarios.sql
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil VARCHAR(50) NOT NULL DEFAULT 'user',
    status VARCHAR(50) NOT NULL DEFAULT 'pendente',
    aprovado_por INTEGER REFERENCES usuario(id) ON DELETE SET NULL,
    aprovado_em TIMESTAMPTZ,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_usuario_email ON usuario (email);