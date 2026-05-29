CREATE TABLE IF NOT EXISTS solicitacoes (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDENTE',
  dados_alteracao JSONB,
  alteracoes_aplicadas JSONB,
  justificativa TEXT,
  aprovador_id INTEGER,
  decidido_em TIMESTAMP,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT solicitacoes_status_check
    CHECK (status IN ('PENDENTE', 'APROVADA', 'REJEITADA'))
);
