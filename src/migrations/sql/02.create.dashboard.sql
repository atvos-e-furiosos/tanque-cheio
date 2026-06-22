-- fornecedores e definida em migrate.ts com o schema de negocio completo.
-- Esta definicao alternativa foi removida para evitar conflito de schema.

CREATE TABLE IF NOT EXISTS logs_acesso (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    usuario_id VARCHAR(100) NOT NULL,
    usuario_nome VARCHAR(150) NOT NULL,
    dashboard VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logs_acesso_dashboard
    ON logs_acesso (dashboard, timestamp);
