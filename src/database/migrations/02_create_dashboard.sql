CREATE TABLE IF NOT EXISTS fornecedores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    valor_contrato NUMERIC(12,2) NOT NULL CHECK (valor_contrato >= 0),
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    excluido BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fornecedores_dashboard
    ON fornecedores (ativo, excluido);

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
