-- =============================================================================
-- REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
-- Esta migration está DESALINHADA do código (src/repositories/user.repository.ts):
--   - aqui: tabela `usuarios` (plural), colunas `name` e `permissoes`, sem `status`;
--   - no código: tabela `usuario` (singular), colunas `nome`, `perfil`, `status`.
-- Em banco real, login/cadastro de usuário falham. Para a ENTREGA DE SEXTA
-- (login ponta a ponta), padronizar nome de tabela e colunas entre migration e
-- repositório, e confirmar com `npm run migrate` num Postgres limpo.
-- =============================================================================
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    permissoes VARCHAR(100) NOT NULL DEFAULT 'user',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios (email);
