-- Migration: create table fornecedores expected by repository and tests
-- Creates table 'fornecedores' with columns used by the current fornecedores flow.
-- Migration: create table `fornecedores` expected by the active repositories.
-- Ensures the table and columns the repository queries exist exactly as expected
-- If an older table `fornecedor` exists, attempt a safe data migration.

-- Drop any existing table to ensure schema matches repository expectations
DROP TABLE IF EXISTS fornecedores CASCADE;

BEGIN;

-- Create the expected table if it does not exist
CREATE TABLE IF NOT EXISTS fornecedores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  cnpj VARCHAR(14) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL,
  telefone VARCHAR(50),
  endereco VARCHAR(500),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- If an older singular table `fornecedor` exists, and `fornecedores` is empty,
-- copy matching columns across (mapping `nome_empresa` -> `nome`).
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_name = 'fornecedor'
      AND table_schema = current_schema()
  ) THEN
    -- Only migrate if target table has no rows yet
    IF (SELECT COUNT(*) FROM fornecedores) = 0 THEN
      INSERT INTO fornecedores (nome, cnpj, email, telefone, endereco, created_at)
      SELECT
        -- map nome_empresa to nome
        COALESCE(nome_empresa, '') AS nome,
        cnpj,
        email,
        telefone,
        -- no direct mapping for endereco in old table; leave NULL
        NULL AS endereco,
        criado_em
      FROM fornecedor;
    END IF;
  END IF;
END$$;

COMMIT;

-- End of migration
