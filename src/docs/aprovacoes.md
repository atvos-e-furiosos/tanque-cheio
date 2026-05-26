# Modulo de Processamento de Decisoes/Aprovacoes

## Justificativa de Fluxo

A separacao em camadas Controller-Service-Repository reduz acoplamento e torna o fluxo mais testavel. O Controller fica responsavel por traduzir HTTP em entrada de aplicacao: parametros, cabecalhos, payload e status de resposta. O Service concentra as regras de negocio RN1, RN2, RN3 e RN4, permitindo validar autorizacao, existencia, estado e decisao sem depender de detalhes do Express ou do SQL. O Repository isola persistencia com SQL parametrizado, protegendo contra SQL Injection e permitindo que o teste de integracao exercite o caminho real ate o PostgreSQL.

Essa divisao tambem facilita manutencao: mudancas de schema ou query tendem a ficar no Repository; alteracoes de regras ficam no Service; e ajustes de contrato HTTP ficam no Controller. Como o teste passa pela rota e depois consulta o banco diretamente, ele valida a integracao entre as camadas sem mocks de persistencia.

## Matriz de Rastreabilidade

| Requisito Funcional (RF) | Regra de Negocio (RN) | Nome do Teste no Jest |
| --- | --- | --- |
| RF1 - Permitir que um aprovador autorizado altere o status de uma solicitacao | RN1 - Validar permissao do usuario | Sucesso: aprova uma solicitacao pendente por um usuario autorizado |
| RF1 - Permitir processamento de decisao somente para solicitacoes existentes e pendentes | RN3 - Se a solicitacao ja estiver processada, retornar 409 Conflict | Regra de Negocio Violada: retorna 409 ao aprovar solicitacao ja processada |
| RF1 - Processar decisao com payload valido | Validacao de entrada - decisao e justificativa obrigatoria para rejeicao | Payload Invalido: retorna 400 quando rejeicao nao informa justificativa obrigatoria |
| RF1 - Persistir a decisao tomada | RN4 - Se aprovada, atualizar o status e aplicar alteracoes | Verificacao de Persistencia: confirma no banco que o status foi alterado para APROVADA |

