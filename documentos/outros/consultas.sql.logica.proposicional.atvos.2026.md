# 3.X. Consultas SQL e lógica proposicional (sprint 3)

## Introdução

Nesta seção, serão apresentadas as principais consultas SQL e aplicações de lógica proposicional utilizadas no desenvolvimento do banco de dados da aplicação web da Atvos. O objetivo dessas consultas é permitir a manipulação, recuperação e validação das informações armazenadas no sistema, garantindo integridade, rastreabilidade e segurança no gerenciamento de parceiros, fornecedores e usuários autenticados na plataforma.

A solução desenvolvida para a Atvos utiliza um banco de dados relacional estruturado para armazenar informações relacionadas aos parceiros arrendatários, fornecedores de cana-de-açúcar, históricos de interações e usuários do sistema. Além disso, o sistema conta com uma funcionalidade de login, responsável por controlar o acesso dos usuários conforme suas credenciais cadastradas.

Nesse contexto, as consultas SQL foram projetadas para atender às principais operações da plataforma, como autenticação de usuários, cadastro de registros, busca de informações e geração de dados para dashboards operacionais. Paralelamente, a lógica proposicional foi aplicada na definição de regras condicionais responsáveis por validar informações críticas do sistema.

---

## Estrutura lógica utilizada no sistema

A aplicação utiliza regras lógicas para garantir que apenas usuários autorizados tenham acesso à plataforma e que os dados cadastrados permaneçam consistentes ao longo das operações.

### Exemplo de lógica proposicional aplicada ao login

Considere as seguintes proposições:

- P: O e-mail informado existe no banco de dados.
- Q: A senha informada corresponde à senha cadastrada.
- R: O usuário possui permissão de acesso.

A condição necessária para permitir o login no sistema pode ser representada pela seguinte expressão lógica:

\[
(P \land Q \land R)
\]

Ou seja, o acesso somente será autorizado quando:

- o e-mail existir;
- a senha estiver correta;
- e o usuário possuir permissão de acesso.

Caso qualquer uma dessas condições seja falsa, o sistema bloqueará o login e exibirá uma mensagem de erro.

### Exemplo de validação cadastral

No cadastro de parceiros e fornecedores, também são utilizadas regras lógicas para impedir duplicidade de registros.

Considere:

- A: O CPF/CNPJ já está cadastrado.
- B: Todos os campos obrigatórios foram preenchidos.

A regra de validação pode ser representada por:

\[
(\neg A \land B)
\]

Assim, um novo cadastro somente será permitido quando:

- não existir outro registro com o mesmo CPF/CNPJ;
- e todos os campos obrigatórios estiverem preenchidos corretamente.

---

## Consultas SQL aplicadas ao sistema

As consultas SQL desenvolvidas no projeto possuem como finalidade principal garantir o funcionamento das funcionalidades previstas nas User Stories da aplicação.

### 1. Consulta de autenticação de usuários

```sql
SELECT id_usuario, nome, perfil
FROM usuarios
WHERE email = 'usuario@atvos.com'
AND senha = SHA2('senhaDigitada', 256)
AND ativo = true;
```

### Objetivo

Essa consulta verifica se:

- o e-mail informado existe;
- a senha corresponde à cadastrada;
- e o usuário está ativo no sistema.

Caso a consulta retorne resultados, o acesso é autorizado.

---

### 2. Consulta para cadastro de parceiros

```sql
INSERT INTO parceiros (
    nome,
    cpf_cnpj,
    contato,
    localizacao_terra,
    area_arrendada
)
VALUES (
    'Carlos Henrique',
    '12345678900',
    '(19) 99999-9999',
    'Piracicaba - SP',
    150
);
```

### Objetivo

Essa consulta realiza o cadastro de novos parceiros arrendatários no banco de dados da plataforma.

Antes da inserção, o sistema executa validações para impedir duplicidade de CPF/CNPJ e verificar o preenchimento obrigatório dos campos.

---

### 3. Consulta para busca de parceiros cadastrados

```sql
SELECT nome, cpf_cnpj, area_arrendada
FROM parceiros
WHERE nome LIKE '%Carlos%';
```

### Objetivo

Essa consulta permite localizar parceiros cadastrados no sistema por meio de buscas parciais utilizando o nome informado pelo usuário.

Esse recurso é utilizado na funcionalidade de pesquisa integrada da plataforma.

---

### 4. Consulta de visualização de fornecedores

```sql
SELECT nome, volume_fornecimento, localizacao
FROM fornecedores
ORDER BY volume_fornecimento DESC;
```

### Objetivo

A consulta organiza os fornecedores de acordo com o volume de fornecimento de cana-de-açúcar, permitindo melhor análise operacional por parte dos gestores da Atvos.

---

### 5. Consulta de histórico de interações

```sql
SELECT p.nome,
       e.tipo_encontro,
       e.data_encontro,
       e.observacoes
FROM encontros e
INNER JOIN parceiros p
ON e.id_parceiro = p.id_parceiro
ORDER BY e.data_encontro DESC;
```

### Objetivo

Essa consulta permite visualizar o histórico completo de encontros e interações realizados com parceiros cadastrados na plataforma.

Com isso, o sistema garante rastreabilidade das informações e continuidade operacional mesmo em mudanças de equipe.

---

## Relação entre SQL e lógica proposicional

A lógica proposicional está diretamente conectada às consultas SQL utilizadas no sistema, principalmente nas cláusulas condicionais `WHERE`, responsáveis pela filtragem e validação de informações.

Por exemplo, na autenticação do usuário:

```sql
WHERE email = 'usuario@atvos.com'
AND senha = SHA2('senhaDigitada', 256)
AND ativo = true;
```

A condição acima representa logicamente:

\[
(email_valido \land senha_correta \land usuario_ativo)
\]

Portanto, as operações realizadas pelo banco de dados dependem diretamente da aplicação de operadores lógicos como:

- AND (\(\land\))
- OR (\(\lor\))
- NOT (\(\neg\))

Esses operadores são fundamentais para garantir que as regras de negócio da plataforma sejam respeitadas durante todas as operações realizadas no sistema.

---

## Considerações finais

A utilização de consultas SQL integradas à lógica proposicional contribui diretamente para a segurança, confiabilidade e organização da aplicação desenvolvida para a Atvos. Por meio dessas estruturas, o sistema consegue validar acessos, impedir inconsistências cadastrais, organizar informações estratégicas e garantir rastreabilidade dos dados armazenados.

Além disso, a implementação de um sistema de login associado ao banco de dados permite maior controle sobre os usuários que acessam a plataforma, assegurando que apenas pessoas autorizadas possam visualizar ou modificar informações críticas da operação.

Dessa forma, a combinação entre banco de dados relacional, consultas SQL e lógica proposicional torna-se essencial para o funcionamento eficiente da aplicação web desenvolvida pela turma 2026 no contexto operacional da Atvos.
