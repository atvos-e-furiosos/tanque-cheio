# Gerenciamento de Contrato — Backend

Sistema de gerenciamento de contratos vinculados a fornecedores, desenvolvido em Node.js + TypeScript + Express + PostgreSQL.

A exclusão de contratos é lógica (campo `excluido`). Integrações externas (SistemaLog) são desacopladas e mockadas em testes.

> Este README documenta o backend que vive nesta pasta `src/`. O README da raiz do projeto continua sendo o template institucional do Inteli.

---

## 1. Tecnologias utilizadas

### Dependências de produção

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `express` | ^5.2.1 | Framework HTTP minimalista usado para roteamento e middlewares. |
| `pg` | ^8.21.0 | Driver oficial do PostgreSQL para Node.js (pool de conexões e queries parametrizadas). |
| `dotenv` | ^17.4.2 | Carrega variáveis de ambiente do arquivo `.env` (ex.: `DATABASE_URL`, `PORT`). |

### Dependências de desenvolvimento

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| `typescript` | ^5.5.4 | Compilador TypeScript — tipagem estática em todo o projeto. |
| `ts-node` | ^10.9.2 | Executa arquivos `.ts` direto (usado pelo script `npm run migrate`). |
| `ts-node-dev` | ^2.0.0 | Hot-reload em desenvolvimento (`npm run dev`). |
| `ts-jest` | ^29.4.10 | Preset que permite Jest rodar TypeScript sem build prévio. |
| `jest` | ^30.4.2 | Test runner usado para os testes de integração. |
| `supertest` | ^7.2.2 | Dispara requisições HTTP contra a `app` Express sem subir o servidor. |
| `@types/express` | ^5.0.6 | Tipos do Express. |
| `@types/jest` | ^30.0.0 | Tipos do Jest. |
| `@types/node` | ^25.9.1 | Tipos da API do Node.js. |
| `@types/pg` | ^8.20.0 | Tipos do driver `pg`. |
| `@types/supertest` | ^7.2.0 | Tipos do supertest. |

---

## 2. Estrutura de pastas

```
src/
├── package.json
├── tsconfig.json
├── jest.config.ts
├── .env.example
├── README.md                              ← este arquivo
├── app.ts                                  configura o Express (middlewares, rotas, errorHandler)
├── server.ts                               inicializa o servidor HTTP (porta)
├── controllers/
│   └── contrato.controller.ts              camada HTTP: lê req, chama service, devolve res
├── services/
│   └── contrato.service.ts                 regras de negócio (RN-01 a RN-04) e orquestração
├── repositories/
│   └── contrato.repository.ts              acesso a dados (SQL parametrizado) + RN-05
├── models/
│   └── contrato.model.ts                   interfaces TypeScript do domínio
├── routes/
│   └── contrato.routes.ts                  mapeamento de rotas → controllers
├── helpers/
│   └── sistemaLog.ts                       integração externa assíncrona (mockada em testes)
├── errors/
│   └── AppError.ts                         AppError, ValidationError, NotFoundError
├── middlewares/
│   └── errorHandler.ts                     captura erros e devolve JSON consistente
├── database/
│   ├── connection.ts                       pool do pg lendo DATABASE_URL
│   ├── migrate.ts                          runner que aplica os .sql em ordem
│   └── migrations/
│       └── 01_create_contratos.sql         DDL da tabela contratos
└── tests/
    └── contrato.integration.spec.ts        suite de integração (banco real + SistemaLog mock)
```

**Legenda das camadas**

- **controller**: traduz HTTP ↔ domínio. Não conhece banco nem regras de negócio.
- **service**: onde vivem as regras de negócio (validações, encadeamento de operações).
- **repository**: única camada que fala SQL com o banco. Encapsula `pool.query`.
- **model**: contratos de tipo (TypeScript) do domínio — sem comportamento.
- **routes**: declaração de endpoints; encaminha para o controller correspondente.
- **helpers**: utilitários e integrações externas (ex.: `SistemaLog`).
- **errors**: hierarquia de erros tipados (`AppError`, `ValidationError`, `NotFoundError`).
- **middlewares**: cross-cutting concerns (log, parsing, tratamento de erro).
- **database**: conexão, migrations e scripts de schema.
- **tests**: testes de integração que sobem `app` e batem no Postgres real.

---

## 3. Configuração do ambiente

```
1. Clonar o repositório
2. Entrar na pasta src/
3. Instalar dependências: npm install
4. Criar o arquivo .env baseado no .env.example
5. Preencher a variável DATABASE_URL com a string de conexão PostgreSQL
6. Rodar a migration: npm run migrate
7. Iniciar o servidor: npm run dev
```

Conteúdo do `.env.example`:

```
DATABASE_URL=postgresql://usuario:senha@host:5432/banco
PORT=3000
```

Scripts disponíveis no `package.json`:

| Script | Comando | Função |
|--------|---------|--------|
| `npm run dev` | `ts-node-dev --respawn --transpile-only server.ts` | Sobe o servidor com hot-reload |
| `npm run build` | `tsc` | Compila TypeScript para `dist/` |
| `npm start` | `node ../dist/server.js` | Roda a build de produção |
| `npm run migrate` | `ts-node database/migrate.ts` | Aplica migrations `.sql` em ordem |
| `npm test` | `jest` | Roda a suite de integração |

---

## 4. Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/fornecedor/:id/contrato` | Retorna contrato ativo do fornecedor |
| POST | `/fornecedor/:id/contrato` | Cadastra novo contrato |
| PATCH | `/fornecedor/:id/contrato` | Atualiza contrato existente |
| DELETE | `/fornecedor/:id/contrato` | Exclusão lógica do contrato |

### GET `/fornecedor/:id/contrato`

Sem body.

**200 OK**
```json
{
  "id": 1,
  "fornecedor_id": 1,
  "descricao": "Contrato seed inicial",
  "valor": 1000,
  "data_inicio": "2026-01-01",
  "data_fim": "2026-12-31",
  "excluido": false,
  "created_at": "2026-05-21T13:00:00.000Z"
}
```

**404 Not Found**
```json
{ "error": "NotFoundError", "message": "Contrato não encontrado para o fornecedor" }
```

### POST `/fornecedor/:id/contrato`

**Body**
```json
{
  "descricao": "Contrato de prestação de serviço",
  "valor": 5500.50,
  "data_inicio": "2026-06-01",
  "data_fim": "2027-06-01"
}
```

**201 Created** — devolve o contrato persistido com `id`.

**400 Bad Request** (RN-02 / RN-03 / RN-04)
```json
{ "error": "ValidationError", "message": "descricao é obrigatório" }
```
```json
{ "error": "ValidationError", "message": "valor deve ser maior que zero" }
```
```json
{ "error": "ValidationError", "message": "data_fim deve ser posterior a data_inicio" }
```

### PATCH `/fornecedor/:id/contrato`

**Body** (qualquer subconjunto de campos)
```json
{ "valor": 7800.00, "data_fim": "2028-06-01" }
```

**200 OK** — contrato atualizado.
**400 Bad Request** — quando a atualização viola RN-03/RN-04.
**404 Not Found** — quando não há contrato ativo (RN-01).

### DELETE `/fornecedor/:id/contrato`

Sem body. Faz **exclusão lógica** (`excluido = true`).

**200 OK**
```json
{
  "mensagem": "Contrato excluído logicamente",
  "contrato": {
    "id": 1,
    "fornecedor_id": 1,
    "excluido": true,
    "descricao": "...",
    "valor": 1000,
    "data_inicio": "2026-01-01",
    "data_fim": "2026-12-31",
    "created_at": "..."
  }
}
```

**404 Not Found** — sem contrato ativo para excluir.

---

## 5. Regras de negócio

| Código | Regra | Camada | Resposta |
|--------|-------|--------|----------|
| RN-01 | Contrato não encontrado ou excluído retorna erro | Service | 404 Not Found |
| RN-02 | `descricao` é obrigatório | Service | 400 Bad Request |
| RN-03 | `valor` deve ser maior que zero | Service | 400 Bad Request |
| RN-04 | `data_fim` deve ser posterior a `data_inicio` | Service | 400 Bad Request |
| RN-05 | Exclusão é sempre lógica (`excluido = true`) | Repository | — |

RN-01 é aplicada por todas as operações que dependem de um contrato ativo (GET / PATCH / DELETE). RN-02 a RN-04 são centralizadas na função `validarDados` do `contrato.service.ts`. RN-05 é garantida porque o repository nunca emite `DELETE FROM`: a função `excluirContrato` faz `UPDATE contratos SET excluido = true`.

---

## 6. Testes de integração

**O que são** — testes que exercitam o sistema de ponta a ponta: requisição HTTP entra pelo Express, passa por middlewares, controller, service e repository, e chega ao Postgres real. Diferente de testes unitários, não fazemos mock do banco — a ideia é provar que tipo de coluna, índice, query SQL e mapeamento de retorno estão coerentes.

**Por que o banco não é mockado** — mockar o repositório transformaria isso em um teste unitário do service. Queremos verificar que a query realmente persiste, que `NUMERIC(12,2)` volta corretamente, que `excluido` é setado para `true` na exclusão lógica e que a `CHECK (valor > 0)` do schema é compatível com a RN-03 do service.

**Como o SistemaLog é mockado** — no topo do arquivo de testes:

```ts
jest.mock('../helpers/sistemaLog');
```

Esse `jest.mock` substitui automaticamente as exports do módulo por funções `jest.fn()`. Depois é só importar normalmente:

```ts
import { registrarCadastro, registrarExclusao } from '../helpers/sistemaLog';
expect(registrarCadastro).toHaveBeenCalledWith(expect.any(Date), 'system', 99);
```

Isso isola o teste da integração externa e ainda permite verificar que o service de fato disparou o evento.

**Como rodar**

```sh
cd src
npm install
# garantir que a tabela existe:
npm run migrate
npm test
```

**Fluxo escolhido e justificativa**

> "O fluxo de cadastro de contrato foi escolhido por ser o mais crítico do sistema — concentra o maior número de regras de negócio (validação de valor, datas e campo obrigatório), envolve integração externa assíncrona (SistemaLog) que deve ser mockada, e exercita todas as camadas MVC de ponta a ponta com verificação real de persistência no banco."

---

## 7. Matriz RF → RN → Teste

| Requisito Funcional | Regra de Negócio | Caso de Teste |
|---------------------|------------------|---------------|
| RF-01: Visualizar contrato | RN-01: não encontrado/excluído | GET retorna 404 |
| RF-02: Cadastrar contrato | RN-02: descricao obrigatório | Caso 3 — payload inválido |
| RF-02: Cadastrar contrato | RN-03: valor > 0 | Caso 2 — RN violada |
| RF-02: Cadastrar contrato | Fluxo feliz | Caso 1 — sucesso |
| RF-02: Cadastrar contrato | Persistência confirmada | Caso 4 — banco real |
| RF-03: Atualizar contrato | RN-04: data_fim > data_inicio | Coberto no service |
| RF-04: Excluir contrato | RN-05: exclusão lógica | Caso bônus — excluido=true |

---

## 8. Histórico desta entrega (TDD em 2 commits)

A branch `feat/gerenciamento-de-contrato` foi entregue seguindo o ciclo **red → green** sugerido em aula:

| Commit | Estado | O que muda |
|--------|--------|-----------|
| **#1 — estrutura inicial com testes de RN quebrando** | 🔴 red | Toda a estrutura (rotas, controller, repository, service, models, helpers, errors, middlewares, migration, testes) está no lugar, mas o `validarDados` do service é um no-op. Happy path passa, mas Caso 2 e Caso 3 falham porque a validação de RN-02/RN-03 não é aplicada. |
| **#2 — implementa validações das regras de negócio** | 🟢 green | Implementa `validarDados` com RN-02, RN-03 e RN-04. Os 5 casos passam. |

A intenção do Commit 1 é deixar explícito que **os testes guiam a implementação**: primeiro escreve-se o teste que falha, depois o código que o faz passar.

---

## 9. Output esperado do `npm test` (após Commit 2)

```
PASS tests/contrato.integration.spec.ts
  Fluxo de cadastro de contrato — integração
    ✓ deve retornar 201 ao cadastrar contrato com dados válidos (74ms)
    ✓ deve retornar 400 ao cadastrar com valor negativo — RN violada (12ms)
    ✓ deve retornar 400 ao cadastrar sem descricao — payload inválido (8ms)
    ✓ deve persistir o contrato no banco após cadastro bem-sucedido (31ms)
    ✓ deve marcar excluido=true ao deletar contrato — exclusão lógica (24ms)

Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
Snapshots:   0 total
Time:        3.214 s
Ran all test suites.
```

---

## 10. Diagrama de sequência

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog
    Usuario->>Controller: POST /fornecedor/{id}/contrato
    Controller->>Service: cadastrarContrato(fornecedorId, dados)
    Service->>Service: validarDados(dados)
    alt Dados inválidos
        Service-->>Controller: ValidationError
        Controller-->>Usuario: 400 Bad Request
    else Dados válidos
        Service->>Repository: salvarContrato(fornecedorId, dados)
        Repository->>Banco: INSERT INTO contratos
        Banco-->>Repository: Sucesso
        Repository-->>Service: Contrato cadastrado
        Service--)SistemaLog: registrarCadastro() assíncrono
        Service-->>Controller: sucesso
        Controller-->>Usuario: 201 Created
    end
```
