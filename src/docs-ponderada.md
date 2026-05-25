Entrega da Ponderada

1. Fluxo Documentado e Justificativa de Escolha
   Fluxo Escolhido: Consulta de Fornecedores (Listagem de fornecedores cadastrados).
   Justificativa: A consulta de fornecedores é um fluxo crítico para a operação da Atvos. Esse fluxo garante que os Coordenadores de Fornecedores e Gerentes de Operações tenham uma visão rápida e consolidada das empresas cadastradas. A escolha se deu por envolver regras de negócio essenciais, como a restrição de CNPJs duplicados e a filtragem de fornecedores inativos (soft-delete), sendo ideal para a validação do uso do banco de dados relacional (PostgreSQL) sob a arquitetura MVC.
   O diagrama do fluxo está documentado nos assets (`documentos/assets/diagramaUMLConsulta.png`).

2. Suite Jest e Uso de Banco Real
   A suíte de testes foi construída no arquivo `src/tests/fornecedor.spec.ts` seguindo as regras da atividade:

- Conexão **direta e real com o banco de dados PostgreSQL** (sem mocks no banco).
- O banco de dados é **limpo e reseedado antes de cada teste** por meio do bloco `beforeEach` utilizando o comando `TRUNCATE TABLE fornecedores RESTART IDENTITY CASCADE`.
- A integração reflete as regras (como a constrição de UNIQUE para CNPJ, adicionada via migrations).

3. Matriz RF → RN → Teste

| RF          | Requisito Funcional                                            | RN   | Regra de Negócio                                                   | Caso de Teste                                        |
| ----------- | -------------------------------------------------------------- | ---- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| RF007       | O sistema deve permitir consulta/listagem com busca e filtros. | RN13 | Devem considerar somente dados válidos e não excluídos (Inativos). | `deve retornar fornecedores válidos cadastrados`     |
| RF007       | O sistema deve permitir consulta/listagem com busca e filtros. | RN13 | Devem considerar somente dados válidos e não excluídos (Inativos). | `não deve retornar fornecedores deletados`           |
| RF006       | O sistema deve permitir cadastro de fornecedores.              | RN06 | Cadastro de fornecedor deve conter CPF/CNPJ único.                 | `não deve permitir fornecedores com CNPJ duplicado`  |
| RNF-CONF-01 | Operações críticas devem manter consistência (Banco Real)      | N/A  | Persistência real obrigatória para testes de integração.           | `deve buscar fornecedores persistidos no PostgreSQL` |

4. Output de Execução dos Testes (`npm test`)
   professor falou que não precisava
   <img src="../assets/testes-executados.png">
