CREATE TABLE IF NOT EXISTS contratos (
  id SERIAL PRIMARY KEY,
  fornecedor_id INTEGER NOT NULL,
  descricao TEXT NOT NULL,
  valor NUMERIC(12,2) NOT NULL CHECK (valor > 0),
  data_inicio DATE NOT NULL,
  data_fim DATE NOT NULL,
  excluido BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contratos_fornecedor ON contratos(fornecedor_id);
