# Tests ponderada

O fluxo implementado segue esta ordem:

```txt
Usuario -> Controller -> Service -> Repository -> Banco
                                  -> SistemaLog
```

## 1. Relacao com o WAD

O diagrama UML **Atualizar Producao** descreve uma requisicao `PUT /producao/:id`, na qual:

1. O usuario envia dados para atualizar uma producao.
2. O Controller recebe a requisicao.
3. O Service verifica autorizacao.
4. O Service valida os dados.
5. O Repository atualiza o banco.
6. O Service dispara um log assincrono.
7. O Controller responde `200 OK` em caso de sucesso.

Relação entre fluxo e WAD:

| Requisito | Relacao com o fluxo |
|---|---|
| RF008 | Permite edicao/atualizacao de registros |
| RF011 | Garante historico/auditoria de alteracoes |

Relação com regra de negócio:

| Regra | Relacao com o fluxo |
|---|---|
| RN10 | Toda alteracao deve gerar trilha de auditoria |


### Justificativa

Com base nos diagramas criados pelo grupo, a partir do mapeamento da solução e das dores do parceiro de projeto, Atvos, foram feitos sete diagramas distintos com o objetivo de atender as regras de negócio e requisitos, tanto funcionais quanto não funcionais. Portanto, fiquei responsável pelo diagrama que demonstra o fluxo de acesso de um usuário a plataforma para realizar mudanças em dados já cadastrados. Dessa forma, o fluxo pretende demonstrar:

| Sucesso | Usuário acessa a plataforma, registra as mudanças e estas são salvas no banco de dados |

| Regra de negócio violada | Service irá rejeitar a requisição feita pelo controller, pois pelo sistema será verificado a violação da regra de negócio que gerencia esse fluxo |

| Payload inválido | A validação pelo Controller será recusada, portanto retornará erro 400 de payload sem campos obrigatórios |

| Validação de persistência | Essa validação será feita com SELECT diretamente no banco utilizado, no caso o Supabase do grupo |

Matriz 


| RF | RN | TESTE |                                      
|----|----|-------|
| RF008| RN10 | persistencia no banco |
| RF008| RN10 | payload invalido |
| RF011 | RN10 | sucesso | 
| RF011 | RN10 | regra de negocio violada |