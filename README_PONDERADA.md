# Ponderada de Programação II - Criação de Endpoints

Nesta atividade ponderada, realizei a criação de testes das camadas do back-end do fluxo de vizualização do dashboard. Os testes foram criados utilizando a suite Jest com a linguagem Typescript, integrando ao sistema npm com Node. 

## O fluxo

![Fluxo de Vizualização de Dashboards](documentos/assets/diagramaUMLVizualizacaoDashboard.png)
Diagrama de Vizualização do Dashboard. Elaboração própria (2026)

O fluxo consiste de cinco camadas: Controller, Service, Repository, Banco e SistemaLog. De início, o usuário envia uma requisição GET ao controller, com o endpoint `/dashboard/apis`, o controller irá enviar uma requisição ao service para obter os KPIs do dashboard de acordo com os filtros especificados, o service irá realizar uma validação das permissões do usuário, que no caso de ausência das permissões adequadas irá retornar um `ForbiddenError` ao controller, que retornará um erro `403: Forbidden`. No caso canônico o service requisitará uma busca dos KPIs com os filtros especificados ao Repository, que enviará uma requisição ao banco para selecionar todos os parceiros/fornecedores que estão ativos e não excluidos. O banco retornará os dados brutos dos KPIs, assim como o repository, sendo o Service o responsável pelos cálculos. No caso de erro de processamento, o Service retornará um InternalError e o controller, um 500: Internal Server Error. Caso contrário, os KPIs serão sucetivamente retornados ao usuário com um código 200 OK. O acesso será logado em todas as ocasiões.

## Matriz de Rastreabilidade

| RF | RN | Teste |
| --- | --- | --- |
| RF012 - Apresentar dashboard executivo com KPIs operacionais | RN13 - Dashboard deve considerar somente dados válidos e não excluídos | `GET /dashboard/kpis deve retornar 200 com os KPIs do dashboard` |
| RF002 - Autorizar funcionalidades por perfil de acesso | RN03 - Cada ação protegida deve validar perfil antes da execução | `GET /dashboard/kpis deve retornar 200 com os KPIs do dashboard` |
| RF007 - Permitir consulta/listagem com filtros | RN13 - Dados excluídos não devem entrar em consultas do dashboard | `GET /dashboard/kpis deve retornar 200 com os KPIs do dashboard` |
| RF011 - Exibir histórico/auditoria de alterações por registro | RN10 - Alterações devem gerar trilha de auditoria | `GET /dashboard/kpis deve retornar 200 com os KPIs do dashboard` |
