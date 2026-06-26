# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="/assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# Operação Tanque Cheio

## Atvos e furiosos

## :student: Integrantes: 
- <a href="https://www.linkedin.com/in/ana-alicia-medina/">Ana Alícia Medina Santos da Rocha Nunes</a> 
- <a href="https://www.linkedin.com/in/felipe-limonge/">Felipe Limonge Macedo</a>
- <a href="https://www.linkedin.com/in/gabriel-thomas-correia-scatolin/">Gabriel Thomas Correia Scatolin</a>
- <a href="https://www.linkedin.com/in/guilherme-ludovico-fraga-0625b425a/">Guilherme Ludovico Fraga</a> 
- <a href="https://www.linkedin.com/in/j%C3%BAlia-silva-sales/">Júlia Silva Sales</a> 
- <a href="https://www.linkedin.com/in/leonardo-galdino-carioca-braz-15256133a/">Leonardo Galdino Carioca Braz</a>
- <a href="https://www.linkedin.com/in/pedro-leal-5b8788341/">Pedro Estellita Leal</a>

## :teacher: Professores:
### Orientador(a) 
- <a href="https://www.linkedin.com/in/fabiocassiosouza/">Fabio Cassio Souza</a>
### Instrutores
- <a href="https://www.linkedin.com/in/marcelodesterro/">Marcelo de Paula do Desterro</a>
- <a href="https://www.linkedin.com/in/marcelo-gon%C3%A7alves-phd/">Marcelo Gonçalves</a> 
- <a href="https://www.linkedin.com/in/afonsolelis/">Afonso Cesar Lelis Brandão</a> 
- <a href="https://www.linkedin.com/in/cristinagramani/">Cristina Gramani</a>
- <a href="https://www.linkedin.com/in/bruna-mayer/">Bruna Mayer</a>

## 📝 Descrição

## Descrição do Projeto

Operação Tanque Cheio é uma aplicação web desenvolvida para centralizar e organizar os dados de fornecedores de cana e fazendas parceiras da [Atvos](https://www.atvos.com/), uma das empresas líderes do setor de bioenergia no Brasil, com atuação na produção e exportação de biocombustíveis, combustíveis sustentáveis e açúcar.

O sistema nasce para resolver um problema recorrente de gestão dispersa e pouco estruturada de informações estratégicas da empresa. Por meio da plataforma, cadastros de fornecedores e fazendas parceiras podem ser criados, editados e excluídos com segurança, seguindo um fluxo de aprovação controlado por um usuário administrador. Além disso, é possível visualizar e editar as informações contratuais de cada entidade cadastrada, bem como exportá-las no formato desejado, facilitando a gestão documental do negócio.

Um dashboard interativo complementa a aplicação, permitindo que os usuários visualizem métricas relevantes de forma dinâmica, com base em dados reais provenientes do banco de dados.

A solução foi construída com a stack EJS + Node.js + Express.js + TypeScript e banco de dados PostgreSQL via Supabase, contando ainda com testes automatizados implementados via Jest para garantir a qualidade, o funcionamento correto e a confiabilidade do sistema como um todo.

## 📝 Link de demonstração

[Link do video de demonstração](https://youtu.be/AC07yEnrSJQ)

## 📁 Estrutura de pastas

Dentre os arquivos e pastas presentes na raiz do projeto, definem-se:

```
G01/
|
|—— documentos/
|   └─ outros/
|   └─ assets/
|—— src/
|   └─ config/
|   └─ controllers/
|   └─ helpers/
|      └─ scripts/
|   └─ middlewares/
|   └─ migrations/
|      └─ sql/
|   └─ repositories/
|      └─ models/
|   └─ routes/
|   └─ services/
|   └─ tests/
|    └─ integration/
|      └─ controllers/
|      └─ helpers/
|    └─ unit/
|   └─ views/
|      └─ admin/
|      └─ avaliar/
|      └─ consulta/
|      └─ contrato/
|      └─ contratos/
|      └─ editar/
|      └─ erro/
|      └─ fornecedores/
|      └─ historico/
|      └─ inicio/
|      └─ login/
|      └─ notificacoes/
|      └─ novo-cadastro/
|      └─ parceiros/
|      └─ partials/
|      └─ perfil/
|      └─ public/
|         └─assets/
|           └─icons/
|             └─admin/
|             └─avaliar/
|             └─consulta/
|             └─contrato/
|             └─editar/
|             └─historico/
|             └─inicio/
|             └─login/
|             └─notificacoes/
|             └─novo-cadastro/
|             └─solicitacoes/
|      └─ solicitacoes/
|      └─ users/
|      └─ validacao/
```


- <b>documentos</b>: aqui estão todos os documentos do projeto, como o Web Application  Document (WAD) bem como documentos complementares, na pasta "other".

- <b>src</b>: Todo o código fonte criado para o desenvolvimento do projeto de aplicação web.

- <b>README.md</b>: arquivo que serve como guia introdutório e explicação geral sobre o projeto e a aplicação (o mesmo arquivo que você está lendo agora).

## 💻 Configuração para desenvolvimento e execução do código

Aqui encontram-se todas as instruções necessárias para a instalação de todos os programas, bibliotecas e ferramentas imprescindíveis para a configuração do ambiente de desenvolvimento.

1. Baixar e instalar o [node.js](https://nodejs.org/pt-br/) (versão 24.15.0 LTS ou superior).
2. Cadastre-se no [Supabase](https://supabase.com) e crie uma nova base de dados.
3. Obtenha o link de conexão da sua base de dados clicando no botão "Connect". Dentro do menu de conexão, selecione a conexão "Direct" e selecione "Transaction pooler" como método de conexão. Desça a página e copie o link que inicia com `postgres://...` . 
4. Clone o repositório em questão utilizando:
```bash
git clone "https://git.inteli.edu.br/graduacao/2026-1b/t28/g01.git"
```
5. Na raiz do projeto, crie um arquivo .ENV e nele insira: 
```env
DATABASE_URL= [link_da_sua_base_de_dados]
PORT=3000
JWT_SECRET=[chave_secreta_gerada_no_passo_abaixo]
JWT_EXPIRES_IN=1h
BCRYPT_SALT_ROUNDS=10

# SMTP para envio de notificacoes por e-mail - preencha as informações de acordo com o seu servidor SMTP
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_STARTTLS=true
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
SMTP_HELO_DOMAIN=localhost
SMTP_TIMEOUT_MS=10000
``` 
No link do seu banco de dados, troque o trecho `[YOUR_PASSWORD]` pela senha definida na sua criação, removendo os colchetes.

> **Geração do JWT_SECRET:** O valor de `JWT_SECRET` deve ser uma chave aleatória e segura, com no mínimo 64 bytes. Para gerá-la, execute o seguinte comando no terminal e copie o resultado para o arquivo `.env`:
> ```sh
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```
> Nunca utilize uma chave previsível ou fixa em ambiente de produção.

> **Custo do bcrypt (`BCRYPT_SALT_ROUNDS`):** O valor `10` é adequado para desenvolvimento e homologação, pois equilibra segurança e tempo de resposta no login. Para ambientes de produção, recomenda-se `12` ou superior, aceitando um tempo de hash ligeiramente maior em troca de maior resistência a ataques de força bruta.

6. Abra o "prompt de comando" ou o "terminal" e, após, abra a pasta "src" no diretório raiz do repositório clonado utilizando `cd src`. Em seguida, instale as dependências do projeto utilizando o comando:

```sh
npm install
```
Isso instalará todas as dependências definidas no arquivo <b>package.json</b> que são necessárias para rodar o projeto.

7. Após instalar as dependências, realize as migrações para seu banco de dados criado com

```sh
npm run migrate
```

Assim as tabelas presentes serão enviadas ao banco de dados, permitindo que a aplicação funcione corretamente.

8. Com as tabelas já presentes no banco de dados, abra o editor SQL do Supabase, presente na barra lateral como "SQL Editor" e insira o código a seguir para criar seu usuário

```sql
create extension if not exists pgcrypto;

insert into usuario (
  nome,
  email,
  senha_hash,
  perfil,
  status
)
values (
  'Seu Nome', -- Troque por um nome de sua escolha
  'seu@email.com', -- Troque por um email de sua escolha
  crypt('SuaSenha', gen_salt('bf', 10)), -- Insira uma senha de sua escolha
  'admin', -- Troque por 'user' se quiser criar um usuário comum
  'ativo'
)
returning id, nome, email, perfil, status;
```
Você criará um usuário para conseguir realizar a autenticação na plataforma.
 
9. Para validar que a suíte de testes está passando corretamente, execute:

```sh
npm test
```

Todos os testes devem ser concluídos com sucesso (108 testes em 18 suítes). Esse passo garante que a instalação e a configuração do banco estão corretas antes de subir o servidor.

10. Agora você pode acessar a aplicação executando o comando `npm start` na pasta src e inserindo o link http://localhost:3000/ no seu navegador de preferência.

11. O servidor está online. Para validar os fluxos autenticados de ponta a ponta, siga o roteiro abaixo:

   - **Login:** Acesse `http://localhost:3000/` e autentique-se com o e-mail e senha do usuário criado no passo 8. O sistema deve redirecionar para a tela inicial (`/inicio`).
   - **Cadastro:** Navegue até `/novo-cadastro`, preencha os campos obrigatórios e salve. Verifique se o registro aparece na tela de consulta.
   - **Consulta e edição:** Acesse `/consulta`, localize o cadastro criado e clique em editar. Altere um campo e salve. O sistema deve registrar a alteração no histórico.
   - **Histórico:** Na tela de visualização do cadastro, acesse o histórico e confirme que a alteração realizada aparece com data, autor e descrição do campo modificado.
   - **Autorização por perfil:** Faça logout e autentique-se com um usuário de perfil diferente (ex: coordenador). Verifique que as funcionalidades restritas ao administrador (ex: solicitações) não estão acessíveis.
   - **Logout:** Clique em "Sair" na barra lateral e confirme que o redirecionamento para a tela de login ocorre e o acesso às rotas protegidas é bloqueado.

## 🗃 Histórico de lançamentos

* 0.5.0 - 26/06/2026
    * Finalização do MVP.
* 0.4.0 - 12/06/2026
    * Integração do back-end com o front-end e estudo de mercado.
* 0.3.0 - 29/05/2026
    * Primeira versão do sistema back-end e prototipação de alta fidelidade com guia de estilos.
* 0.2.0 - 15/05/2026
    * Prototipação de baixa fidelidade (wireframes) e modelagem do banco de dados.
* 0.1.0 - 30/04/2026
    * Análise do setor de mercado, entendimento do usuário e formulação de requisitos funcionais e não funcionais.

## 📋 Licença/License
<a href="https://git.inteli.edu.br/graduacao/2026-1b/t28/g01">Tanque Cheio</a> © 2026 by <a href="https://git.inteli.edu.br/graduacao/2026-1b/t28/g01">INTELI, <a href="https://www.linkedin.com/in/ana-alicia-medina/">Ana Alicia Medina Santos da Rocha Nunes</a>, <a href="https://www.linkedin.com/in/felipe-limonge/">Felipe Limonge Macedo</a>, <a href="https://www.linkedin.com/in/gabriel-thomas-correia-scatolin/">Gabriel Thomas Correia Scatolin</a>, <a href="https://www.linkedin.com/in/guilherme-ludovico-fraga-0625b425a/">Guilherme Ludovico Fraga</a>, <a href="https://www.linkedin.com/in/j%C3%BAlia-silva-sales/">Júlia Silva Sales</a>, <a href="https://www.linkedin.com/in/leonardo-galdino-carioca-braz-15256133a/">Leonardo Galdino Carioca Braz</a>, <a href="https://www.linkedin.com/in/pedro-leal-5b8788341/">Pedro Estellita Leal</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1">
