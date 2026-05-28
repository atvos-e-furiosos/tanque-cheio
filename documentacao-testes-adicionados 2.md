# Documentação: Adição de Testes Automatizados

Este documento descreve todas as adições e modificações feitas no projeto para a implementação dos testes automatizados exigidos, baseando-se no padrão `name.functionality.spec.ts` e na validação das Regras de Negócio (RNs) definidas pela arquitetura.

## 1. Novos Arquivos de Teste de Integração (src/tests/integration/)

### Arquivo: `auth.validate.spec.ts`
- **Endpoint Testado:** `GET /auth/validate`
- **Validações:**
  - Retorna `401` quando a requisição não possui token.
  - Retorna `401` quando o token JWT fornecido é falso/inválido.
  - Retorna `200` acompanhado de um status válido se o token estive correto.
- **Regras (RNs) Vinculadas:** Validação exata da **RN03** (Role Base Access e Middleware Security).

### Arquivo: `usuarios.create.spec.ts`
- **Endpoint Testado:** `POST /usuarios`
- **Validações:**
  - Garante a criação de um novo usuário retornando o status de sucesso.
  - Valida que o usuário recém-criado foi salvo com o status `"pendente"` (**RN04**).
  - Consulta o banco de dados diretamente via `pool` para afirmar que a senha sofreu hashing (**RN02**) antes de ser persistida.

### Arquivo: `parceiros.create.spec.ts`
- **Endpoint Testado:** `POST /parceiros`
- **Validações:**
  - Assegura estruturalmente a inserção associando a um `responsavel_id`.
  - Testa e verifica se o retorno é `400` ao enviar um CPF/CNPJ duplicado no corpo da requisição (**RN06** e **RN07**).

### Arquivo: `parceiros.list.spec.ts`
- **Endpoint Testado:** `GET /parceiros`
- **Validações:**
  - Checa a blindagem da rota devolvendo `401` caso não tenha o header de autenticação.
  - Comprova retorno `200` retornando uma lista com dados corretos mediante Autenticação Válida (**RN03**).

### Arquivo: `fornecedores.list.spec.ts`
- **Endpoint Testado:** `GET /fornecedores`
- **Validações:**
  - Checa a blindagem da rota devolvendo `401` caso não tenha o header de autenticação.
  - Comprova retorno `200` mediante Autenticação Válida (**RN03**).

---

## 2. Modificações no Código Fonte (Bugfixes)

### Modificação: `src/controllers/login.controller.ts`
- **Problema Encontrado:** O método `validate()` da rota `/auth/validate` apenas testava a presença do Header com a string 'Bearer' (existência do token), sem validar na prática a integridade ou a assinatura utilizando a chave `JWT_SECRET`.
- **Implementação:** Foi introduzido o pacote `jsonwebtoken`. Agora o método aplica a função `jwt.verify()` localmente; caso a validação falhe (assinatura falsa ou expirada), o fluxo é jogado para um bloco `catch` devolvendo de forma restrita o status HTTP `401 (Unauthorized)`.

## 3. Comandos Importantes
- Os testes podem ser evocados todos de uma vez via comando:
  ```bash
  npm run test
  ```
- Para rodar apenas as novas integrações individualmente para debugging de mocks do BD com Jest:
  ```bash
  npx jest src/tests/integration/auth.validate.spec.ts
  # Substitua o nome do arquivo conforme necessário
  ```
