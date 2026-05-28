# WAD - Web Application Document - Módulo 2 - Inteli

## Atvos e furiosos

#### Nomes dos integrantes do grupo

- <a href="https://www.linkedin.com/in/ana-alicia-medina/">Ana Alícia Medina Santos da Rocha Nunes</a>
- <a href="https://www.linkedin.com/in/bruno-calenda-45607b3aa/">Bruno Calenda Abreu</a>
- <a href="https://www.linkedin.com/in/felipe-limonge/">Felipe Limonge Macedo</a>
- <a href="https://www.linkedin.com/in/gabriel-thomas-correia-scatolin/">Gabriel Thomas Correia Scatolin</a>
- <a href="https://www.linkedin.com/in/guilherme-ludovico-fraga-0625b425a/">Guilherme Ludovico Fraga</a>
- <a href="https://www.linkedin.com/in/j%C3%BAlia-silva-sales/">Júlia Silva Sales</a>
- <a href="https://www.linkedin.com/in/leonardo-galdino-carioca-braz-15256133a/">Leonardo Galdino Carioca Braz</a>
- <a href="https://www.linkedin.com/in/pedro-leal-5b8788341/">Pedro Estellita Leal</a>

## Sumário

[1. Introdução](#c1)

[2. Visão Geral da Aplicação Web](#c2)

[3. Projeto Técnico da Aplicação Web](#c3)

[4. Desenvolvimento da Aplicação Web](#c4)

[5. Testes da Aplicação Web](#c5)

[6. Estudo de Mercado e Plano de Marketing](#c6)

[7. Conclusões e trabalhos futuros](#c7)

[8. Referências](c#8)

[Anexos](#c9)

<br>

# <a name="c1"></a>1. Introdução (sprints 1 a 5)

&emsp;Foi identificado, no contexto da Atvos, que a gestão de parceiros de terras e fornecedores de cana-de-açúcar ainda é impactada pela utilização de planilhas descentralizadas, controles manuais e informações distribuídas entre diferentes áreas da empresa. Como consequência, ocorrem inconsistências cadastrais, duplicidade de registros e dificuldades no acompanhamento do histórico de interações realizadas ao longo das safras.

&emsp;Além disso, observou-se que parte relevante do relacionamento comercial permanece dependente do conhecimento individual de analistas e coordenadores responsáveis pelos parceiros. Esse cenário reduz a continuidade operacional em casos de mudanças de equipe, aumenta o retrabalho na consolidação de informações e dificulta a rastreabilidade das decisões tomadas durante o relacionamento comercial.

&emsp;Também foi constatada a ausência de uma base única e estruturada para armazenamento e consulta das informações estratégicas da operação. Dados relacionados a contratos, contatos, áreas e interações comerciais encontram-se dispersos em múltiplos arquivos e controles paralelos, limitando a agilidade operacional e reduzindo a confiabilidade das análises utilizadas na tomada de decisão.

&emsp;Como resposta a esse cenário, foi proposta uma aplicação web voltada à centralização das informações de parceiros e fornecedores da Atvos. A solução foi concebida para oferecer cadastro estruturado de dados, controle de acesso por perfil de usuário, rastreabilidade de alterações e armazenamento histórico das interações realizadas na plataforma.

&emsp;A aplicação busca apoiar o ciclo de consulta, cadastro e atualização de informações de forma integrada, reduzindo a dependência de controles externos e permitindo maior padronização dos processos relacionados à gestão de parceiros comerciais.

&emsp;Com a implementação da solução, espera-se aumentar a confiabilidade das informações, reduzir o tempo gasto na consolidação de dados e oferecer uma visão mais integrada dos relacionamentos comerciais da empresa, contribuindo para decisões mais rápidas, rastreáveis e orientadas por dados.

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

&emsp;A análise das 5 Forças de Porter permitiu compreender os principais fatores competitivos que influenciam a atuação da ATVOS no setor sucroenergético. Além da estrutura operacional e logística, observou-se que a organização e a confiabilidade das informações relacionadas a parceiros e fornecedores também impactam diretamente a eficiência da empresa e sua capacidade de resposta no mercado.

<div align="center">
  <sub>Imagem 1 - Infográfico 5 Forças de Porter - ATVOS</sub>
  <img src="assets/Infográfico 5 Forças de Porters.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

#### Rivalidade entre concorrentes: Alta

&emsp;A concorrência no setor é elevada, principalmente pela disputa por áreas agrícolas, fornecedores e eficiência logística. Além disso, os altos custos operacionais aumentam a necessidade de processos mais organizados e decisões rápidas. Nesse contexto, a centralização das informações pode contribuir para maior agilidade nas negociações, redução de retrabalho e melhor acompanhamento dos relacionamentos comerciais, evitando perda de oportunidades para concorrentes.

#### Poder de barganha dos fornecedores: Média

&emsp;A expansão para áreas de pastagem degradada amplia as possibilidades de cultivo e reduz parte da dependência de regiões tradicionalmente disputadas. Por outro lado, cresce a importância de fornecedores ligados à tecnologia e à gestão agrícola. Dessa forma, manter um histórico estruturado de contratos, interações e desempenho dos parceiros pode auxiliar a ATVOS na construção de relações mais previsíveis e organizadas ao longo das safras.

#### Ameaça de novos entrantes: Média

&emsp;O setor sucroenergético exige alto investimento financeiro, grande capacidade operacional e estrutura logística complexa, fatores que dificultam a entrada de novos concorrentes. Além disso, empresas que possuem processos organizados e gestão eficiente das informações tendem a operar com maior controle e capacidade de escala. Nesse cenário, sistemas voltados à governança de dados podem representar um apoio importante para eficiência operacional e competitividade.

#### Poder de barganha dos clientes: Média/Baixa

&emsp;Grandes compradores possuem elevado poder de negociação devido ao volume de consumo e à capacidade de buscar diferentes fornecedores no mercado. Por isso, manter informações atualizadas sobre contratos, disponibilidade e histórico de relacionamento torna-se relevante para garantir maior confiabilidade nas operações e apoiar decisões comerciais mais rápidas e seguras.

#### Ameaça de produtos substitutos: Baixa

&emsp;O etanol e outras fontes de bioenergia possuem relevância estratégica diante das discussões sobre transição energética e redução da dependência de combustíveis fósseis. Nesse contexto, a rastreabilidade das informações e a organização dos dados relacionados aos parceiros e fornecedores podem fortalecer a governança operacional da empresa e contribuir para maior confiabilidade dos processos ao longo da cadeia produtiva.


### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

&emsp;A análise SWOT é uma ferramenta pela qual o entendimento de um negócio ou projeto é facilitado por meio de quatro aspectos essenciais:

- Strengths (Forças): diferenciais e pontos fortes do negócio.
- Weaknesses (Fraquezas): o que pode ser melhorado e desafios internos.
- Opportunities (Oportunidades): fatores externos que podem impulsionar o crescimento.
- Threats (Ameaças): riscos e fatores que podem prejudicar a operação.

<div align="center">
  <sub>Imagem 2 - Análise SWOT - ATVOS</sub>
  <img src="assets/swot.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;Na imagem, é apresentada uma Matriz SWOT da empresa ATVOS, baseada nesses princípios. Pela matriz, é mostrado como a organização se posiciona diante dos principais fatores internos e externos identificados, permitindo uma visão clara de suas condições atuais e dos desafios do mercado.

### 2.1.3. Solução (sprints 1 a 5)

#### Problema Identificado

&emsp;O modelo atual de armazenamento de dados da Atvos é baseado em planilhas dispersas, o que compromete a organização das informações e dificulta sua visualização e interpretação de forma consolidada. Por essa fragmentação, a tomada de decisões ágil é impedida e o risco de inconsistências nos dados de parceiros e fornecedores é aumentado.

#### Dados Disponíveis

&emsp;Não se aplica.

#### Solução Proposta

&emsp;É proposta uma plataforma web centralizada, composta por dois dashboards principais destinados à visualização de dados de parceiros e fornecedores. Pela plataforma, o cadastro, a edição e a consulta de registros poderão ser realizados por usuários administradores de forma livre e estruturada. Os dados cadastrados poderão ser acessados por meio de mecanismo de busca integrado, garantindo navegabilidade eficiente entre os registros.

#### Forma de Utilização da Solução

&emsp;O acesso à plataforma será realizado por meio de autenticação via tela de login, com credenciais previamente cadastradas. Após o acesso, o registro de informações sobre parceiros e fornecedores poderá ser realizado pelo usuário, bem como sua visualização nos dashboards correspondentes e sua consulta por meio do mecanismo de busca disponível na interface. O cadastro de novos registros também será realizável diretamente pela plataforma.

#### Benefícios Esperados

&emsp;Espera-se que a solução proporcione à Atvos maior controle sobre seus dados operacionais, possibilitando a centralização, manipulação e visualização das informações em um único ambiente digital, de forma clara, organizada e intuitiva. Pela redução da dispersão de dados, contribuição direta deverá ser gerada para a eficiência dos processos internos e para a confiabilidade das informações utilizadas na tomada de decisão.

#### Critérios de Sucesso e Forma de Avaliação

&emsp;A solução será considerada bem-sucedida quando forem atendidos os KPIs (Key Performance Indicators) e OKRs (Objectives and Key Results) definidos para o projeto. A avaliação será conduzida por meio da verificação do funcionamento dos mecanismos da plataforma e da qualificação de suas funcionalidades, com base em critérios de usabilidade, desempenho e aderência aos requisitos estabelecidos.

### 2.1.4. Value Proposition Canvas (sprint 1):

&emsp;O Value Proposition Canvas (Canvas de Proposta de Valor) é uma ferramenta utilizada para analisar a relação entre o cliente e a solução proposta. Por ele, as principais dores, necessidades e expectativas do cliente podem ser identificadas, com conexão desses pontos aos benefícios e valores que o produto ou serviço oferece.

<div align="center">
  <sub>Imagem 3 - Canvas da proposta de valor - ATVOS</sub>
  <img src="assets/ValuePropositionCanvas.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;Neste projeto, o Canvas será utilizado para avaliar o alinhamento entre o site proposto e as necessidades da Atvos. A partir da identificação das tarefas, dores e ganhos esperados pela empresa, esses aspectos foram relacionados às funcionalidades da aplicação, garantindo que a solução esteja aderente ao escopo definido e gere valor real para o cliente.

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

&emsp;A Matriz de Risco é classificada como uma ferramenta de gestão visual utilizada para gerenciar ameaças e oportunidades com base na probabilidade de ocorrência e no tamanho de seu impacto nos negócios. Pela organização desses fatores e pelo cruzamento dessas informações, é gerado um gráfico em que a ocorrência é relacionada ao impacto de determinado risco ou oportunidade. Dessa forma, fica explícito quais ameaças exigem medidas imediatas e quais podem ser monitoradas com menor urgência. O mesmo princípio se aplica às oportunidades, garantindo uma tomada de decisão estratégica que protege os recursos e a continuidade da empresa.

<div align="center">
  <sub>Imagem 4 - Matriz de Riscos - ATVOS</sub>
  <img src="assets/Matriz_De_Risco.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

#### Ameaças (Riscos)

###### Problema com banco de dados

- Probabilidade: 30
- Impacto: Muito alto
- Justificativa: A aplicação depende do banco de dados para armazenamento de informações e centralização dos dados, bem como para a geração de dashboards e metadados para análise por parte da empresa.
- **Plano de ação**:
  - Prevenção: Modelagem dos dados de acordo com os modelos de uso e backups regulares.
  - Mitigação/Contingência: Plano de recuperação de desastres

##### Erro técnico de aplicação

- Probabilidade: 70
- Impacto: Alto
- Justificativa: Bugs e falhas graves que podem comprometer toda estrutura e funcionamento do projeto
- **Plano de ação**:
  - Prevenção: Implementar testes abrangentes e revisões de código.
  - Mitigação/Contingência: Manter controle de versão (Git) para rollback e processo ágil de hotfix.

##### Erro de design

- Probabilidade: 10
- Impacto: Muito baixo
- Justificativa: UI mal desenvolvido que pode prejudicar a interação do usuário com o produto.
- **Plano de ação**:
  - Prevenção: Basear design em princípios de UI, validar com usuários e seguir guia de estilos
  - Mitigação/Contingência: Usar variáveis de CSS de fácil alteração

##### Interface mal otimizada

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Poderia ocorrer uma má otimização da interface para o usuário, impactando a experiência de usuário
- **Plano de ação**:
  - Prevenção: Seguir guia de estilos e realizar revisões de design.
  - Mitigação/Contingência: Auditorias de UI periódicas para identificar e corrigir inconsistências.

##### Problemas de desempenho

- Probabilidade: 30
- Impacto: Baixo
- Justificativa: Problemas em relação ao desempenho da aplicação, no caso, a lentidão do sistema iria atrapalhar o trabalho do cliente.
- **Plano de ação**:
  - Prevenção: Realizar testes e projetar otimização do sistema
  - Mitigação/Contingência: Priorizar correções críticas

##### Atraso nos entregáveis do projeto

- Probabilidade: 50
- Impacto: Alto
- Justificativa: Atrasos podem comprometer o cronograma do módulo e prejudicar a entrega do produto final
- **Plano de ação**:
  - Prevenção: Planejar sprints com tarefas realistas e manter contato constante com o parceiro de projeto
  - Mitigação/Contingência: Realizar um planejamento conciso e manter backlog flexível para ajustes e feedbacks

#### Oportunidades

##### Aprender segurança e integração de dados

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Ao compreender como proteger e integrar dados a aplicações de sistemas futuros, o projeto é melhor arquitetado e aplicável a contextos reais.

##### Melhorar a experiência do usuário

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Criar um design coeso e limpo, de forma a ser intuitivo para o usuário e facilitar sua navegação

##### Solução completa e alinhada às expectativas do parceiro

- Probabilidade: 70
- Impacto: Muito alto
- Justificativa: Foco em entregar uma solução que atenda todas as dores do parceiro e alinhado às suas expectativas

##### Integração de Inteligência Artificial

- Probabilidade: 10
- Impacto: Alto
- Justificativa: Entregar uma solução integrada com Inteligência Artificial superaria as expectativas do parceiro e aumentaria a credibilidade do projeto.

## 2.2. Personas (sprint 1)

&emsp;As personas são representações fictícias e detalhadas , criados para identificar necessidades, dores e objetivos dos usuários. Sua aplicação neste projeto foi utilizada para orientar o desenvolvimento da plataforma, garantindo uma solução alinhada às rotinas operacionais e gerenciais da empresa.

<div align="center">
  <sub>Imagem 5 - Persona Coordenador de Fornecedores - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Fornecedores.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 6 - Persona Coordenador de Parceiros - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Parceiros.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 7 - Persona Gerente de Operações - ATVOS</sub>
  <img src="assets/Persona_Gerente.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;As personas apresentadas na imagem foram desenvolvidas para representar os principais perfis de usuários que utilizarão a plataforma dentro da operação da Atvos. Por elas, são compreendidas de forma objetiva as rotinas, dificuldades, necessidades e expectativas de cada área envolvida no processo, sendo direcionado o desenvolvimento de funcionalidades mais aderentes à realidade do negócio.

&emsp;Pelo Coordenador de Relacionamento com Parceiros, é representado o usuário responsável pela gestão de proprietários rurais e contratos de arrendamento de terras, sendo demandados organização cadastral, controle contratual e histórico de interações. Pelo Coordenador de Relacionamento com Fornecedores, é representado o profissional focado na compra de cana-de-açúcar, no acompanhamento de entregas, na qualidade e nos pagamentos, sendo necessário acesso rápido a dados operacionais e comparativos de desempenho. Já pelo Gerente de Operações, é simbolizado o perfil estratégico, para o qual são requeridos visão consolidada, indicadores confiáveis, aprovações ágeis e suporte à tomada de decisão.

&emsp;Dessa forma, pela utilização dessas três personas, é garantida uma visão completa dos diferentes níveis operacionais e gerenciais da empresa, sendo assegurado que a solução seja funcional, eficiente e alinhada às necessidades reais dos usuários.

## 2.3. User Stories (sprints 1 a 5)

### User Stories — T28 G01 | ATVOS

&emsp;A User Storie é constituída pela declaração de uma sentença curta e simples, por meio da qual uma funcionalidade da solução é apresentada sob a perspectiva do usuário. Dessa forma, decisões acerca do design do produto são inspiradas e orientadas a partir do que é descrito pelo usuário.

<div align="center">
  <sub>Tabela 1 - User Storie 1 </sub>

| Identificação        | US01                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| User Storie          | Como Coordenador de Parceiros, posso fazer login com minhas credenciais, para acessar o sistema de forma segura e personalizada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 1 | CR1: Tela de login com campos de e-mail e senha.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 2 | CR2: Credenciais corretas redirecionam para a tela inicial.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 3 | CR3: Credenciais incorretas exibem mensagem de erro sem indicar qual campo está errado.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critérios INVEST     | **Independente:** pode ser desenvolvida isoladamente, pois autenticação não consome dados nem depende de nenhuma outra história do sistema. **Negociável:** layout e regras de segurança podem ser ajustados, pois a identidade visual e as políticas de acesso podem mudar antes da entrega. **Valorosa:** garante que apenas usuários autorizados acessem o sistema, pois sem autenticação qualquer pessoa poderia visualizar ou alterar dados sensíveis dos parceiros. **Estimável:** autenticação com e-mail e senha é um padrão técnico amplamente conhecido, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de login, pois controle de perfis, permissões e recuperação de senha são funcionalidades tratadas em histórias separadas. **Testável:** autenticação com credenciais corretas, mensagem de erro sem especificar o campo e redirecionamento têm comportamento esperado claro e verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 2 - User Storie 2</sub>

| Identificação        | US02                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| User Storie          | Como Coordenador de Parceiros, posso cadastrar novos parceiros arrendatários em um formulário centralizado, para que todas as informações fiquem salvas em um só lugar, sem risco de perda ou duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 1 | CR1: Formulário com campos obrigatórios: nome completo, CPF/CNPJ, contato, localização da terra e área arrendada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 3 | CR3: Confirmar cadastro salvo com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 4 | CR4: Validar campos obrigatórios antes do envio, com mensagem de erro por campo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critérios INVEST     | **Independente:** não depende de outras histórias para ser desenvolvida ou entregue, pois o formulário de cadastro é uma funcionalidade isolada que não consome dados de nenhum outro fluxo. **Negociável:** os campos do formulário podem mudar conforme a ATVOS refinar o que é essencial, pois as informações exigidas de um parceiro arrendatário podem evoluir com o uso real do sistema. **Valorosa:** centraliza dados que hoje ficam espalhados em planilhas e e-mails, eliminando diretamente o risco de duplicidade e perda de informação. **Estimável:** formulário com validação de campos e bloqueio de duplicidade é um padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas o ato de cadastrar, pois edição, visualização e relatórios são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, podendo ser verificados objetivamente por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 3 - User Storie 3 </sub>

| Identificação        | US03                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| User Storie          | Como Coordenadora de Fornecedores, posso cadastrar novos fornecedores de cana-de-açúcar em um formulário centralizado, para que todas as informações fiquem em um só lugar, sem risco de perda ou duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Critério de aceite 1 | CR1: Campos obrigatórios: nome completo, CPF/CNPJ, contato, localização e volume de fornecimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 3 | CR3: Confirmar cadastro com mensagem de sucesso e registrar data e hora automaticamente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 4 | CR4: Validar campos antes do envio, com mensagem de erro por campo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critérios INVEST     | **Independente:** não depende de nenhuma outra história, pois o formulário de cadastro de fornecedores é uma funcionalidade isolada que não consome dados de outros fluxos. **Negociável:** os campos podem ser revisados com a ATVOS, pois as exigências contratuais dos fornecedores de cana podem evoluir conforme a operação. **Valorosa:** substitui o controle em arquivos dispersos por um cadastro único e sem duplicatas, resolvendo diretamente a dor de dados fragmentados no dia a dia da coordenadora. **Estimável:** formulário com validação e bloqueio de duplicidade é escopo previsível, pois segue o mesmo padrão técnico do cadastro de parceiros. **Pequena:** cobre apenas o cadastro, pois visualização do perfil e acompanhamento de metas são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, verificável objetivamente por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 4 - User Storie 4 </sub>

| Identificação        | US04                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| User Storie          | Como Coordenador de Parceiros, posso visualizar uma visão 360° de cada parceiro cadastrado, contendo dados cadastrais, histórico de encontros e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 1 | CR1: Exibir no perfil do parceiro: dados cadastrais, data de cadastro, área arrendada e contatos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 2 | CR2: Tela somente leitura, sem edição.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critérios INVEST     | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados já existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos no perfil podem ser revisados, pois o coordenador pode identificar informações mais relevantes conforme usa o sistema na rotina. **Valorosa:** elimina a necessidade de abrir várias planilhas para reunir informações de um parceiro, pois tudo fica acessível em uma única tela. **Estimável:** tela de leitura com busca é tecnicamente conhecida e não apresenta incertezas que comprometam a estimativa. **Pequena:** cobre apenas a visualização do perfil, pois edição de dados e registro de encontros são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 5 - User Storie 5 </sub>

| Identificação        | US05                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| User Storie          | Como Coordenadora de Fornecedores, posso visualizar uma visão completa de cada fornecedor, contendo dados cadastrais, histórico de interações e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 1 | CR1: Exibir no perfil: dados cadastrais, data de cadastro, volume de fornecimento, histórico de entregas e contatos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critério de aceite 2 | CR2: Tela somente leitura, sem edição.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critérios INVEST     | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos podem ser revisados, pois a equipe pode identificar informações mais úteis conforme usa o perfil do fornecedor na rotina. **Valorosa:** reúne em uma tela o que hoje exige abrir e-mail, arquivo e planilha ao mesmo tempo, eliminando o tempo perdido para tomar uma decisão simples. **Estimável:** tela de leitura com busca segue o mesmo padrão técnico da visão de parceiros, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas visualização, pois edição de dados e acompanhamento de metas são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 6 - User Storie 6 </sub>

| Identificação        | US06                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| User Storie          | Como Coordenador de Parceiros, posso registrar novos encontros e interações com parceiros, para manter o histórico atualizado e facilitar o acompanhamento do relacionamento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 1 | CR1: Registrar data, tipo do encontro e observações relevantes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 2 | CR2: Registrar o responsável pelo encontro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critério de aceite 3 | CR3: Vincular obrigatoriamente o encontro a um parceiro cadastrado.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 4 | CR4: O registro aparece automaticamente no histórico do parceiro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 5 | CR5: Filtrar encontros por período e por parceiro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critério de aceite 6 | CR6: Confirmar salvamento com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critérios INVEST     | **Independente:** depende apenas de que exista um parceiro cadastrado, pois a lógica de registro de encontros não interfere nem consome nenhum outro fluxo do sistema. **Negociável:** os campos do registro podem ser ajustados, pois a operação pode identificar informações mais relevantes sobre os encontros conforme o uso real. **Valorosa:** garante que nenhuma interação com parceiro se perca entre visitas, pois o histórico fica centralizado e acessível a qualquer momento. **Estimável:** formulário de registro com vínculo obrigatório e filtro é um escopo previsível, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas o registro do encontro, pois a visualização consolidada do histórico é tratada em outra história. **Testável:** salvamento, vínculo obrigatório com parceiro e exibição automática no histórico são comportamentos com resultado esperado claro, verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 7 - User Storie 7 </sub>

| Identificação        | US07                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| User Storie          | Como Coordenadora de Fornecedores, posso visualizar o status de metas de cada fornecedor, para acompanhar se os volumes e entregas acordados estão sendo cumpridos e tomar decisões baseadas em dados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 1 | CR1: Exibir por fornecedor: meta acordada, volume entregue e percentual de cumprimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 2 | CR2: Sinalizar visualmente fornecedores abaixo de 70% de cumprimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 3 | CR3: Painel somente leitura.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 4 | CR4: Filtrar fornecedores por status de meta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 5 | CR5: Acessar o perfil completo do fornecedor direto pelo painel.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critérios INVEST     | **Independente:** consome apenas dados já cadastrados, pois a lógica de exibição de metas não interfere nem depende de histórias ainda em desenvolvimento. **Negociável:** o percentual de alerta e os critérios de sinalização podem mudar, pois as metas operacionais da ATVOS podem ser revisadas a cada safra. **Valorosa:** a coordenadora identifica de imediato quem está abaixo da meta, pois o painel concentra a informação que hoje exige cruzar diversas planilhas manualmente. **Estimável:** cálculo de percentual e sinalização condicional são lógicas bem definidas, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas a visualização de metas, pois edição e cadastro de metas são funcionalidades tratadas em histórias separadas. **Testável:** regras de sinalização abaixo de 70%, filtros por status e cálculo de percentual têm resultado esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 8 - User Storie 8 </sub>

| Identificação        | US08                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| User Storie          | Como Gerente de Operações, posso acessar um dashboard executivo com os principais KPIs da operação em tempo real, para responder às demandas da diretoria sem precisar consolidar dados manualmente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critério de aceite 1 | CR1: Dashboard exibido como tela inicial após o login.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 2 | CR2: KPIs atualizados automaticamente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 3 | CR3: Filtros por região, gerente, período e tipo de parceiro ou fornecedor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 4 | CR4: Variações críticas destacadas visualmente com alerta de cor ou ícone.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 5 | CR5: Somente leitura, sem edição direta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critérios INVEST     | **Independente:** exibe dados já existentes no sistema, pois não depende das histórias de aprovação ou edição para ser desenvolvida e entregue. **Negociável:** os KPIs exibidos e os filtros disponíveis podem mudar, pois as prioridades estratégicas da ATVOS podem ser redefinidas antes da entrega. **Valorosa:** o gerente para de montar relatórios na mão antes de cada reunião com a diretoria, pois os indicadores ficam disponíveis em tempo real logo ao abrir o sistema. **Estimável:** tela de leitura com filtros e atualização automática é um escopo bem definido, sem incertezas técnicas que dificultem a estimativa. **Pequena:** cobre apenas o dashboard, pois aprovações de cadastros e geração de relatórios são funcionalidades tratadas em histórias separadas. **Testável:** filtros por região e período, atualização automática dos KPIs e ausência de edição têm comportamento esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 9 - User Storie 9 </sub>

| Identificação        | US09                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| User Storie          | Como Gerente de Operações, posso visualizar o histórico completo de alterações de cada registro, com quem alterou, o que mudou e quando, para ter rastreabilidade total e identificar responsáveis por inconsistências.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 1 | CR1: Log de auditoria gerado automaticamente a cada alteração.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 2 | CR2: Exibir: usuário, data, hora, campo alterado, valor anterior e novo valor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 3 | CR3: Filtrar por usuário, período e tipo de alteração.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 4 | CR4: Somente leitura; registros de auditoria não podem ser excluídos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Critério de aceite 5 | CR5: Restaurar versão anterior de um registro direto pelo histórico.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critérios INVEST     | **Independente:** funciona como módulo transversal ao sistema, pois registra alterações de qualquer parte sem depender de uma história específica para operar. **Negociável:** os campos rastreados e o período de retenção podem ser ajustados, pois a política de compliance da ATVOS pode definir regras diferentes conforme o tipo de dado. **Valorosa:** o gerente sabe exatamente quem mexeu em quê, pois o log elimina a necessidade de rastrear alterações por e-mail ou perguntar manualmente para a equipe. **Estimável:** log automático com filtros é padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas auditoria e rastreabilidade, pois edição de registros e fluxo de aprovação são funcionalidades tratadas em histórias separadas. **Testável:** geração automática do log a cada alteração, filtros por usuário e período, e bloqueio de exclusão têm comportamento esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 10 - User Storie 10 </sub>

| Identificação        | US10                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| User Storie          | Como Gerente de Operações, posso revisar e aprovar ou rejeitar cadastros e alterações contratuais submetidos pelos gerentes, para que nada entre em vigor sem minha validação.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 1 | CR1: Fila de itens pendentes com nome do solicitante, data e tipo de solicitação.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 2 | CR2: Comparativo entre versão anterior e nova antes da decisão.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 3 | CR3: Aprovar ou rejeitar com justificativa opcional.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 4 | CR4: Notificar o gerente responsável após a decisão.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 5 | CR5: Bloquear alteração de status sem aprovação do gerente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 6 | CR6: Confirmar decisão com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critérios INVEST     | **Independente:** consome solicitações já geradas por outras histórias, pois a lógica de aprovação é um fluxo à parte que não interfere no cadastro ou na edição direta. **Negociável:** os tipos de solicitação sujeitos a aprovação e as regras de notificação podem ser ajustados, pois o fluxo de validação pode mudar conforme a operação real da ATVOS. **Valorosa:** nenhuma alteração crítica entra no sistema sem passar pelo gerente, pois o bloqueio garante controle e compliance sobre todos os dados operacionais. **Estimável:** fluxo de fila com comparativo, decisão e notificação é bem delimitado, sem ambiguidades que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de aprovação, pois edição direta de registros e auditoria são funcionalidades tratadas em histórias separadas. **Testável:** bloqueio sem aprovação, notificação ao solicitante e exibição do comparativo de versões têm comportamento verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 11 - User Storie 11 </sub>

| Identificação        | US11                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| User Storie          | Como Gerente de Operações, posso gerar relatórios executivos com os dados da operação e exportá-los em PDF ou Excel, para entregar informações confiáveis à diretoria sem consolidação manual.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 1 | CR1: Templates pré-configurados por tipo: operacional, contratual e performance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 2 | CR2: Filtros de período, região e gerente antes de gerar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 3 | CR3: Exportar em PDF e Excel com um clique.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 4 | CR4: Dados sempre sincronizados com a base em tempo real.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 5 | CR5: Registrar automaticamente data de geração e usuário responsável.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critérios INVEST     | **Independente:** consome dados já existentes no sistema, pois não cria dependência com histórias em andamento para ser desenvolvida e entregue. **Negociável:** templates, filtros e formatos de exportação podem ser revisados, pois as exigências reais da diretoria sobre o conteúdo dos relatórios podem mudar antes da entrega. **Valorosa:** o gerente para de passar horas montando planilha antes de cada reunião executiva, pois o relatório é gerado com um clique a partir de dados sempre atualizados. **Estimável:** geração de relatório com filtros e exportação é escopo conhecido tecnicamente, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas geração e exportação de relatórios, pois dashboard e fluxo de aprovações são funcionalidades tratadas em histórias separadas. **Testável:** filtros aplicados corretamente, sincronização dos dados com a base, exportação em PDF e Excel e registro do usuário têm comportamento verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

&emsp;O minimundo fundamenta-se na operação da Atvos no setor de bioenergia, especificamente na gestão de parcerias e fornecimento de cana-de-açúcar, envolvendo aproximadamente 5.000 parceiros rurais e fornecedores de matéria-prima. As principais entidades são: usuários internos (três perfis operacionais), parceiros (proprietários rurais com dados únicos e responsável ativo), fornecedores (fornecedores de cana e insumos), interações (registros de comunicação) e aprovações (validações gerenciais). As regras de negócio garantem auditoria imutável em todas as alterações, responsável ativo obrigatório para cada entidade, aprovações gerenciais para operações críticas e histórico completo para rastreabilidade.

&emsp;Os requisitos funcionais foram definidos a partir do minimundo levantado no Workshop do Parceiro, do TAPI e dos atores mapeados nas personas (Coordenador de Parceiros, Coordenador de Fornecedores e Gerente de Operações). A lista foi ordenada por prioridade e por fluxo central de operação, de forma objetiva e verificável.

<div align="center">
<sub>Tabela 12 - Requisitos Funcionais do Projeto</sub>

| ID    | Descrição                                                                | Prioridade | Status    |
| ----- | ------------------------------------------------------------------------ | ---------- | --------- |
| RF001 | O sistema deve autenticar usuários por e-mail e senha.                   | Alta       | Planejado |
| RF002 | O sistema deve autorizar funcionalidades por perfil de acesso (RBAC).    | Alta       | Planejado |
| RF003 | O sistema deve permitir cadastro de novos usuários internos.             | Alta       | Planejado |
| RF004 | O sistema deve permitir aprovação/reprovação de usuários pendentes.      | Alta       | Planejado |
| RF005 | O sistema deve permitir cadastro de parceiros.                           | Alta       | Planejado |
| RF006 | O sistema deve permitir cadastro de fornecedores.                        | Alta       | Planejado |
| RF007 | O sistema deve permitir consulta/listagem com busca e filtros.           | Alta       | Planejado |
| RF008 | O sistema deve permitir edição de parceiros e fornecedores.              | Alta       | Planejado |
| RF009 | O sistema deve permitir exclusão de registros conforme perfil permitido. | Média      | Planejado |
| RF010 | O sistema deve registrar interações vinculadas ao parceiro/fornecedor.   | Alta       | Planejado |
| RF011 | O sistema deve exibir histórico/auditoria de alterações por registro.    | Alta       | Planejado |
| RF012 | O sistema deve apresentar dashboard executivo com KPIs operacionais.     | Média      | Planejado |
| RF013 | O sistema deve suportar fluxo de aprovação de alterações críticas.       | Média      | Planejado |
| RF014 | O sistema deve gerar relatórios filtráveis e exportáveis (PDF/Excel).    | Média      | Planejado |
| RF015 | O sistema deve notificar o solicitante após decisão de aprovação.        | Baixa      | Planejado |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;A lista de Requisitos Funcionais foi ordenada por prioridade e pelo fluxo central de operação mapeado no minimundo. Cada RF será rastreado até suas Regras de Negócio correspondentes e aos casos de uso para garantir cobertura de implementação e validação. Prioridades e critérios de aceite poderão ser refinados nas sprints subsequentes conforme feedback do parceiro e resultados das revisões técnicas.

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

&emsp;As regras de negócio foram descritas em formato implementável e testável, com correspondência explícita aos requisitos funcionais regulados, permitindo derivação direta de casos de teste automatizados a partir da Sprint 3.

<div align="center">
<sub>Tabela 13 - Regras de Negócios do Projeto</sub>

| ID   | Descrição                                                                          | RF associado        |
| ---- | ---------------------------------------------------------------------------------- | ------------------- |
| RN01 | Apenas usuários ativos e aprovados podem autenticar no sistema.                    | RF001, RF004        |
| RN02 | Senha informada no login deve corresponder ao hash persistido do usuário.          | RF001               |
| RN03 | Cada ação protegida deve validar perfil antes da execução (RBAC obrigatório).      | RF002               |
| RN04 | Novo usuário deve iniciar com status "pendente" até decisão de aprovação.          | RF003, RF004        |
| RN05 | Apenas perfil de gerente pode aprovar/reprovar usuário pendente.                   | RF004               |
| RN06 | Cadastro de parceiro/fornecedor deve conter CPF/CNPJ único no tipo de entidade.    | RF005, RF006        |
| RN07 | Todo parceiro/fornecedor deve possuir responsável ativo associado no cadastro.     | RF005, RF006, RF008 |
| RN08 | Exclusão de parceiro/fornecedor é permitida somente aos perfis autorizados.        | RF009               |
| RN09 | Toda interação deve ser vinculada a entidade válida e ao usuário autor.            | RF010               |
| RN10 | Toda alteração de cadastro deve gerar trilha de auditoria imutável.                | RF011               |
| RN11 | Alterações críticas só podem ser efetivadas após aprovação gerencial.              | RF013               |
| RN12 | Decisão de aprovação/reprovação deve registrar decisor, data/hora e justificativa. | RF004, RF013        |
| RN13 | Dashboard e relatórios devem considerar somente dados válidos e não excluídos.     | RF012, RF014        |
| RN14 | Notificação ao solicitante deve ser enviada após decisão no fluxo de aprovação.    | RF015               |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;Com essa estrutura, cada RN pode ser convertido em ao menos um teste automatizado de service ou endpoint, garantindo rastreabilidade entre especificação, implementação e validação.

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

&emsp;Foram definidos requisitos não funcionais alinhados ao minimundo e às prioridades do parceiro, agrupados segundo os oito eixos da ISO/IEC 25010. Cada eixo contém métricas verificáveis que servirão como critérios de aceite técnico e base para os testes de validação durante as sprints.

| Eixo                     | ID RNF      | Requisito                                                                                                        | Métrica / Critério verificável                                                                                                          | Evidência esperada                       |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| USAB — Usabilidade       | RNF-USAB-01 | Fluxo principal (login → busca → visualização de registro) deve ser executável sem apoio externo.                | Pelo menos 90% dos usuários de teste devem concluir 3 tarefas-chave em até 3 minutos; SUS global >= 75.                                 | Relatório de teste de usabilidade e SUS  |
| CONF — Confiabilidade    | RNF-CONF-01 | Operações críticas devem manter consistência após falha de aplicação.                                            | 0 perda de dados em teste de reinício inesperado; 100% das transações de cadastro/interação confirmadas com commit atômico.             | Testes de integração e logs de transação |
| DES — Desempenho         | RNF-DES-01  | Endpoints de leitura centrais devem responder com baixa latência.                                                | p95 < 300 ms para listagem com até 100 registros e p95 < 600 ms para dashboard com base de homologação.                                 | Relatório de benchmark local             |
| SUP — Suportabilidade    | RNF-SUP-01  | O código deve permitir evolução incremental por sprint com baixo acoplamento.                                    | Alteração de uma regra de negócio prioritária realizada em <= 4 horas, com cobertura de teste atualizada e sem regressão crítica.       | Histórico de PR e execução de testes     |
| SEG — Segurança          | RNF-SEG-01  | Acesso deve ser protegido por autenticação, autorização e armazenamento seguro de credenciais.                   | 100% das rotas protegidas retornando 401/403 sem credencial/perfil válido; 0 senha em texto plano no banco.                             | Testes automatizados de autorização      |
| CAP — Capacidade         | RNF-CAP-01  | O sistema deve manter estabilidade com crescimento da base de dados do minimundo do parceiro.                    | Operação estável com 5.000 parceiros/fornecedores e 50.000 interações, mantendo taxa de erro < 1% em consultas críticas.                | Teste de carga controlado                |
| REST — Restrições Design | RNF-REST-01 | A solução deve respeitar as restrições tecnológicas definidas para o projeto acadêmico e para o MVP do parceiro. | 100% aderência à stack definida (frontend web + API Node/Express + SQLite) e 0 dependência obrigatória de API externa no fluxo central. | Revisão técnica da arquitetura           |
| ORG — Organizacionais    | RNF-ORG-01  | A entrega deve atender critérios acadêmicos e de aceite interno do parceiro.                                     | 100% dos artefatos obrigatórios entregues por sprint (WAD, backlog, protótipo, MVP, testes e apresentação) com checklist do grupo.      | Checklist de entrega do sprint           |

<sub>Fonte: Elaboração própria (2026).</sub>

#### Justificativas de derivação dos RNFs por eixo ISO/IEC 25010:

&emsp;**RNF-USAB-01 (Usabilidade):** Foi derivado da necessidade identificada na Atvos de permitir que coordenadores operacionais (personas Ricardo e Juliana) realizem consultas e cadastros sem necessidade de treinamento extenso ou documentação externa. O fluxo principal login → busca → visualização deve ser tornado intuitivo pois esses usuários interagem com o sistema diariamente em ambientes operacionais de alta pressão. É conectado ao RF001 (autenticação), RF007 (consulta), e aos critérios de aceite de velocidade operacional (3 minutos para tarefas críticas). SUS ≥75 garante a adoção sustentável.

&emsp;**RNF-CONF-01 (Confiabilidade):** Foi derivado da criticidade de dados contratuais e de relacionamento para a Atvos. Qualquer perda de informação sobre parceiros ou interações é comprometida quando não há histórico comercial e compliance regulatório garantidos. É conectado ao RF010 (registro de interações), RF011 (auditoria), RN09 (vínculo obrigatório) e RN10 (trilha imutável). O requisito de 0 perda de dados e 100% atomicidade em transações de cadastro foi estabelecido para refletir a importância de integridade para o negócio.

&emsp;**RNF-DES-01 (Desempenho):** Foi derivado da necessidade da Atvos de consultar bases com centenas de fornecedores em tempo real durante reuniões operacionais e discussões estratégicas com o Gerente (persona Marcelo). Latência acima de 300ms para listagens (RF007) torna-se inaceitável na experiência de usuário em contexto executivo. É conectado ao RF012 (dashboard com KPIs) cuja responsividade é requerida para decisões em tempo real. O limite de 600ms para dashboard foi estabelecido para refletir SLA implícito de operação interna sem contrato formal.

&emsp;**RNF-SUP-01 (Suportabilidade):** Foi derivado da necessidade de manutenção ágil da solução ao longo de múltiplas sprints (1-5). Alterações frequentes em regras de negócio (RF013, aprovações críticas) devem ser implementadas em ≤4 horas sem que a cobertura de testes seja comprometida. É conectado ao RN11 (fluxo de aprovação) e ao contexto acadêmico de entrega incremental. Baixo acoplamento arquitetural foi assegurado para permitir evolução rápida conforme feedback do parceiro.

&emsp;**RNF-SEG-01 (Segurança):** Foi derivado da criticidade de acesso controlado em uma solução que manipula dados comerciais sensíveis da Atvos (acordos contratuais, volumes, estratégias de fornecimento). Cada rota protegida deve ser validada para autenticação e autorização (RF001, RF002, RN03) com retorno de 401/403 sem credencial válida. É conectado ao RN02 (senha com hash) e ao padrão de segurança onde nenhuma credencial é armazenada em texto plano.

&emsp;**RNF-CAP-01 (Capacidade):** Foi derivado do tamanho real do minimundo Atvos: aproximadamente 5.000 parceiros/fornecedores e operação com 50.000 interações acumuladas. O sistema deve ser escalável para suportar esse volume sem que haja degradação de performance ou aumento da taxa de erro. É conectado a RF007 (consultas em base ampla), RF012 (dashboards consolidados) e RN13 (filtros de dados válidos). Taxa de erro <1% em consultas críticas foi estabelecida para garantir confiabilidade operacional.

&emsp;**RNF-REST-01 (Restrições Design):** Foi derivado das restrições técnicas explícitas do projeto acadêmico (stack obrigatória) e da política de MVP do parceiro (sem dependências externas no fluxo central). É conectado a todas as funcionalidades RF001-RF015 pois qualquer dependência externa comprometeria a portabilidade. 100% aderência a frontend web + Node/Express + SQLite, sem APIs externas para autenticação, pagamento ou consulta de dados foi assegurada para viabilizar deploy local.

&emsp;**RNF-ORG-01 (Organizacionais):** Foi derivado de critérios de aceite acadêmico (avaliação por professor) e de critérios operacionais específicos do parceiro Atvos (aceitação pela gestão de operações). Todos os artefatos obrigatórios por sprint (WAD, backlog refinado, protótipo/wireframe, MVP funcionando, testes com cobertura, apresentação) devem ser entregues conforme checklist do grupo e aprovação interna da Atvos. A entrega de cada sprint é validada por dois critérios: conformidade com rubrica acadêmica e capacidade de demonstração funcional ao parceiro em reuniões de aceite. É conectado ao objetivo geral de garantir rastreabilidade acadêmica e satisfação operacional do parceiro conforme SLA implícito de entrega incremental.

&emsp;Os RNFs listados foram articulados para prover critérios mensuráveis de qualidade que orientarão o desenvolvimento, os planos de teste e os critérios de aceite do parceiro. As métricas e evidências propostas serão verificadas por meio de testes automatizados, benchmarks controlados e demonstrações de sprint, garantindo que os requisitos de qualidade sejam validados em ambiente de homologação antes do aceite final.

### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

&emsp;A matriz de rastreabilidade consolida a relação biunívoca entre cada Requisito Funcional (RF), suas Regras de Negócio (RN) associadas e os endpoints (rotas) da API que implementam tais funcionalidades. Esta matriz garante cobertura completa: nenhum RF fica sem implementação, nenhuma RN fica desvinculada de um RF e nenhuma rota fica sem especificação clara. A leitura é realizada por linha: cada RF é mapeado às RNs que o regulam (restrições de negócio) e ao(s) endpoint(s) que o implementa(m) com seu método HTTP correspondente.

<div align="center">
<sub>Tabela 14 - Matriz de Rastreabilidade</sub>

| RF    | RN associadas    | Endpoint                                            | Método     |
| ----- | ---------------- | --------------------------------------------------- | ---------- |
| RF001 | RN01, RN02       | `/auth/login`                                       | POST       |
| RF002 | RN03             | `/auth/validate`                                    | GET        |
| RF003 | RN04             | `/usuarios`                                         | POST       |
| RF004 | RN01, RN05, RN12 | `/usuarios/{id}/aprovacao`                          | PATCH      |
| RF005 | RN06, RN07       | `/parceiros`                                        | POST       |
| RF006 | RN06, RN07       | `/fornecedores`                                     | POST       |
| RF007 | RN03, RN13       | `/parceiros` ; `/fornecedores`                      | GET        |
| RF008 | RN07, RN10       | `/parceiros/{id}` ; `/fornecedores/{id}`            | PUT        |
| RF009 | RN08, RN10       | `/parceiros/{id}` ; `/fornecedores/{id}`            | DELETE     |
| RF010 | RN09             | `/interacoes`                                       | POST       |
| RF011 | RN10             | `/auditoria` ; `/interacoes/{entidadeId}/historico` | GET        |
| RF012 | RN13             | `/dashboard/kpis`                                   | GET        |
| RF013 | RN11, RN12       | `/aprovacoes` ; `/aprovacoes/{id}`                  | GET; PATCH |
| RF014 | RN13             | `/relatorios` ; `/relatorios/export`                | GET; POST  |
| RF015 | RN14             | `/notificacoes`                                     | POST       |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;Observações importantes sobre a matriz: (1) Cada RF possui ao menos uma RN associada, garantindo que todas as funcionalidades sejam reguladas por regras de negócio explícitas. (2) Cada endpoint implementa um ou mais RFs, permitindo reutilização de rotas em operações CRUD (Create, Read, Update, Delete). (3) Métodos HTTP foram padronizados conforme convenção RESTful (POST para criação, GET para leitura, PUT/PATCH para atualização, DELETE para exclusão). (4) Esta matriz será validada durante a Sprint 3 quando a implementação dos endpoints iniciar, e mantida atualizada conforme novos RFs ou endpoints forem adicionados nas sprints subsequentes.

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

_Posicione aqui o diagrama de arquitetura da solução, indicando as camadas principais (Controller, Service, Repository, Model) e suas responsabilidades. Atualize sempre que necessário._

### 3.2.2. Diagrama de Casos de Uso (sprint 1)

&emsp;Os casos documentam as interações entre usuários (atores) e o sistema, essencial para definir requisitos e na criação do sistema. No caso da Atvos eles nos permitem esquematizar a interação feitas pelos Coordenadores e Gerentes que iram utilizar nossa solução.

#### UC-01: Cadastrar usuário

| Campo                     | Descrição                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente                                                                                                                                 |
| **Ator secundário**       | Sistema                                                                                                                                 |
| **Requisitos associados** | RN02                                                                                                                                    |
| **Rastreabilidade**       | Atende: RF002 · Obedece: RN02 · Mede-se por: RFN SEG e RNF USAB                                                                         |
| **Pré-condição**          | O gerente deve estar autenticado no sistema                                                                                             |
| **Pós-condição**          | O status do novo usuário é alterado para ativo no banco de dados e a permissão para execução do UC-01 é concedida ao usuário cadastrado |

##### Fluxo Principal - Cadastrar Novo Usuário:

1. A seção de gerenciamento de usuários é acessada pelo gerente
2. A opção "Novo Usuário" é selecionada pelo gerente
3. O formulário com os campos obrigatórios é preenchido pelo gerente
4. O perfil de acesso do novo usuário é definido pelo gerente (Coordenador ou Gerente)
5. O cadastro é confirmado pelo gerente ao clicar em "Criar"
6. O novo usuário é registrado pelo sistema
7. A permissão para execução do UC-01 é concedida pelo sistema ao novo usuário

##### Fluxo Alternativo - E-mail Duplicado:

1-6. [Até validação] 7. Sistema detecta e-mail já existente 8. Sistema exibe aviso: "Este e-mail já está cadastrado" 9. Gerente pode editar o e-mail ou cancelar 10. Operação interrompida até correção

| Critério                                                                                        |
| ----------------------------------------------------------------------------------------------- |
| O cadastro de novos usuários deve ser realizado exclusivamente por gerentes                     |
| O status do usuário deve ser alterado para ativo no banco de dados após a aprovação do cadastro |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 8 - UC-01 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-01.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-02: Realizar login

| Campo                     | Descrição                                                                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                                                      |
| **Ator secundário**       | Sistema                                                                                                                                                    |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05                                                                                                                             |
| **Rastreabilidade**       | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES                                                                          |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo utilizado deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é iniciada, o acesso é autorizado e o redirecionamento de página é realizado                                                                      |

##### Fluxo Principal:

1. A tela de login é acessada pelo usuário
2. O e-mail e a senha são inseridos pelo usuário nos campos exibidos
3. A entrada no sistema é confirmada pelo usuário ao clicar em "Entrar"
4. As credenciais são validadas e o perfil de acesso é carregado
5. O redirecionamento para a página inicial é realizado conforme o perfil do usuário
6. A sessão autenticada é iniciada pelo usuário

##### Fluxo Alternativo - Usuário Não Aprovado:

1-7. [Até validação] 7. Sistema verifica status e encontra status "pendente" ou "reprovado" 8. Sistema exibe mensagem: "Sua conta não foi aprovada para acesso." 9. Sistema oferece opção de contatar administrador 10. Usuário não consegue autenticar

##### Fluxo alternativo — senha incorreta

1. As credenciais são inseridas e a entrada é confirmada pelo usuário
2. A senha incorreta é identificada pelo sistema
3. A mensagem de erro de autenticação é visualizada pelo usuário
4. O campo de senha é corrigido e preenchido novamente pelo usuário
5. A entrada é retentada pelo usuário

##### Fluxo alternativo — campos obrigatórios não preenchidos

1. A tentativa de entrada é realizada pelo usuário sem o preenchimento de todos os campos
2. A mensagem de campo obrigatório não preenchido é visualizada pelo usuário
3. Os campos ausentes são preenchidos pelo usuário
4. A entrada é retentada pelo usuário

| Critério                                                                                              |
| ----------------------------------------------------------------------------------------------------- |
| O login deve ser realizado com sucesso quando as credenciais forem válidas                            |
| O usuário deve estar previamente cadastrado no sistema                                                |
| Uma mensagem de erro deve ser retornada quando a tentativa de login for realizada com senha incorreta |
| A senha deve estar armazenada de forma criptografada no banco de dados                                |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 9 - UC-02 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-02.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-03: Cadastro de parceiros e fornecedores

<div align="center">
<sub>Tabela 15 - User Case: UC-03</sub>

| Campo                     | Descrição                                                                                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                                                                 |
| **Ator secundário**       | Sistema                                                                                                                                                               |
| **Requisitos associados** | RF008, RF009                                                                                                                                                          |
| **Rastreabilidade**       | Atende: RF003, RF008 · Obedece: RN04, RN08, RN09 · Mede-se por: RFN CONF e RNF DES                                                                                    |
| **Pré-condição**          | O usuário deve estar autenticado com perfil que permita a realização de alterações e um responsável ativo deve estar identificado para associação ao cadastro (RF009) |
| **Pós-condição**          | O novo registro é inserido na base de dados, o log de criação é registrado no histórico (RF008) e o registro é disponibilizado para busca imediata                    |

##### Fluxo Principal - Criar Novo Parceiro/Fornecedor:

1. A seção de cadastros é acessada pelo coordenador
2. A opção "Novo Parceiro" ou "Novo Fornecedor" é selecionada pelo coordenador
3. O formulário com os campos obrigatórios é preenchido pelo coordenador (nome, CPF/CNPJ, contato, localização)
4. Um responsável ativo é selecionado pelo coordenador na lista disponível (RN08)
5. O cadastro é salvo pelo coordenador ao clicar em "Salvar"
6. A mensagem de confirmação de cadastro bem-sucedido é visualizada pelo coordenador
7. O novo registro é localizado pelo coordenador nas listagens do sistema

##### Fluxo Alternativo - Excluir Registro:

1. Coordenador seleciona registro
2. Coordenador clica em "Excluir"
3. Sistema valida permissão do perfil (RN08 )
4. Sistema exibe confirmação: "Esta ação não pode ser desfeita"
5. Coordenador confirma
6. Sistema marca registro como deletado (soft delete) em vez de remover fisicamente
7. Sistema gera trilha de auditoria (RN10)
8. Sistema oculta registro de listagens (RN13)
9. Sistema exibe mensagem de sucesso

<div align="center">
<sub>Tabela 16 - Critério de aceite UC-03</sub>

| Critério                                                                                         |
| ------------------------------------------------------------------------------------------------ |
| O cadastro deve ser realizado por usuário autenticado com perfil que possua permissão de escrita |
| Um responsável ativo deve ser identificado e associado ao cadastro (RN09)                        |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 10 - UC-03 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-03.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-04: Registrar alterações e realizar busca

<div align="center">
<sub>Tabela 17 - User Case: UC-04</sub>

| Campo                     | Descrição                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ator principal**        | Gerente / Coordenador                                                                                                                            |
| **Ator secundário**       | Sistema                                                                                                                                          |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05                                                                                                                   |
| **Rastreabilidade**       | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES                                                                |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado                                                                 |

##### Fluxo Principal - Buscar, listar e alterar:

1. A seção de parceiros ou fornecedores é acessada pelo usuário
2. O termo de busca é inserido pelo usuário (por nome ou CPF/CNPJ)
3. A busca é confirmada pelo usuário ao clicar em "Buscar" ou pressionar Enter
4. Os resultados filtrados são visualizados pelo usuário em tabela com nome, CPF/CNPJ, responsável, status e data de cadastro
5. O número total de resultados encontrados é verificado pelo usuário
6. A opção de alteração de informações é selecionada pelo usuário
7. As alterações desejadas são realizadas pelo usuário
8. As informações alteradas são vinculadas ao ID do parceiro pelo usuário
9. A linha temporal das alterações é visualizada pelo usuário

##### Fluxo Alternativo - Aplicar Filtros Avançados:

1. Usuário clica em "Filtros Avançados"
2. Sistema exibe painel com opções: data cadastro, responsável, status, região
3. Usuário seleciona filtros desejados
4. Usuário clica em "Aplicar"
5. Sistema aplica todos os filtros combinados (AND logic)
6. Sistema executa query otimizada (RNF-DES-01 — p95 <300ms para ≤100 registros)
7. Sistema exibe resultados filtrados

<div align="center">
<sub>Tabela 23 - Critério de aceite 4</sub>

| Critério                                                                                             |
| ---------------------------------------------------------------------------------------------------- |
| O acesso deve ser realizado por usuário autenticado como Coordenador ou Gerente (RF006)              |
| O parceiro deve estar previamente cadastrado e selecionado antes que as alterações sejam registradas |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 11 - UC-04 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-04.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-05: Aprovar alterações críticas

| Campo                     | Descrição                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                              |
| **Ator secundário**       | Sistema                                                                                                                            |
| **Requisitos associados** | RF008                                                                                                                              |
| **Rastreabilidade**       | Atende: RF009 · Obedece: RN07 · Mede-se por: RFN CAP e RNF DES                                                                     |
| **Pré-condição**          | As informações do parceiro ou fornecedor devem estar cadastradas no banco de dados e o usuário deve estar autenticado como gerente |
| **Pós-condição**          | A interação é vinculada ao ID do parceiro e ao ID do usuário responsável e a linha temporal das alterações é exibida               |

##### Fluxo Principal - Aprovar Solicitação:

1. A seção de aprovações pendentes de edições de dados é acessada pelo gerente
2. A solicitação desejada é selecionada pelo gerente na lista de pendências
3. Os detalhes da solicitação são revisados pelo gerente (tipo de mudança, dados anterior e novo, solicitante e data)
4. A aprovação é confirmada pelo gerente ao clicar em "Aprovar"
5. A justificativa é inserida pelo gerente, caso julgada necessária
6. A confirmação final é realizada pelo gerente
7. A notificação de aprovação é recebida pelo solicitante
8. A mudança aprovada é visualizada pelo gerente com status atualizado

##### Fluxo alternativo — rejeitar solicitação

1. A solicitação pendente é acessada e revisada pelo gerente
2. A opção de rejeição é selecionada pelo gerente
3. A justificativa da rejeição é inserida pelo gerente
4. A rejeição é confirmada pelo gerente
5. A notificação de rejeição é recebida pelo solicitante
6. O status da solicitação é visualizado pelo gerente como rejeitado

##### Critérios de aceite

<div align="center">
<sub>Tabela 25 - Critério de aceite 5</sub>

| Critério                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- |
| A exibição do histórico deve ser permitida somente quando a autenticação do usuário estiver confirmada pelo sistema                |
| Todas as alterações vinculadas ao parceiro ou fornecedor selecionado devem ser recuperadas e exibidas pelo sistema                 |
| As entradas da linha temporal devem ser ordenadas cronologicamente pelo sistema                                                    |
| Uma mensagem informativa deve ser exibida pelo sistema quando nenhum histórico for encontrado para o parceiro buscado pelo usuário |

<div align="center">
  <sub>Imagem 12 - UC-05 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-05.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-06: Registrar Interações

| Campo                     | Descrição                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ator principal**        | Gerente / Coordenador                                                                                                                            |
| **Ator secundário**       | Sistema                                                                                                                                          |
| **Requisitos associados** | RF007, RF009                                                                                                                                     |
| **Rastreabilidade**       | Atende: RF004, RF007, RF010 · Obedece: RN03, RN07 · Mede-se por: RFN SEG e RNF DES                                                               |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado                                                                 |

##### Fluxo Principal - Registrar Encontro/Interação:

1. O registro do parceiro ou fornecedor desejado é acessado pelo coordenador
2. A opção "Registrar Interação" é selecionada pelo coordenador
3. O formulário de interação é preenchido pelo coordenador (data, tipo e descrição)
4. A interação é salva pelo coordenador ao clicar em "Salvar Interação"
5. A mensagem de confirmação de registro bem-sucedido é visualizada pelo coordenador
6. A interação registrada é visualizada pelo coordenador no histórico da entidade

##### Fluxo Alternativo - Entidade Inativa:

1-6. [Até validação] 6. Sistema detecta que parceiro/fornecedor está com status "inativo" ou "deletado" 7. Sistema exibe aviso: "Esta entidade está inativa. Interações não podem ser registradas." 8. Sistema oferece opção de reativar a entidade (se perfil permissão for Gerente) 9. Operação bloqueada até reativação

##### Fluxo Alternativo - Campos Incompletos:

1-5. [Até validação] 5. Coordenador tenta salvar sem preencher campos obrigatórios 6. Sistema valida e exibe erros por campo: "Data é obrigatória", "Tipo de interação é obrigatório", etc. 7. Operação bloqueada até correção 8. Usuário completa campos e retenta

##### Critérios de aceite

<div align="center">
<sub>Tabela 27 - Critério de aceite 6</sub>

| Critério                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------- |
| A renderização dos gráficos deve ser realizada somente quando a autenticação do usuário estiver confirmada pelo sistema          |
| Os dados exibidos devem ser filtrados de acordo com o período selecionado pelo usuário                                           |
| A atualização dos gráficos deve ser realizada pelo sistema quando um filtro por parceiro ou fornecedor for aplicado pelo usuário |
| O carregamento dos gráficos deve ser concluído em tempo compatível com o estabelecido pelo RNF DES                               |

<div align="center">
  <sub>Imagem 13 - UC-06 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-06.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### UC-07: Consultar histórico

<div align="center">
<sub>Tabela 28 - User Case</sub>

| Campo                     | Descrição                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                              |
| **Ator secundário**       | Sistema                                                                                                                            |
| **Requisitos associados** | RF008                                                                                                                              |
| **Rastreabilidade**       | Atende: RF009 · Obedece: RN07 · Mede-se por: RFN CAP e RNF DES                                                                     |
| **Pré-condição**          | As informações do parceiro ou fornecedor devem estar cadastradas no banco de dados e o usuário deve estar autenticado como gerente |
| **Pós-condição**          | A interação é vinculada ao ID do parceiro e ao ID do usuário responsável e a linha temporal das alterações é exibida               |

##### Fluxo principal

1. A página de históricos é acessada pelo usuário
2. O parceiro ou fornecedor desejado é buscado pelo usuário
3. O registro correspondente é selecionado pelo usuário nos resultados exibidos
4. A linha temporal de alterações das informações é visualizada pelo usuário
5. Os detalhes de cada entrada da linha temporal são acessados pelo usuário

##### Fluxo alternativo — nenhum histórico encontrado

1. O parceiro ou fornecedor desejado é buscado pelo usuário
2. A ausência de registros históricos vinculados à entidade buscada é identificada pelo sistema
3. A mensagem informativa de nenhum histórico encontrado é visualizada pelo usuário
4. Uma nova busca é realizada pelo usuário com critérios ajustados

##### Fluxo alternativo — parceiro não localizado

1. O termo de busca é inserido pelo usuário
2. A ausência de registros correspondentes ao termo informado é identificada pelo sistema
3. A mensagem de nenhum resultado encontrado é visualizada pelo usuário
4. O termo de busca é corrigido e a busca é retentada pelo usuário

##### Critérios de aceite

<div align="center">
<sub>Tabela 29 - Critério de aceite 7</sub>

| Critério                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- |
| A exibição do histórico deve ser permitida somente quando a autenticação do usuário estiver confirmada pelo sistema                |
| Todas as alterações vinculadas ao parceiro ou fornecedor selecionado devem ser recuperadas e exibidas pelo sistema                 |
| Cada interação exibida deve estar associada ao ID do parceiro e ao ID do usuário responsável pelo registro                         |
| As entradas da linha temporal devem ser ordenadas cronologicamente pelo sistema                                                    |
| Uma mensagem informativa deve ser exibida pelo sistema quando nenhum histórico for encontrado para o parceiro buscado pelo usuário |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 14 - UC-07 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-07.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

### 3.2.3. Diagrama de Classes do Domínio (sprint 2)

&emsp;O diagrama de classes do domínio representa a estrutura conceitual da aplicação desenvolvida para apoiar a gestão de parceiros, fornecedores, contratos e alterações cadastrais no contexto operacional da ATVOS. A modelagem foi construída com o objetivo de centralizar e estruturar as informações relacionadas aos agentes externos da empresa, seus vínculos comerciais, contratos associados, responsáveis internos e registros de auditoria.

&emsp;Além disso, o modelo busca solucionar problemas identificados no cenário atual da organização, como dispersão de dados em planilhas, inconsistências cadastrais, duplicidade de registros e ausência de rastreabilidade das alterações realizadas ao longo do tempo. Dessa forma, o diagrama define as principais entidades do sistema, seus atributos, responsabilidades e relacionamentos, servindo como base para implementação das regras de negócio da aplicação.

&emsp;A estrutura foi elaborada considerando requisitos de governança informacional, controle operacional, auditoria de modificações, gerenciamento contratual e acompanhamento dos relacionamentos comerciais existentes entre usuários internos, parceiros e fornecedores.

<div align="center">
  <sub>Imagem 14 - Diagrama de Classes do Domínio - ATVOS</sub><br>
  <img src="../documentos/assets/diagramaClasses.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### Explicação textual detalhada do diagrama

&emsp;A estrutura do modelo foi organizada a partir da classe abstrata `EntidadeBase`, responsável por concentrar atributos comuns compartilhados entre as entidades do domínio. Essa classe define os campos `id`, `createdAt` e `updatedAt`, garantindo padronização estrutural e suporte ao mecanismo de auditoria temporal do sistema. O campo `createdAt` registra o momento de criação do dado, enquanto `updatedAt` armazena a data da última modificação realizada no registro.

&emsp;As classes `User`, `Parceiro`, `Fornecedor`, `FornecedorParceiro`, `Contrato` e `Alteracao` herdam esses atributos por meio de generalização UML, reduzindo redundância estrutural e mantendo consistência entre as entidades persistidas no sistema.

&emsp;A classe `User` representa o usuário interno responsável por acessar e operar a aplicação. Ela armazena informações relacionadas à autenticação e controle de acesso, como nome, e-mail, senha e permissões de uso. Além disso, a entidade possui responsabilidade administrativa dentro do domínio, coordenando parceiros e fornecedores, aprovando alterações e registrando ações realizadas na plataforma.

&emsp;No modelo, `User` atua como entidade coordenadora das relações operacionais. Por isso, relaciona-se diretamente com `Parceiro`, `Fornecedor`, `FornecedorParceiro` e `Alteracao`. A agregação compartilhada utilizada nessas associações indica que os usuários administram essas entidades sem controlar seu ciclo de vida. Assim, parceiros e fornecedores continuam existindo independentemente da permanência de um usuário específico no sistema.

&emsp;A classe `Parceiro` representa entidades ligadas ao contexto territorial e contratual da ATVOS. Ela concentra dados cadastrais e operacionais relacionados ao parceiro, incluindo informações pessoais, contatos, área contratada, área potencial, relevância territorial, modalidade contratual, unidade vinculada, fazenda associada e observações de negócio.

&emsp;Essa entidade foi modelada de forma independente porque parceiros possuem identidade própria dentro do domínio e podem participar de múltiplos processos operacionais da empresa. Além disso, cada parceiro permanece vinculado a um responsável interno encarregado do relacionamento comercial.

&emsp;A classe `Fornecedor` representa fornecedores vinculados às operações da companhia. A entidade armazena informações empresariais e operacionais como nome da empresa, sigla, CPF, CNPJ, telefone, e-mail, cidade, estado, instância, modalidade de contrato, BP, código do fornecedor, embaixador da unidade e dados de relacionamento comercial.

&emsp;O modelo considera que fornecedores possuem existência própria no domínio, podendo estabelecer contratos específicos e manter relacionamento operacional independente dentro da estrutura organizacional da ATVOS.

&emsp;A classe `FornecedorParceiro` foi criada para representar cenários híbridos em que uma mesma entidade atua simultaneamente como fornecedor e parceiro comercial. Essa modelagem evita duplicidade de informações e permite centralizar atributos compartilhados entre os dois papéis exercidos pela entidade no contexto de negócio.

&emsp;A adoção dessa classe específica tornou o modelo mais aderente à realidade operacional observada na empresa, já que determinadas entidades podem desempenhar múltiplas funções comerciais simultaneamente.

&emsp;A classe `Contrato` representa os contratos vinculados às entidades comerciais do sistema. Ela armazena informações como identificador, tipo contratual, modalidade, datas de vigência e status do contrato. Os contratos foram modelados com forte dependência lógica em relação às entidades comerciais associadas, uma vez que formalizam os vínculos operacionais mantidos pela empresa.

&emsp;A composição utilizada entre `Contrato` e as entidades comerciais indica exatamente essa dependência estrutural. Dessa forma, o contrato existe apenas enquanto houver uma entidade comercial associada a ele dentro do domínio da aplicação.

&emsp;A classe `Alteracao` representa o mecanismo de auditoria do sistema. Sua função é registrar todas as modificações relevantes realizadas nas entidades do domínio, armazenando informações como campo alterado, valor anterior, valor novo, data da alteração e usuário responsável pela ação executada.

&emsp;Essa modelagem garante rastreabilidade das operações realizadas pelos usuários internos, aumentando a confiabilidade dos dados e permitindo acompanhamento histórico completo das alterações realizadas no sistema.

&emsp;Cada alteração é registrada por um único usuário, embora um usuário possa gerar diversas alterações ao longo do tempo. Além disso, os registros de auditoria podem estar associados a diferentes entidades do domínio, principalmente parceiros, fornecedores e contratos.

---

<sub>Tabela 30 - Tabela de classes do domínio</sub>

| Classe | Tipo | Papel no domínio |
|---|---|---|
| `EntidadeBase` | Classe abstrata | Centraliza atributos comuns de persistência e auditoria temporal. |
| `User` | Classe principal | Representa usuários internos responsáveis pela operação e governança do sistema. |
| `Parceiro` | Classe principal | Representa parceiros relacionados ao contexto territorial e contratual. |
| `Fornecedor` | Classe principal | Representa fornecedores vinculados às operações comerciais da empresa. |
| `FornecedorParceiro` | Classe híbrida | Representa entidades que atuam simultaneamente como fornecedor e parceiro. |
| `Contrato` | Classe principal | Representa contratos associados às entidades comerciais do sistema. |
| `Alteracao` | Classe de auditoria | Registra alterações realizadas no sistema para garantir rastreabilidade. |

<sub>Fonte: Elaboração própria (2026).</sub>

---

<sub>Tabela 31 - Tabela de relacionamentos principais</sub>

| Relacionamento | Tipo UML | Multiplicidade | Interpretação |
|---|---|---|---|
| `User` — `Parceiro` | Agregação compartilhada | `1` para `1..*` | Um usuário pode coordenar múltiplos parceiros. Cada parceiro possui um responsável principal. |
| `User` — `Fornecedor` | Agregação compartilhada | `1` para `1..*` | Um usuário pode coordenar múltiplos fornecedores simultaneamente. |
| `User` — `FornecedorParceiro` | Agregação compartilhada | `1` para `1..*` | Um usuário pode coordenar múltiplas entidades híbridas. |
| `User` — `Alteracao` | Associação | `1` para `1..*` | Um usuário pode registrar várias alterações no sistema. |
| `Parceiro` — `Contrato` | Composição | `1` para `1..*` | Um parceiro pode possuir múltiplos contratos associados ao longo do tempo. |
| `Fornecedor` — `Contrato` | Composição | `1` para `1..*` | Um fornecedor pode possuir múltiplos contratos vinculados. |
| `FornecedorParceiro` — `Contrato` | Composição | `1` para `1..*` | Uma entidade híbrida pode possuir múltiplos contratos associados. |
| `EntidadeBase` — demais classes | Generalização | Herança | As entidades especializadas herdam atributos comuns de persistência e auditoria. |

<sub>Fonte: Elaboração própria (2026).</sub>

---

#### Explicação dos tipos de relacionamento UML utilizados

&emsp;O diagrama utiliza diferentes tipos de relacionamentos UML para representar corretamente as dependências existentes entre as entidades do domínio da aplicação.

&emsp;A generalização foi utilizada para representar herança estrutural entre `EntidadeBase` e as demais entidades do sistema. Esse relacionamento permite reutilização de atributos comuns e reduz redundância de modelagem, garantindo padronização entre os registros persistidos.

&emsp;A agregação compartilhada, representada pelo losango vazio posicionado ao lado da classe `User`, foi utilizada para indicar relações administrativas entre usuários internos e entidades comerciais. Nesse cenário, usuários coordenam parceiros e fornecedores sem controlar diretamente sua existência no sistema.

&emsp;A composição, representada pelo losango preenchido, foi utilizada nas relações entre entidades comerciais e `Contrato`. Esse relacionamento indica forte dependência lógica e estrutural, já que contratos fazem parte direta do contexto operacional dessas entidades.

&emsp;A associação simples foi aplicada na relação entre `User` e `Alteracao`, representando que usuários realizam alterações registradas pelo sistema de auditoria.

&emsp;As multiplicidades definem quantas instâncias de uma entidade podem se relacionar com instâncias de outra. Na relação entre `User` e `Parceiro`, por exemplo, um usuário pode coordenar múltiplos parceiros simultaneamente, enquanto cada parceiro permanece associado a apenas um responsável principal dentro do fluxo operacional da aplicação.

---

#### Decisão sobre herança

&emsp;A utilização de herança foi analisada durante a construção do modelo com o objetivo de reduzir redundâncias estruturais e padronizar atributos compartilhados entre as entidades persistidas.

&emsp;Como resultado, optou-se pela criação da classe abstrata `EntidadeBase`, responsável por centralizar atributos genéricos de persistência e auditoria temporal, como identificador único e datas de criação e atualização dos registros.

&emsp;Por outro lado, a herança entre `Fornecedor` e `Parceiro` foi propositalmente descartada. Embora inicialmente tenha sido considerada a criação de uma superclasse genérica de relacionamento comercial, essa abordagem não representava adequadamente a realidade operacional observada no domínio da ATVOS.

&emsp;O principal fator para essa decisão foi a existência de cenários híbridos, nos quais uma mesma entidade pode atuar simultaneamente como fornecedora e parceira comercial. Para representar corretamente essa situação, optou-se pela criação explícita da classe `FornecedorParceiro`.

&emsp;Essa abordagem tornou o modelo mais aderente ao domínio de negócio, evitando especializações artificiais e permitindo maior flexibilidade para representar diferentes cenários operacionais existentes na empresa.

&emsp;Dessa forma, o modelo final prioriza composição, agregação e associações especializadas em vez de hierarquias rígidas de herança entre entidades comerciais, mantendo a estrutura mais próxima da realidade operacional da aplicação.

#### 3.2.3.1. Diagrama de Classes Arquitetural

O diagrama de classes arquitetural contempla todas as camadas presentes na arquitetura MVC, explicitando como os fluxos são executados no sistema. No nosso projeto, o fluxo consiste de quatro camadas, sendo elas: controller, service, repository e model. Cada uma delas possui uma classe ou um objeto correspondente por fluxo, tratadas pelo framework Express.js que está sendo utilizado no projeto.

Toda a organização de dados entre as camadas visa curar a dor presente na empresa, garantindo uma melhor dinâmica ao consultar os dados e uma eliminação da dispersão deles.

<div align="center">
  <sub>Imagem 15 - Diagrama de Classes Arquitetural</sub>
  <img src="assets/diagramaClassesArquitetural.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

**Camada Controller**

A camada controller possui a responsabilidade de receber as primeiras requisições HTTP por parte do usuário, atuando como um intermediário entre a interface de usuário e a lógica de negócios (Model), chamando
No nosso projeto, existem seis controllers. De modo geral, cada controller possui um único atributo, que é o seu Service correspondente, assim se diferindo apenas nos métodos.

`AprovacaoController` é o responsável pelo processamento de decisões sobre alterações nas informações já presentes, podendo ser aprovadas ou rejeitadas. Possui o método `processar(req, res)`, que levam como argumentos a requisição do usuário (req) e a resposta à esta requisição (res), ambos são objetos de classes do framework Express.js.  

`FornecedorController` possui o papel de listar os fornecedores a partir da requisição do usuário, por meio do método `listar(req, res)`, que leva a requisição em si e a resposta à esta requisição.

`DashboardController` expõe as KPIs do dashboard por meio do seu método `kpis(req, res)`, que leva uma requisição e uma resposta como argumentos. Este Controller também possui o método privado `extrairUsuário(req)`, que retorna o usuário correspondente ao especificado em uma requisição específica. Este método é utilizado por `kpis()` para que as informações do usuário sejam armazenadas em base da requisição obtida.

`AtualizaproducaoController` controla diversas ações relacionadas à atualização de informações sobre a produção de fornecedores. Possui o método `listar(req, res)`, que é o responsável por chamar o Service de listar as informações. Também possui o método `exibirForm(req, res)`, que envia uma resposta ao usuário no caso de sucesso de envio de informações pelo formulário. O método `criar(req, res)` chama o Service de cadastrar um fornecedor e o método `atualizar(req, res)` chama o service de atualizar as informações e produção. Todos os métodos possuem tratamento de erros com blocos `try {...} catch {...}`, retornando uma resposta com o código HTTP adequado e a causa do erro.

`LoginController` é o responsável pela autenticação do usuário, apenas chama o Service de login para prosseguir com a operação de autenticação, além de retornar o resultado da operação com o código HTTP adequado ao cliente.

`ContratoController` realiza diversas operações relacionadas ao gerenciamento de contratos. São elas: gerenciar, buscar, cadastrar, atualizar e excluir contratos. Cada uma destas operações possui seu próprio método, cada um levando `(req, res, next)` como argumentos. Cada um destes métodos possui o cargo de chamar seu respectivo service para continuar com o fluxo.

`AuditoriaController` realiza a listagem de registros de auditoria por meio do seu Repository. Retorna o código 200 OK caso seja possível acessar a listagem e retorna erro caso contário.

`InteracaoController` opera as interações relacionadas ao gerenciamento de entidades, podendo criar e acessar o histórico de uma entidade. Ambas estas ações são representadas por seus respectivos métodos, que são titulados a partir da ação. O método `criar(req, res, next)` chama o service de Interação, ordenando-o para criar o usuário a partir dos dados da requisição, utilizando o ID especificado da mesma fonte.

`NotificacaoController` possui a função de chamar o Service para criar uma notificação por meio do método `criar(req, res, next)`, que envia os dados do corpo da requisição para que a notificação possa ser criada, retornando o código 201 no caso de sucesso e um erro em caso de falha.

`RelatorioController` é utilizado para vizualizar o relatório, podendo exportá-lo e fazer um resumo dele. Estas ações são representadas pelos métodos `exportar(_req, res, next)` e `resumo(req, res, next)` respectivamente, ambos retornando o que foi pretendido com um código 200 OK em caso de sucesso.

`UserController` é o responsável por enviar as primeiras requisições das operações de cadastro de usuário e aprovação do status de um usuário. Para realizar estas ações, existem dois métodos dispostos para isso, ambos correspondentes às ações. O método `cadastrar(req, res, next)` chama a função `cadastrar(nome, email, senha_plana, perfil)` do `UserService` para iniciar o processo, passando as informações fornecidas pela requisição do usuário e retornando o código `201 Created` e uma mensagem no console informando se foi tudo bem no caso de êxito, sendo no caso de uma falha o código `400 Bad Request` e uma mensagem indicando o erro exato no console. Para realizar a decisão sobre o status de um usuário, o método adequado é o `aprovarOuReprovar(req, res, next)`. Este método envia o novo status ao usuário do ID especificado ao Service, além de também especificar o id do aprovador. Retorna o código `200 OK` em caso de sucesso e um erro `400 Bad Request` em caso de falha, além de indicar o resultado no console.

`ParceiroController` é gerado pelo método `controllerFor(tipo)` no controller de entidade, assim contendo todos os métodos padronizados pela função. Sendo eles: `cadastrar(req, res, next)`, `listar(req, res, next)`, `atualizar(req, res, next)` e `excluir(req, res, next)`.

**Camada Service**

A camada Service é a responsável por lidar com as regras de negócio especificadas no sistema, realiza validações mais precisas e orquestra de fato o sistema, garantindo que opere precisamente como foi proposto. 

Existem seis services no projeto, sendo cada um vinculado a um controller específico, realizando assim as ações pretendidas. Todos os services possuem como atributo um repository específico, com exceção de `ContratoService`, que assim como seu repository é um objeto, não sendo possível haver atributos pois não pode ser instanciado.

`AprovacaoService` possui a responsabilidade de processar aprovações sobre mudanças de informações cadastrais de fornecedores da plataforma, mas antes disso possui o papel de validar as permissões do usuário, agindo como um guarda para garantir a segurança do sistema. Seu único método, `processar(id, input)`, verifica se o usuário possui autorização para assim prosseguir com a operação. Validando o id da solicitação, buscando-a, verificando sua pendência e processando sua decisão em uma transação. Assim realizando o processo de aprovar/rejeitar uma solicitação. 

`FornecedorService` gerencia a listagem de fornecedores, possuindo as regras de negócio para isso. Possui um único método, `listarFornecedores()`, que chama o repository específico à ação e retorna a resposta. 

`DashboardService` tem o papel de validar as regras de negócio para a geração de KPIs, além de fazer uma verificação inicial do usuário para garantir a segurança do processo, ação realizada pelo método `validarPermissao(usuario)`, que leva como parâmetro um modelo de usuário definido especificamente para o dashboard (`UsuarioDashboard`). A vizualização de fato do KPI é realizada por meio do método `visualizarKpis(usuario)`: realiza uma validação prévia do usuário chamando o método adequado para assim prosseguir com o cálculo dos KPIs, registrando o acesso ao dashboard também. O cálculo dos KPIs é feito pelo método `calcularKPis(kpisRawData)`, que pega os dados crus e obtém valores totais de fornecedores, categorias e dos contratos, além de obter o total do ticket médio. 

`AtualizaproducaoService` contém todas as regras de negócio relacionadas à atualização dos dados de produção, assim possuindo quatro métodos que realizam ações para proceder com a atualização. O método `listar()` possui o papel de obter todos os registros de produção e retorná-los ao usuário. Já o método `cadastrar(data)` leva como parâmetro os dados a serem atualizados, realiza uma validação para verificar se eles são compatíveis e atendem as regras de negócio para assim enviá-los ao repository para que possam ser injetados no banco de dados. A atualização ocorre no método `atualizar(usuario, id, dados)`, que leva como argumento o usuário que está realizando a ação, o ID dele e os dados que serão alterados. O método realiza uma verificação do usuário, verificando se possui permissão ou se está autenticado, alem de realizar uma verificação dos dados, para possuir garantia de que são compatíveis com o banco e as regras de negócio.

`LoginService` é o responsável pela autenticação. Ela ocorre de fato no método `authenticate(email, senha)`, que leva o email do usuário e sua senha. Após verificações diversas de ambos, ocorre a comparação do hash da senha, que se estiver de acordo provoca um retorno de um token JWT gerado.

`ContratoService` se difere dos outros serviços pois não é uma classe, e sim um objeto. Ele possui a responsabilidade de armazenar as regras de negócio relacionadas ao gerenciamento de contratos. O primeiro método que possui é `buscarPorFornecedor(fornecedorId), que realiza uma busca de um fornecedor especificado pelo seu ID por meio de uma chamada ao Repository específico. Para realizar o cadastro de um novo contrato, o método adequado é o cadastrarContrato(fornecedorId, dados)`, que faz uso dos dados fornecidos por meio de seus parâmetros para enviar uma requisição ao Repository para armazená-las. No evento de uma atualização de contrato, o método a ser utilizado é o `atualizarContrato(fornecedorId, dados)`, que envia os dados especificados  ao fornecedor também especificado em uma requisição ao Repository. Se uma exclusão de um contrato for realizada, o método ideal para ser utilizado é o `excluirContrato(fornecedorId)`, que envia uma requisição ao Repository para que o contrato do usuário identificado pelo ID `fornecedorId` seja apagado. O método também envia um log ao sistema para registrar a exclusão.

`UserService` é o responsável por realizar verificações baseadas nas regras de negócio tanto para o cadastro quanto para a decisão sobre o status do usuário. O método `cadastrar(nome, email, senha_plana, perfil)` realiza validações do email do usuário, além de transformar a senha plana em hash para poder enviá-la ao banco de dados com o Repository. No método `aprovarOuReprovar(id, status, userIdAprovador)`, ocorre a validação do status, sendo no caso de um diferente de “ativo” ou “reprovado” uma falha, interrompendo o fluxo. Também ocorre a requisição ao Service para alterar o status do usuário do ID especificado, que se em caso de falha retorna um erro de usuário não encontrado.

`EntidadeService` é um serviço genérico utilizado para entidades, como parceiros e fornecedores por exemplo. Realiza validações para as quatro ações realizadas: cadastrar, listar, atualizar e excluir, cada ação com seu próprio método. Cada método das ações apenas chama o repository com o método correspondente, passando os dados corretos especificados nos parâmetros de cada um.

`InteracaoService`atua como um guarda para todas as ações de interação (criar) e de visualização de histórico, verifica se todos os dados estão de acordo com o que é pedido garantindo assim a segurança da operação. Após a realização destas verificações, envia os dados ao `InteracaoRepository` para assim seguir com o fluxo.

`NotificacaoService` serve para criar as notificações, ação realizada pelo seu único método `criar(body)`, que verifica se as informações da notificação, mensagem e destinatário, estão de acordo com o que é requerido. Se for o caso, as informações são passadas ao Repository para serem armazenadas no banco de dados.

`sistema.log.service`, diferentemente de outros Services, não é uma classe. Exporta a função `registrarAtualizacao(registro)` que serve para armazenar registros de auditoria após a realização de atualizações de produção.

`dashboard.acess.logger.service` assim como `sistema.log.service` não é uma classe, apenas exportando um método. Este método é `registrarAcesso(timestamp, usuario, dashboard)`, que apenas realiza um registro de quando um certo usuário acertou um certo dashboard.

**Repository**

A camada Repository atua como um intermediário entre as especificações de negócio e o banco de dados. É responsável por fazer consultas SQL ocultas e logo retorná-las ao Service.

Existem doze repositories no total, cada um possuindo a especificidade de um controller.

`AprovacaoRepository` é o responsável pelo acesso aos dados de solicitações de aprovação de alterações em informações específicas. Desfruta de um método para listar as solicitações utilizando uma consulta `SELECT * from aprovacao`, que retorna as colunas correspondentes. Também possui um método `buscarPorId(id)` que realiza uma consulta utilizando o mesmo método `SELECT` para buscar uma solicitação especificada por seu ID. O método `decidir*(id, dados)` é o responsável por confirmar a decisão de fato, injeta os dados especificados (status, justificativa e id do decisor) no banco e retorna o resultado da operação.

`DashboardRepository` realiza uma consulta no banco para selecionar os dados brutos para os cálculos de KPIs de fornecedores ativos por meio do seu único método, `buscarFornecedoresAtivos()`. Este método utiliza a query SQL `SELECT id, nome, categoria, valor_contrato, ativo, excluido FROM fornecedores` para selecionar os dados especificados de todos os fornecedores aptos para serem mostrados no dashboard.

`FornecedorRepository` é o agente encarregado de realizar consultas sobre fornecedores no banco de dados. Possui cinco métodos que realizam consultas diferentes no banco de dados. `findById(id)` realiza uma consulta na tabela de fornecedores e seleciona os dados do fornecedor que corresponde ao de ID especificado. `findByCnpj(cnpj)` realiza a busca da mesma maneira, porém seleciona o fornecedor específico pelo seu CNPJ e não seu ID. `save(data)` insere os dados do fornecedor utilizando o método `INSERT` na tabela de fornecedores e os salva. `findAll()` simplesmente retorna todos os fornecedores por ordem decrescente de criação. `countByCnpj(cnpj)` realiza uma contagem, inicialmente filtrando todos os fornecedores para selecionar todos aqueles que possuem o cnpj especificado, assim conta quantos existem com aquele mesmo cnpj e retorna o número exato.
`UserRepository` possui a responsabilidade de realizar consultas de dados de usuários no banco de dados. Possui um único atributo, que é sua base de dados onde realiza suas consultas, além de três métodos. `findByEmail(email)` consulta o banco de dados e seleciona o usuário que possui um email correspondente ao que foi especificado e o retorna. `cadastrar(nome, email, senhaHash, perfil, status)` realiza a inserção dos dados cadastrais de um usuário no banco de dados, armazena seu nome, seu email, senha criptografada em hash, perfil e seu status na tabela de usuários. `atualizarStatus(id, status)` realiza a atualização do status do usuário por meio do método SQL `UPDATE`, aonde seleciona a tabela pelo seu nome e o usuário pelo seu ID, utilizando o método `SET status` para definir o status para o que foi especificado no parâmetro da função.

`ContratoRepository`, assim como seu Service não é uma classe, é um objeto, portanto não há atributos. Mas, existem quatro métodos que realizam consultas diversas no banco de dados de contratos. `buscarAtivoPorFornecedor(fornecedorId)` realiza uma busca na tabela e seleciona o contrato ativo de um fornecedor específico por seu ID. `salvarContrato(fornecedorId, dados)` insere um novo contrato no banco para o usuário de ID `fornecedorId`. Este método não deve ser confundido com o método `atualizarContrato(id, dados)`, pois ele ajusta campos específicos de um contrato utilizando o método SQL `UPDATE` dinamicamente, ao invés de trocar completamente o contrato por um novo. Uma exclusào de um contrato é realizada pelo método `excluirContrato(number)`, que apenas localiza o contrato por meio do seu ID na tabela de contratos e altera seu atributo `excluido` para `true`. 

`EntidadeRepository` é um repository genérico representando as entidades presentes no projeto. Também é um objeto, mas dispõe de 4 métodos correspondentes às ações de entidades: criar, cadastrar, listar e excluir. Antes de realizar qualquer ação, especifica as tabelas de fornecedor e parceiro como as únicas permitidas. Assim, realiza inserções automaticamente utilizando o método SQL `INSERT`, sem a necessidade de especificar manualmente a tabela que será utilizada no momento da ação. Este mecanismo se repete nos outros métodos, apenas alterando a função SQL utilizada na ação. Em `listar(tipo, filtros)`, a função utilizada é `SELECT * FROM ${tabela} WHERE deletado=false`, especificando apenas os parceiros ou fornecedores que não foram excluidos. `atualizar(tipo, id)` utiliza a função `UPDATE` para atualizar a tabela conforme os requerimentos de atualização, alterando também a data da alteração para quando está sendo realizada. Na ação de exclusão, o método `excluir(tipo, id)` apenas altera o atributo 'excluido' para true com o método `SET`.

`AtualizaproducaoRepository` trabalha com a tabela “atualizadados”. Com ela, realiza diversas ações com seus três métodos. Consegue inicialmente listar todas as atualizações com o método `findAll()`, que utiliza a query `SELECT`. Também consegue criar um registro de atualização da produção com `create(data)`, utilizando a query `INSERT` com os dados recebidos na requisição. Para realizar a atualização de fato, deve-se utilizar o método `update(id, dados)`, que coloca os dados nos campos pretendidos e os envia ao banco de dados utilizando a query `UPDATE`.

`InteracaoRepository` é responsável por criar e buscar interações ocorridas, utiliza a tabela “interacoes”. O método `criar(dados)` insere os dados especificados no banco utilizando o método `INSERT`. Para consultar interações ocorridas baseadas no ID de quem a(s) realizou deve-se utilizar o método `historico(entidadeId)`, que seleciona as interações que foram realizadas pelo usuário especificado por seu ID o com a query `SELECT`.

`NotificacaoRepository` cria as notificações na tabela “notificacao” com seu único método, o `criar(dados)`. Este método utiliza a query `INSERT` para inserir os dados específicos na tabela correta.

`AuditoriaRepository` consegue buscar os registros de auditoria armazenados na tabela “auditoria” com seu método listar(), que utiliza a query `SELECT` e lista até 100 registros em ordem de criação decrescente.

`RelatorioRepository` consegue tanto resumir quanto exportar um relatório. A maneira que resume é consultando as tabelas de parceiros, fornecedores, interações e aprovações para que possa selecionar os que não estão excluídos para colocar as informações em linhas simples, facilitando a interpretação delas. A exportação do contrato é realizada por meio do método `exportar(tipo)`, que retorna as informações do tipo especificado. No caso de indefinição de um tipo, o método retorna por padrão as informações de fornecedores.  

**Camada Model**

Os Models, seguindo sua tradução literal, apenas definem os contratos de dados utilizados pelas outras camadas. Isto significa que não possuem nenhum método, apenas atributos designados, mas são altamente instanciados pelo projeto. Esta é a camada que mais se assemelha às classes definidas no diagrama de classes do domínio, que possuem um enfoque maior nas regras de negócio.

No projeto, existem 21 models de tipos que variam entre `types` e interfaces.

`Solicitação` representa uma solicitação de aprovação, armazenando assim todas as informações relacionadas a uma solicitação. Os seus atributos são: id, titulo, descrição, status, dados da alteração solicitada, alterações que foram aplicadas, a justificativa da alteração, o id do aprovador, a data em que foi decidida, a data de criação e a data de atualização. 

`StatusSolicitacao` é uma enumeração de três valores diferentes: PENDENTE, APROVADA e REJEITADA. Ela define os valores enquanto `Solicitacao` desfruta deles, assim formando uma relação de utilização entre `Solicitacao` e `StatusSolicitacao`.

`DecisaoAprovacaoInput` é uma interface que contém todas as informações de uma decisão. É dependente da enumeração `DecisaoAprovacao` para definir o seu atributo de escolha, tendo outros atributos como a justificativa da decisão, o ID do aprovador e o perfil de usuário que realizou a solicitação.

`DecisaoAprovacao` é uma enumeração que dita os valores possíveis de uma decisão de aprovação de solicitação, sendo os dois valores possíveis “APROVADA” e “REJEITADA”. É utilizada por `DecisaoAprovacaoInput` para armazenar o resultado da decisão de fato.

A interface `Fornecedor` possui todos os dados necessários para um cadastro de um fornecedor. Sendo eles:id, nome da sua empresa, sigla da sua empresa, cpf, cnpj, telefone, email, cidade, estado, sua unidade, sua instância, a unidade do seu embaixador, nome do seu contrato, bp, código de fornecedor, data_nascimento, modalidade do contrato, meta acordada, volume de fornecimento, status, id do responsável, criado por, criado em, atualizado em, deletado, deletado em e deletado por. 

`NovoFornecedor` é o modelo de fornecedor utilizado para armazenar as informações no momento do cadastro, possui dependência do modelo de Fornecedor, se adequando dos atributos apenas removendo os automaticamente gerados pelo banco de dados, ID e `created_at`.

`CreateFornecedorInput` 

`DashboardUsuario` é uma representação de um usuário que acessa o dashboard. Apenas armazena o seu ID, seu nome e o tipo do seu perfil.

`FornecedorDadosRaw` armazena os dados crus do fornecedor para ser utilizado posteriormente nos cálculos de KPIs. As informações que armazena são:seu id, nome. categoria do fornecedor, valor do contrato, se está ativo e se está excluido. 

`DashboardKpisDTO` armazena a transformação das informações do modelo `FornecedorDadosRaw` após serem processadas e calculadas. Este modelo armazena a quantidade total de fornecedores, de categorias, o valor total do contrato assim como seu ticket médio. 

`DadosCadastro` é o armazenamento de dados recebidos na criação/atualização de um contrato antes da validação, já que recebe-os diretamente de uma requisição HTTP, o que justifica todos terem o tipo de unknown já que não é possível ter certeza do tipo dos dados.

`UserRecord` é uma representação de um usuário originado do banco de dados, possuindo todos os atributos existentes na tabela usuarios. Sendo eles: id, nome, email, senha em hash e suas permissões.

`EntidadeTipo` é uma enumeração que apenas define os possíveis tipos que uma entidade cadastrada pode ser. Os dois possíveis tipos são: parceiro ou fornecedor, sendo possível uma entidade possuir os dois tipos.

`CadastroLogPayload` é uma interface que molda o payload utilizado pelo service `SistemaLog` para registrar o cadastro de um fornecedor. Possuindo a data em que o cadastro foi realizado, o usuário que realizou e o fornecedor cadastrado.

`AtualizaProducao` é o modelo de uma atualização de produção, a interface dita quais informações devem ser fornecidas na requisição de uma atualização, representando assim uma linha na tabela atualizadados do banco. Possui um ID, a quantidade de produção, o estado da produção, uma observação do que foi atualizado, a data em que foi criada e a data de atualização como atributos. No momento do cadastro, nem todos os dados são enviados, assim sendo utilizada sua derivada `NovaAtualizadados`. Sua outra versão mais simplificada é `AtualizadadosAtualizar`, que altera apenas campos selecionados. 

`Usuario` é o modelo que dita os dados que um usuário deve possuir, suas informações cadastrais não possuem quantidade tão grande quanto as de parceiros ou fornecedores, possuindo apenas um ID, um nome, e um perfil que pode ser ou admin, ou operador ou visitante. 

`RegistroAtualizacaoLog` é o modelo de um log para o registro de uma atualização, padroniza os dados que serão registrados na auditoria. Depende do modelo `Usuario`, pois possui como atributo o usuário que realizou a atualização, alem da data em que foi realizada, um ID e o payload de dados atualizados.

A interface `Contrato` é a representação de uma linha na tabela contratos, que possui todas as informações incluídas em um contrato. Sendo elas: id, id de um fornecedor, uma descrição, um valor financeiro, sua data de início, sua data de fim, se está ou não excluído a data em que foi criado. 

O modelo `NovoContrato` não deve ser confundido com o modelo `Contrato` pois se trata de um contrato no momento do cadastro, ou seja, possui todos os atributos de um contrato normal com exceção dos automaticamente gerados na tabela (id e created_at). 

`AtualizarContrato` modela um contrato no momento de sua atualização, que nem sempre ocorre. Com isso, marca todos os atributos, que são herdados de `NovoContrato`, como Partial, assim tornando todos os campos como opcionais e permitindo atualizações parciais.

`Parceiro` é a interface que modela as informações presentes em uma linha da tabela de parceiros.  Sendo suas informações: id, nome, cpf, cnpj, telefone, email, cidade, estado, unidade, fazenda, area contratada, area potencial, modalidade contrato, se está entre os 15 mais priorizados, relevância da sua área, se possui acesso ao portal, seu nome no portal, data_nascimento, observações, status, id do seu responsavel, por quem foi criado, quando foi criado, quando foi atualizado, se foi deletado,  quando foi deletado e por quem foi deletado.

`NovoParceiro` é o parceiro no momento que é criado no momento do cadastro. Assim, herda todos os atributos de um parceiro, porém exclui os atributos gerados automaticamente na tabela. 


### 3.2.4. Diagrama de Sequência UML (sprint 3)

&emsp;Esta seção apresenta diagramas de sequência UML que representam fluxos prioritários do sistema ATVOS, evidenciando a interação entre as camadas Controller, Service, Repository e Banco de Dados.
&emsp;Os diagramas mostram a ordem das chamadas entre os componentes por meio de linhas de vida verticais, utilizando mensagens síncronas, retornos com setas tracejadas e chamadas assíncronas para registro de logs.
&emsp;Além do fluxo principal, são considerados cenários alternativos com o uso do bloco “alt”, permitindo o tratamento de erros como falhas de validação e ausência de autorização.
&emsp;Dessa forma, os diagramas contribuem para a compreensão do funcionamento do sistema e reforçam a separação de responsabilidades entre as camadas.

<div align="center"> <sub>Imagem 15 - Diagrama de Sequência UML — Login de Usuário</sub><br> <img src="../documentos/assets/diagramaUMLLogin.png"> <sub>Fonte: Elaboração própria (2026).</sub> </div>

&emsp;Este diagrama representa o fluxo de autenticação de usuário no sistema. O processo inicia com o envio das credenciais (e-mail e senha) pelo usuário ao Controller, que encaminha a requisição ao Service responsável pela autenticação.
&emsp;O Service realiza a validação inicial dos dados. Em caso de inconsistências, o sistema retorna erro (400 Bad Request). Caso os dados estejam válidos, o Service consulta o Repository para recuperar as informações do usuário no banco de dados.
&emsp;Se o usuário não for encontrado ou as credenciais estiverem incorretas, o sistema retorna erro de autenticação (401 Unauthorized). Caso as credenciais sejam válidas, o Service gera um token de autenticação (como JWT) e retorna ao Controller.
&emsp;O Controller, por sua vez, responde ao usuário com status 200 OK, incluindo o token de acesso, que será utilizado nas requisições subsequentes para controle de autorização.
&emsp;De forma paralela, é realizada uma chamada assíncrona para o sistema de logs, registrando a tentativa de autenticação (sucesso ou falha), garantindo rastreabilidade e apoio a auditorias de segurança sem impactar o desempenho da aplicação.
O fluxo de autenticação atende ao RNF-SEG-01 (segurança), garantindo controle de acesso por meio de validação de credenciais e emissão de token seguro, além de contribuir para o RNF-CONF-01 (confiabilidade) com o registro auditável das tentativas de login.

---

<div align="center">
  <sub>Imagem 16 - Diagrama de Sequência UML — Cadastrar Fornecedor</sub><br>
  <img src="../documentos/assets/diagramaUMLCadastro.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>
&emsp;Este diagrama apresenta o fluxo de cadastro de fornecedor. O processo inicia com o envio de dados pelo usuário ao Controller, que repassa a requisição ao Service.
&emsp;O Service realiza a validação dos dados. Em caso de inconsistências, o sistema retorna erro (400 Bad Request). Caso os dados estejam corretos, o fluxo segue para o Repository, que realiza a persistência no banco de dados.
&emsp;Após a confirmação da operação, a resposta retorna ao usuário com status 201 Created. De forma paralela, um log é registrado de forma assíncrona para o SistemaLog, garantindo rastreabilidade das operações.

---

<div align="center">
  <sub>Imagem 17 - Diagrama de Sequência UML — Atualizar Produção</sub><br>
  <img src="../documentos/assets/diagramaUML.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>
&emsp;Este diagrama representa o fluxo de atualização de dados de produção. Inicialmente, o usuário envia uma requisição ao Controller, que a encaminha ao Service. O sistema verifica a autorização do usuário antes de qualquer processamento.
&emsp;Caso o usuário não possua permissão, o fluxo é interrompido com retorno de erro (403 Forbidden). Caso esteja autorizado, os dados são validados e enviados ao Repository, responsável pela comunicação com o banco de dados.
&emsp;Após a atualização, o Repository retorna o resultado ao Service, que o encaminha ao Controller, responsável por responder ao usuário com status 200 OK. Em paralelo, é realizada uma chamada assíncrona para registro de log, garantindo auditabilidade sem impactar o tempo de resposta.

---

<div align="center">
  <sub>Imagem 18- Diagrama de Sequência UML — Consultar Fornecedores</sub><br>
  <img src="../documentos/assets/diagramaUMLConsulta.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>
&emsp;Este diagrama representa o fluxo de consulta de fornecedores. O processo inicia com uma requisição do usuário ao Controller, que encaminha a solicitação ao Service. O Service delega ao Repository a recuperação dos dados no banco.
&emsp;O fluxo principal retorna a lista de fornecedores com status 200 OK. O diagrama contempla ainda dois cenários alternativos: erro de acesso ao banco (500 Internal Server Error) e ausência de registros (204 No Content).
&emsp;Após a obtenção do resultado, o Repository retorna os dados ao Service, que os encaminha ao Controller, responsável por responder ao usuário. De forma paralela, é realizada uma chamada assíncrona para o sistema de monitoramento, permitindo o acompanhamento das consultas sem impactar o desempenho da aplicação.

---

<div align="center">
    <sub>Imagem 19 - Diagrama de Sequência UML - Aprovar/Recusar Solicitações</sub><br>
        <img src="../documentos/assets/diagramaUMLSolicitacao.png">
    <sub>Fonte: Elaboração própria (2026).</sub>
</div>
&emsp;Este diagrama representa os fluxos de aprovação ou reprovação de solicitações pendentes de alterações de informações, o fluxo é composto de três operações distintas que podem ocorrer no decorrer da ação. Na primeira operação, o usuário envia uma requisição ao controller, que logo requisita ao Service uma listagem das solicitações baseada nos critérios especificados. O Service então analisará se o usuário possui a permissão de lidar com solicitações, sendo no caso contrário retornado um erro 403: Forbidden, indicando que ele não pode realizar tal ação.  O Repository buscará as solicitações pendentes que se encaixam no filtro especificado, logo em seguida requisitará ao banco de dados que selecione todas as solicitações com status “pendente”. O banco retornará o que foi selecionado e a listagem estará disponível ao usuário, terminando o processo um código 200 OK, indicando que não houveram falhas. 
&emsp;A segunda operação permite uma análise mais detalhada de uma solicitação específica. De início, o usuário envia ao Controller uma requisição de uma solicitação, porém agora especificando seu ID, a mesma validação de permissão será realizada, retornando o código 403 no caso de inibição. Em seguida, o Repository recebe a requisição de buscar a solicitação pelo ID especificado, requerendo ao banco de dados uma seleção de todas as solicitações em que o ID corresponde ao especificado na busca. Ele retornará tal solicitação e o Service lidará com uma possível ausência dela, que se comprovada retorna o erro 404 que indica justamente isto. Caso contrário, a solicitação será detalhadamente exibida ao usuário com retorno 200, sem erros.
&emsp;A terceira operação é a própria decisão de fato. O usuário envia ao Service a solicitação com seu ID, sua decisão e sua justificativa. O service realiza a mesma validação de permissões já realizada em outras operações e retorna o código 403 caso o usuário não possua a permissão correta para a ação. Manda uma requisição ao Repository para buscar a requisição, que ordena o banco de dados à selecionar todas as que condizem com o ID especificado. Ele retornará os dados da solicitação e o Repository a solicitação em si. A verificação do status da solicitação será realizada pelo Service, que retorna um código 409: Conflict no caso de se ela já tiver sido resolvida por outra pessoa. No caso de aprovação, aplicará as alterações diretamente na tabela de fornecedores ou de parceiros. Caso contrário aplicará a decisão com sua respectiva justificativa na tabela de solicitações, sendo nenhum dado além destes alterado no banco. Em ambos os casos o status da solicitação é alterado para o resultado da decisão, registrando também um log assíncrono que não bloqueia a resposta do usuário por ser paralelo, retornando um código 200 OK.     

---

&emsp;Os diagramas apresentados demonstram a separação de responsabilidades entre as camadas da aplicação, evidenciando como processos de autenticação, cadastro, consulta e atualização de dados são executados de forma organizada, segura e rastreável. Além disso, o uso de chamadas assíncronas para registro de logs e monitoramento contribui para os requisitos de confiabilidade, desempenho e segurança do sistema, permitindo auditoria das operações sem impacto significativo no tempo de resposta da aplicação.


### 3.2.5. Diagrama de Atividades ou Estados (sprint 3)

_Ao menos um fluxo relevante em UML ou BPMN. Use a notação da ferramenta escolhida de forma consistente (sem misturar convenções)._

### 3.2.6. Diagrama de Implantação (sprints 4 e 5)

_Diagrama UML de deployment mostrando nós físicos, artefatos e canais de comunicação. Representa a visão Engineering + Technology do RM-ODP._

### 3.2.7. Padrões de Projeto Aplicados (sprints 3 a 5)

_Documente os design patterns utilizados (Repository, Strategy, Factory, DTO etc.) e quais princípios SOLID se aplicam. Justifique a adoção de cada padrão com base em uma necessidade real do projeto._

## 3.3. Wireframes (sprint 2)

Os wireframes são rascunhos feitos para ajudar durante o processo de planejamento de uma solução, com o objetivo de alinhar a construção e obter uma validação rápida. No contexto do nosso projeto, construímos as telas utilizadas nas principais tarefas do nosso usuário e com isso o fluxo de telas no qual ele irá passar. Abaixo apresentamos o link e as imagens dos respectivos fluxos:

Link: [Wireframes](https://www.canva.com/design/DAHJt8jOaWc/cBCN-sv0u9jbsZyR-YGz6Q/edit)

### Fluxo 1: Cadastro de Fornecedor 

---

<div align="center">
  <sub>Imagem 19 - Fluxo de cadastro de fornecedor/parceiro</sub>
  <img src="assets/wireframes/fluxo-1.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

No primeiro fluxo, é retratada a tarefa de cadastrar um fornecedor/parceiro. Esta tarefa está representada nas user stories 02 e 03 pois é uma mecânica universal da plataforma, sendo acessível à todos os usuários independentemente do seu tipo. O wireframe é composto por 2 telas, sendo elas a tela inicial (1) e a tela do formulário de cadastro (2). O usuário deve clicar em qualquer lugar do campo "cadastrar" na tela inicial, assim será levado ao formulário de cadastro, onde preencherá as informações do parceiro/fornecedor e confirmará o cadastro clicando no botão "Cadastrar". Por fim, um *pop-up* aparece na tela inicial em caso de sucesso, indicando que o cadastro foi efetivamente concluído. 

### Fluxo 2: Consulta de Dados

---

<div align="center">
  <sub>Imagem 20 - Fluxo de consulta de cadastros</sub>
  <img src="assets/wireframes/fluxo-2.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O segundo fluxo retrata as user stories 03 e 04, que representam a tarefa de consultar os dados presentes no banco da plataforma. Esta também é uma funcionalidade universal, sendo de livre acesso à todos os usuários independentemente do seu tipo. O fluxo é composto por três telas diferentes, sendo elas: tela inicial (tela 01), tela de busca e resultados (tela 03) e a tela de dados cadastrais (4). O usuário inicialmente deve clicar no campo "Consultar" posicionado ao lado do campo "Cadastrar", assim carregará a tela de busca onde poderá inserir o nome ou o CPF/CNPJ do parceiro/fornecedor que deseja consultar. Ao localizá-lo, a tela com suas informações será carregada após ser clicado, ela possui informações essenciais do contrato, havendo a possibilidade de carregar informações adicionais por meio do botão "Expandir".

### Fluxo 3: Alteração de Cadastro

---

<div align="center">
  <sub>Imagem 21 - Fluxo de alteração de cadastro</sub>
  <img src="assets/wireframes/fluxo-3.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O terceiro fluxo exibe a tarefa relacionada à user story 10, de aprovar ou rejeitar novos cadastros. Porém, é indicada pelo ponto de vista de um usuário comum ao invés do de um coordenador. O fluxo possui três telas diferentes em sua composição, sendo elas: tela inicial (tela 01), tela de busca de cadastros (tela 05) e a tela de alteração do cadastro (tela 06). O usuário deve clicar no campo "Editar" localizado ao lado direito do campo "Consultar" na tela inicial para acessar a tela de busca de cadastros, onde poderá buscar os cadastros que deseja alterar. Ao clicar no cadastro desejado, a tela de alteração de cadastro é acessada, requerendo as alterações em si e uma descrição dela. A alteração é solicitada ao clicar no botão "Solicitar", que a enviará para um coordenador para analise. O usuário retorna à tela incial, onde terá um *pop-up* indicando que a solicitação foi criada efetivamente, se for o caso. 

Durante a Review, nosso parceiro validou os fluxos de telas, seus elementos e suas funcionalidades. Como próximo passo nosso grupo irá se concentrar na construção dos protótipos de alta fidelidade dos wireframes já construídos e no planejamento de novas telas e funcionalidades específicas.

## 3.4. Guia de estilos (sprint 3)

_Descreva aqui orientações gerais para o leitor sobre como utilizar os componentes do guia de estilos de sua solução_

### 3.4.1 Cores

_Apresente aqui a paleta de cores, com seus códigos de aplicação e suas respectivas funções_

### 3.4.2 Tipografia

_Apresente aqui a tipografia da solução, com famílias de fontes e suas respectivas funções_

### 3.4.3 Iconografia e imagens

_(esta subseção é opcional, caso não existam ícones e imagens, apague esta subseção)_

_posicione aqui imagens e textos contendo exemplos padronizados de ícones e imagens, com seus respectivos atributos de aplicação, utilizadas na solução_

## 3.5 Protótipo de alta fidelidade (sprint 3)

_posicione aqui algumas imagens demonstrativas de seu protótipo de alta fidelidade e o link para acesso ao protótipo completo (mantenha o link sempre público para visualização)_

## 3.6. Modelagem do banco de dados (sprints 2 e 4)

### 3.6.1. Modelo Entidade-Relacionamento (ER) (sprint 2)

### Introdução

O Modelo Entidade-Relacionamento (MER) fundamenta-se na abstração de alto nível para a modelagem de dados, permitindo a representação de objetos ou conceitos distintos, denominados entidades,  e suas propriedades intrínsecas, os atributos. Esta camada conceitual é essencial para estabelecer a semântica dos dados e os 
  metadados que irão conduzir  a persistência das informações. 

O propósito desta seção é delinear as entidades e os respectivos relacionamentos que compõem a realidade operacional da Atvos. Através desta modelagem, torna-se possível mapear e analisar a fundamentação lógica que sustenta o sistema de Gestão de Relacionamento com o Cliente (CRM) da organização, garantindo a integridade e a coerência do fluxo de informações. 

 A elaboração deste modelo fundamentou-se no minimundo previamente detalhado, priorizando o fluxo de relacionamentos, as regras de negócio e o mapeamento de personas e atributos. Adicionalmente, a modelagem incorpora dados reais fornecidos pela organização parceira, utilizando-se das bases de dados e planilhas operacionais disponibilizadas para assegurar a aderência do modelo às necessidades de negócio. 

 ### Estrutura conceitual das entidades e relacionamentos

 A modelagem conceitual foi estruturada a partir de sete entidades centrais que representam os elementos necessários para a operação da solução. Essas entidades foram definidas com base nos requisitos funcionais, regras de negócio e fluxos identificados no contexto operacional da Atvos, conforme mostrado abaixo:

### Entidade Usuário
A entidade Usuário representa os colaboradores internos da plataforma responsáveis pelo acesso e operação do sistema. Essa entidade é utilizada para autenticação, controle de permissões e rastreabilidade das ações executadas.
Os principais atributos associados à entidade são:

| Atributo               |
|:----------------------|
| id_usuario            |
| nome                  |
| email                 |
| senha                 |
| perfil_acesso         |
| status                |
| data_criacao          |
Com base nos requisitos RF001, RF002, RF003 e RF004, cada usuário possui um perfil de acesso associado (Gerente ou Coordenador), permitindo controle RBAC (Role-Based Access Control) sobre as funcionalidades disponíveis na plataforma.
Além disso, as regras RN01, RN03 e RN05 determinam que apenas usuários ativos e aprovados podem acessar o sistema e executar operações críticas.

### Entidade Parceiro
A entidade Parceiro representa os proprietários rurais vinculados às operações de arrendamento de terras da Atvos.
Essa entidade concentra informações cadastrais, operacionais e históricas utilizadas pelos Coordenadores de Parceiros durante o acompanhamento contratual e operacional.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_parceiro           |
| nome_razao_social     |
| cpf_cnpj              |
| contato               |
| localizacao           |
| area_arrendada        |
| status                |
| data_cadastro         |
As user stories US02, US04 e US06 definem que cada parceiro deve possuir cadastro único, visualização consolidada e histórico completo de interações.
A regra de negócio RN06 estabelece unicidade do CPF/CNPJ, enquanto a RN07 determina que todo parceiro deve possuir um responsável ativo associado.

### Entidade Fornecedor
A entidade Fornecedor representa os fornecedores de cana-de-açúcar cadastrados no sistema.
Seu objetivo é centralizar dados relacionados ao fornecimento operacional, desempenho e acompanhamento de metas.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_fornecedor         |
| nome_razao_social     |
| cpf_cnpj              |
| contato               |
| localizacao           |
| volume_fornecimento   |
| status                |
| data_cadastro         |
As user stories US03, US05 e US07 fundamentam a existência dessa entidade ao estabelecer funcionalidades de cadastro, consulta operacional e acompanhamento de desempenho.
Da mesma forma que ocorre com parceiros, a RN06 garante unicidade cadastral e a RN07 exige associação obrigatória de responsável ativo.

### Entidade Interação
A entidade Interação representa os registros de encontros, comunicações e atividades realizadas entre os usuários internos e os parceiros ou fornecedores.
Essa entidade foi modelada a partir da user story US06 e do requisito funcional RF010, permitindo rastreabilidade completa das ações executadas.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_interacao          |
| data_interacao        |
| tipo_interacao        |
| observacoes           |
| responsavel           |
| data_registro         |
A regra RN09 determina que toda interação deve estar obrigatoriamente vinculada a uma entidade válida (parceiro ou fornecedor) e ao usuário responsável pelo registro.

### Entidade Histórico_Alterações
A entidade Histórico_Alterações representa a trilha de auditoria do sistema.
Seu objetivo é registrar todas as alterações realizadas em cadastros e operações críticas, garantindo integridade histórica e conformidade com os requisitos de rastreabilidade definidos pela Atvos.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_historico          |
| entidade_alterada     |
| campo_alterado        |
| valor_anterior        |
| valor_novo            |
| data_alteracao        |
| usuario_responsavel   |
Essa entidade foi fundamentada principalmente na user story US09 e no requisito RF011.
A regra RN10 estabelece que toda alteração realizada no sistema deve gerar automaticamente um registro imutável de auditoria.

### Entidade Aprovação
A entidade Aprovação representa o fluxo de validação gerencial aplicado às alterações críticas realizadas no sistema.
Seu objetivo é garantir que mudanças sensíveis passem obrigatoriamente por validação antes de serem efetivadas.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_aprovacao          |
| tipo_solicitacao      |
| status_aprovacao      |
| justificativa         |
| data_solicitacao      |
| data_decisao          |
| decisor               |
A modelagem dessa entidade foi derivada da user story US10 e do requisito RF013.
A regra RN11 estabelece que alterações críticas só podem ser efetivadas após aprovação gerencial, enquanto a RN12 determina o registro obrigatório do decisor, data/hora e justificativa da decisão.

### Entidade Meta
A entidade Meta representa os indicadores de desempenho associados aos fornecedores.
Seu propósito é permitir acompanhamento operacional do cumprimento de metas de fornecimento, produtividade e entregas.
Os principais atributos associados são:

| Atributo               |
|:----------------------|
| id_meta               |
| meta_acordada         |
| volume_entregue       |
| percentual_cumprimento|
| status_meta           |
| periodo_referencia    |
A entidade foi fundamentada principalmente na user story US07, responsável pelo acompanhamento de metas e indicadores operacionais.


 ### Decisões estruturais

 Com base na estruturação pensada, temos quatro pontos de análise fundamentais para o desenvolvimento e robustez do projeto, apresentados a seguir:

### Categorização das Entidades e Perfis de Acesso:
 O sistema estabelece uma distinção clara entre os agentes operacionais, como COORDENADOR e USUARIOS, e as entidades de negócio representadas por PARCEIROS e FORNECEDORES. Essa separação permite a implementação de níveis de permissão distintos, garantindo que cada perfil atue apenas dentro de suas competências específicas no ecossistema da empresa.

### Arquitetura de Relacionamentos e Cardinalidade:
 A estrutura é fundamentada em relacionamentos do tipo 1:N (um-para-muitos), o que define uma hierarquia de controle onde um único gestor é responsável por múltiplos registros. Essa configuração assegura a integridade referencial do banco de dados, permitindo que cada ação ou entidade externa esteja estreitamente vinculada a um agente interno responsável.
### Mecanismos de Auditoria e Rastreabilidade: 
A presença de entidades como HISTORICO_ALTERACOES e INTERACOES demonstra uma preocupação central com a transparência e o monitoramento contínuo das atividades realizadas. Através desses registros, a empresa consegue reconstruir fluxos de trabalho e identificar os autores de cada modificação, fortalecendo as políticas de compliance institucional.
### Gestão de Desempenho e Fluxos Transacionais:
 O projeto integra o acompanhamento de resultados através da entidade METAS, que se conecta diretamente aos fornecedores para mensurar produtividade e entregas. Além disso, a inclusão da entidade APROVACOES sugere a existência de fluxos de trabalho validados, onde as interações iniciadas pelos usuários passam por critérios de verificação antes de serem consolidadas.

### Considerações finais

O MER desenvolvido estabelece a base conceitual necessária para a construção do banco de dados da solução. A partir dele, foi possível organizar o domínio em entidades independentes e relacionamentos coerentes com os fluxos de negócio definidos nos requisitos funcionais.

Essa estrutura sustenta as próximas etapas da modelagem, especialmente o DER e o modelo relacional, garantindo consistência entre a visão conceitual, lógica e física do sistema.

### 3.6.2. Diagrama Entidade-Relacionamento (DER) (sprint 2)

O Diagrama Entidade-Relacionamento (DER) é uma ferramenta de abstração da Engenharia de Software que utiliza entidades, relacionamentos e atributos para descrever a estrutura lógica e semântica de um domínio de dados. Esta representação gráfica provê uma modelagem conceitual independente de implementação tecnológica, servindo como base para a definição do esquema físico de bancos de dados.

**Figura 19.** Diagrama Entidade-Relacionamento (DER).  
![Diagrama Entidade-Relacionamento (DER)](../documentos/assets/DiagramaDERAtvos.png)  
Fonte. Elaboração própria (2026).

### Descrição de estrutura

A estrutura do diagrama apresentado  é composta pelas entidades centrais USUARIOS, PARCEIROS, FORNECEDORES, INTERACOES, HISTORICO_ALTERACOES, APROVACOES e METAS, responsáveis por representar tanto os agentes internos do sistema quanto os processos operacionais e mecanismos de auditoria necessários para o CRM corporativo da Atvos. Cada entidade possui atributos específicos de identificação, controle e operação, permitindo que os dados sejam armazenados de maneira organizada e consistente dentro da base relacional.

A entidade USUARIOS desempenha papel central na modelagem, sendo responsável pela autenticação, controle de permissões e rastreabilidade das ações executadas na plataforma. A definição do atributo perfil_acesso permite representar diferentes níveis de responsabilidade operacional, como coordenadores e gestores, eliminando redundâncias estruturais e favorecendo maior escalabilidade do sistema. Essa abordagem também fortalece a implementação de mecanismos de controle de acesso baseados em papéis (RBAC), fundamentais para a segurança da aplicação.

As entidades PARCEIROS e FORNECEDORES representam os agentes externos vinculados às operações da empresa. A modelagem dessas entidades permite centralizar informações cadastrais, dados operacionais e históricos de relacionamento, substituindo o cenário atual baseado em planilhas descentralizadas e controles manuais. A presença de atributos como CPF/CNPJ, status, localização e informações operacionais possibilita maior padronização dos dados e melhora significativa no processo de consulta e gerenciamento das informações.

A entidade INTERACOES foi modelada para registrar todas as comunicações, atendimentos e acompanhamentos realizados entre os usuários internos e os parceiros cadastrados no sistema. Sua presença é fundamental para garantir rastreabilidade operacional, permitindo que a empresa mantenha histórico completo das ações executadas, contatos realizados e ocorrências associadas ao relacionamento com parceiros e fornecedores.

Da mesma forma, a entidade HISTORICO_ALTERACOES representa a trilha de auditoria do sistema, registrando modificações realizadas em dados críticos da plataforma. Essa estrutura fortalece os mecanismos de governança e compliance institucional, permitindo identificar quais usuários realizaram alterações, quando essas mudanças ocorreram e quais informações foram modificadas. Esse aspecto é especialmente importante para sistemas corporativos que necessitam de confiabilidade, transparência e controle sobre operações sensíveis.

A entidade APROVACOES complementa esse processo ao representar os fluxos de validação gerencial do sistema. Alterações críticas e operações sensíveis passam por processos de solicitação e aprovação antes de serem efetivadas, garantindo maior segurança operacional e conformidade com as regras internas da organização. Essa modelagem demonstra preocupação não apenas com armazenamento de dados, mas também com o controle transacional e a validação das operações realizadas pelos usuários.

Já a entidade METAS foi estruturada para permitir o acompanhamento de indicadores de desempenho associados aos fornecedores. Por meio dela, torna-se possível monitorar volume de fornecimento, percentual de cumprimento e períodos de referência, fornecendo suporte à análise gerencial e à tomada de decisão operacional dentro da empresa.
Os relacionamentos definidos no diagrama seguem predominantemente cardinalidades do tipo 1:N (um-para-muitos), refletindo o modelo operacional da Atvos, onde um único usuário pode gerenciar diversos parceiros, fornecedores, interações, aprovações e registros históricos simultaneamente. Essa estrutura simplifica a integridade referencial do banco de dados e favorece a implementação lógica no modelo relacional.

Outro ponto importante da modelagem é a utilização explícita de chaves primárias (PK) e chaves estrangeiras (FK), responsáveis por garantir a unicidade dos registros e integridade entre as tabelas. As PKs permitem identificar individualmente cada entidade da aplicação, enquanto as FKs estabelecem os vínculos entre as tabelas relacionadas, assegurando consistência nos relacionamentos definidos no DER.

### Conclusão

Dessa forma, o Diagrama Entidade-Relacionamento desenvolvido estabelece a base estrutural necessária para a construção do banco de dados do sistema, garantindo alinhamento entre os requisitos de negócio e a implementação técnica da aplicação. Além de organizar os dados de maneira consistente, a modelagem também sustenta funcionalidades essenciais do projeto, como autenticação, gerenciamento operacional, auditoria, controle de aprovações, rastreabilidade e acompanhamento de desempenho, contribuindo diretamente para a eficiência, segurança e confiabilidade da solução proposta para a Atvos.


### 3.6.3. Modelo Relacional e Modelo Físico (sprints 2 e 4)

### Modelo Relacional

O modelo relacional fundamenta-se na teoria dos conjuntos e na lógica de predicados de primeira ordem para representar dados como relações. Estruturalmente, estas relações são representadas como tabelas compostas por tuplas (linhas) e atributos (colunas), onde cada atributo é restrito por um domínio específico.

No contexto do projeto desenvolvido para a Atvos, o modelo relacional é incorporado para estruturar e organizar os dados operacionais relacionados à gestão de parceiros, fornecedores, usuários, interações, aprovações e registros de auditoria. A partir da modelagem conceitual previamente definida no MER e no DER, cada entidade do domínio foi convertida em tabelas relacionais interligadas por chaves primárias e estrangeiras, permitindo representar de forma consistente os vínculos existentes entre os diferentes elementos do sistema.

Essa abordagem possibilita garantir integridade referencial, controle de redundância e rastreabilidade das operações realizadas na plataforma, além de assegurar maior confiabilidade no armazenamento e recuperação das informações. Dessa forma, o modelo relacional sustenta a centralização dos dados da organização em uma única base estruturada, substituindo o cenário anterior baseado em planilhas dispersas e controles manuais, contribuindo diretamente para a eficiência operacional, auditoria das alterações e suporte à tomada de decisão gerencial.

Abaixo temos o modelo com todas as descrições citadas:

**Figura 20.** Modelo Relacional.  
![Modelo Relacional](../documentos/assets/ModeloRelacional.png)  
Fonte. Elaboração própria (2026).

### Modelo Físico

O Modelo Físico constitui a etapa final da modelagem, na qual o esquema lógico é mapeado para uma implementação técnica via DDL (Data Definition Language) vinculada ao SGBD SQLite, permitindo a conversão de entidades e atributos em tabelas e colunas operacionais que sustentam os requisitos de negócio da Atvos.

Esse processo envolve a configuração de restrições de integridade, como o uso de chaves primárias e estrangeiras para garantir a rastreabilidade e o vínculo obrigatório entre usuários e registros, além de parâmetros de armazenamento que asseguram uma estrutura performática alinhada às métricas de latência do projeto. A aplicação prática desta camada traduz os requisitos de segurança e governança ao persistir credenciais por meio de hashes criptográficos e adotar o padrão de soft delete para auditoria imutável, transformando as definições acadêmicas em uma infraestrutura de dados funcional e segura para a gestão de parceiros e fornecedores.

**Figura 21.** Modelo Físico Usuário.  
![Modelo Físico Usuário](../documentos/assets/modeloFisicoUsuario.png)  
Fonte. Elaboração própria (2026).

Representa os operadores e administradores do sistema. Ela controla o acesso através de credenciais (e-mail e senha) e gerencia o ciclo de vida da conta, que exige aprovação de um administrador para passar do status "pendente" para ativo.

**Figura 22.** Modelo Físico Parceiro.  
![Modelo Físico Parceiro](../documentos/assets/modeloFisicoParceiro.png)  
Fonte. Elaboração própria (2026).

Armazena os dados dos produtores rurais atendidos, incluindo informações cadastrais (CPF/CNPJ), localização e detalhes operacionais como área de fazenda e modalidades de contrato. Utiliza um sistema de "soft delete" (campo deletado) para preservar o histórico sem excluir os dados fisicamente.

**Figura 23.** Modelo Físico Fornecedor.  
![Modelo Físico Fornecedor](../documentos/assets/modeloFisicoFornecedor.png)  
Fonte. Elaboração própria (2026).

Registra as empresas que fornecem insumos ou serviços, contendo dados corporativos, metas acordadas e volumes de fornecimento. Assim como a entidade Parceiro, mantém vínculos com usuários responsáveis e utiliza sinalizadores para exclusão lógica.

**Figura 24.** Modelo Físico Auditoria.  
![Modelo Físico Auditoria](../documentos/assets/modeloFisicoAuditoria.png)  
Fonte. Elaboração própria (2026).

Funciona como um log técnico detalhado que registra todas as mudanças granulares nos dados do banco. Ela captura exatamente qual campo foi alterado, o valor anterior e o novo valor, permitindo o rastreamento total de quem realizou cada operação.

**Figura 25.** Modelo Físico Histórico Alteração.  
![Modelo Físico Histórico Alteração](../documentos/assets/modeloFisicoHistoricoAlteracao.png)  
Fonte. Elaboração própria (2026).

Atua como uma camada de visualização simplificada da auditoria para o usuário final. Enquanto a tabela de auditoria é técnica, esta entidade armazena descrições resumidas em texto legível sobre o que foi modificado em cada registro.

**Figura 26.** Modelo Físico Contrato.  
![Modelo Físico Contrato](../documentos/assets/modeloFisicoContrato.png)  
Fonte. Elaboração própria (2026).

Centraliza as informações contratuais de forma polimórfica, podendo estar vinculada tanto a um Parceiro quanto a um Fornecedor através do campo entidade_tipo. Guarda datas de vigência, tipos de contrato e status atual.

**Figura 27.** Modelo Físico Alteração.  
![Modelo Físico Alteracao](../documentos/assets/modeloFisicoAlteracao.png)  
Fonte. Elaboração própria (2026).

Serve como uma área de "rascunho" ou solicitação para modificações cadastrais. Quando um usuário propõe uma mudança, os novos dados são armazenados aqui em formato JSON até que o processo de aprovação seja concluído.

**Figura 28.** Modelo Físico Aprovação.  
![Modelo Físico Aprovação](../documentos/assets/modeloFisicoAprovacao.png)  
Fonte. Elaboração própria (2026).

Gerencia o fluxo de governança do sistema, registrando solicitações de mudanças, a decisão tomada (aprovado/recusado) por um coordenador e a justificativa. Ela armazena o "antes" e "depois" dos dados para permitir a comparação antes da decisão.

**Figura 29.** Modelo Físico Interação.  
![Modelo Físico Interação](../documentos/assets/modeloFisicoInteracao.png)  
Fonte. Elaboração própria (2026).

Registra o relacionamento e o histórico de contato com os parceiros ou fornecedores. Armazena notas sobre visitas, ligações ou reuniões, permitindo que a equipe acompanhe o andamento das negociações e o suporte prestado no campo.

---
<div align="center">
  <sub>Imagem 30 - Modelo Físico Fornecedor-Parceiro </sub><br>
  <img src="../documentos/assets/modeloFisicoFornecedorParceiro.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>
<br>

---

Funciona como uma tabela de ligação (muitos-para-muitos) entre as entidades Fornecedor e Parceiro. Ela permite mapear quais empresas fornecedoras atendem a quais produtores rurais, garantindo que não haja duplicidade nessa associação.

---
### 3.6.4 Consultas SQL e lógica proposicional (sprint 2)

&emsp;Esta seção apresenta consultas SQL utilizadas no back-end da aplicação, analisadas sob a perspectiva da lógica proposicional. Para cada consulta, são identificadas as proposições atômicas presentes nas condições da cláusula WHERE, construída a expressão lógica correspondente e elaborada a tabela verdade completa. As consultas foram selecionadas de forma a demonstrar diversidade de operações (SELECT e UPDATE) e de conectivos lógicos (∧,∨), incluindo casos com redundância semântica intencional e adoção do padrão de soft delete.

| #1                                 | Consulta de parceiros válidos para exibição                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Descrição**                      | Recupera apenas parceiros que podem aparecer nas listagens do sistema, respeitando regras de negócio (ativos, não deletados e com responsável associado).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Expressão SQL**                  | SELECT \* FROM parceiros WHERE ativo = true AND deletado = false AND responsavel_id IS NOT NULL;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Proposições lógicas**            | $A$: O parceiro está ativo (ativo = true) <br> $B$: O parceiro não está deletado (deletado = false) <br> $C$: Possui responsável associado (responsavel_id IS NOT NULL)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Expressão lógica proposicional** | $A \land B \land C$                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Observação técnica**             | Em SQL, a verificação de valores nulos deve ser feita com IS NOT NULL, pois NULL representa ausência de valor e não pode ser comparado com operadores como = ou ≠.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$A \land B$</th> <th>$(A \land B) \land C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table> |

| #2                                 | Atualização de status de usuários pendentes ou reprovados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Descrição**                      | Atualiza o status de usuários para "ativo", desde que estejam pendentes ou reprovados e ainda não estejam ativos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Expressão SQL**                  | UPDATE usuarios SET status = 'ativo' WHERE (status = 'pendente' OR status = 'reprovado') AND status <> 'ativo';                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Proposições lógicas**            | $A$: O usuário está pendente (status = 'pendente') <br> $B$: O usuário está reprovado (status = 'reprovado') <br> $C$: O usuário não está ativo (status ≠ 'ativo')                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Expressão lógica proposicional** | $(A \lor B) \land C$                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Observação técnica**             | A condição $C$ é logicamente redundante no domínio da aplicação, pois os valores de status são mutuamente exclusivos. Assim, qualquer usuário que satisfaça $A$ ou $B$ necessariamente já satisfaz $C$. A condição foi mantida por clareza semântica e segurança defensiva, especialmente em cenários onde o domínio possa evoluir.                                                                                                                                                                                                                                                                                                                                                                    |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$A \lor B$</th> <th>$(A \lor B) \land C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table> |

| #3                                 | Exclusão lógica de fornecedores inativos ou sem responsável válido                                                                                                                                                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Descrição**                      | Realiza exclusão lógica (soft delete) de fornecedores que estão inativos ou não possuem responsável válido, preservando o histórico para auditoria.                                                                                                                                         |
| **Expressão SQL**                  | UPDATE fornecedores SET deletado = true WHERE ativo = false OR responsavel_id IS NULL;                                                                                                                                                                                                      |
| **Proposições lógicas**            | $A$: O fornecedor está inativo (ativo = false) <br> $B$: Não possui responsável associado (responsavel_id IS NULL)                                                                                                                                                                          |
| **Expressão lógica proposicional** | $A \lor B$                                                                                                                                                                                                                                                                                  |
| **Observação técnica**             | Foi adotado o padrão de soft delete, no qual os registros não são removidos fisicamente do banco, mas marcados como deletados. Isso permite rastreabilidade, auditoria e recuperação de dados, sendo uma prática comum em sistemas corporativos.                                            |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$A \lor B$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table> |

&emsp;As consultas apresentadas demonstram como a lógica proposicional formal pode ser aplicada diretamente na análise e construção de instruções SQL. A correspondência entre os conectivos lógicos (∧, ∨) e os operadores relacionais (AND, OR) evidencia que as regras de negócio implementadas no back-end da aplicação possuem fundamento matemático preciso. Além disso, a análise das tabelas verdade permite antecipar o comportamento do sistema para todas as combinações possíveis de condições, contribuindo para maior confiabilidade e rastreabilidade das operações sobre os dados.

## 3.7. WebAPI e endpoints (sprints 3 e 4)

_Utilize um link para outra página de documentação contendo a descrição completa de cada endpoint. Ou descreva aqui cada endpoint criado para seu sistema._

_Cada endpoint deve conter endereço, método (GET, POST, PUT, PATCH, DELETE), header, body, formatos de response e os status codes possíveis (200, 201, 204, 400, 401, 403, 404, 409, 422, 500)._

## 3.8. Autenticação, Autorização e Resiliência (sprint 5)

### 3.8.1. Autenticação

_Descreva o fluxo de autenticação implementado: persistência de senha com hash bcrypt/argon2 (parâmetros de custo explícitos e justificados), validação de credenciais e criação de sessão. Senhas em texto plano no banco não são aceitas._

### 3.8.2. Controle de sessão

_Descreva o controle de sessão baseado em `session id` persistido em tabela própria, com expiração. Se optar por JWT, justifique a escolha explicando os trade-offs (stateless, não revogável, payload exposto)._

### 3.8.3. Autorização

_Descreva as regras de autorização por rota e por operação, baseadas no perfil do usuário autenticado. A verificação deve ocorrer no backend — o frontend nunca é fonte de verdade para autorização._

### 3.8.4. Estratégias de Resiliência

_Descreva as estratégias aplicadas no tratamento de falhas de rede: timeout, retry com backoff exponencial, circuit breaker e idempotência em operações críticas (`PUT`, `DELETE`, operações de pagamento etc.)._

## 3.9. Matriz de Rastreabilidade (RTM) (sprints 3 a 5)

_A RTM consolida a rastreabilidade completa do sistema. Um elo quebrado invalida toda a cadeia — mantenha-a atualizada a cada sprint. A partir da sprint 3 não deve haver lacunas nos fluxos centrais._

| Persona | RF    | RN   | Endpoint    | Tela     | Teste | Evidência                          |
| ------- | ----- | ---- | ----------- | -------- | ----- | ---------------------------------- |
| ...     | RF001 | RN01 | `/usuarios` | Cadastro | CT02  | print, log, relatório de cobertura |

# <a name="c4"></a>4. Desenvolvimento da Aplicação Web

## 4.1. Primeira versão da aplicação web (sprint 3)

_Descreva e ilustre aqui o desenvolvimento da primeira versão do sistema web. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos._

## 4.2. Segunda versão da aplicação web (sprint 4)

_Descreva e ilustre aqui o desenvolvimento da segunda versão do sistema web, com foco no que foi consolidado entre a primeira versão funcional e o sistema operacional integrado. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos._

## 4.3. Versão final da aplicação web (sprint 5)

_Descreva e ilustre aqui o desenvolvimento da versão final do sistema web, com foco em refatorações, correções finais e na camada de autenticação/autorização entregue. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi refinado ou adicionado desde a sprint 4, (b) pendências remanescentes, (c) dificuldades técnicas enfrentadas._

# <a name="c5"></a>5. Testes

## 5.1. Relatório de testes de integração de endpoints automatizados (sprint 4)

_Liste e descreva os testes automatizados dos endpoints criados e planejados para sua solução, implementados com **Jest**. Cubra as duas abordagens:_

- **_White-box_** _— testes unitários de Service que exercitam ramos internos, exceções e regras de negócio (conhecimento da implementação)._
- **_Black-box_** _— testes de integração dos endpoints via Jest + Supertest, verificando apenas o contrato HTTP (status, body, efeito observável), sem depender da implementação interna._

_Posicione aqui também o relatório de cobertura de testes Jest se houver (através de link ou transcrito para estrutura markdown)._

## 5.2. Testes de usabilidade (sprint 5)

### 5.2.1. Relatório de testes de guerrilha

_Posicione aqui as tabelas com enunciados de tarefas, etapas e resultados de testes de usabilidade. Ou utilize um link para seu relatório de testes (mantenha o link sempre público para visualização)._

### 5.2.2. Relatório de testes SUS (System Usability Scale)

_Posicione aqui o relatório dos testes SUS realizados._

# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing (sprint 4)

## 6.1 Resumo Executivo

_Preencher com até 300 palavras, sem necessidade de fonte_

_Apresente de forma clara e objetiva os principais destaques do projeto: oportunidades de mercado, diferenciais competitivos da aplicação web e os objetivos estratégicos pretendidos._

## 6.2 Análise de Mercado

_a) Visão Geral do Setor (até 250 palavras)_
_Contextualize o setor no qual a aplicação está inserida, considerando aspectos econômicos, tecnológicos e regulatórios. Utilize fontes confiáveis._

_b) Tamanho e Crescimento do Mercado (até 250 palavras)_
_Apresente dados quantitativos sobre o tamanho atual e projeções de crescimento do mercado. Utilize fontes confiáveis._

_c) Tendências de Mercado (até 300 palavras)_
_Identifique e analise tendências relevantes (tecnológicas, comportamentais e mercadológicas) que influenciam o setor. Utilize fontes confiáveis._

## 6.3 Análise da Concorrência

_a) Principais Concorrentes (até 250 palavras)_
_Liste os concorrentes diretos e indiretos, destacando suas principais características e posicionamento no mercado._

_b) Vantagens Competitivas da Aplicação Web (até 250 palavras)_
_Descreva os diferenciais da sua aplicação em relação aos concorrentes, sem necessidade de citação de fontes._

## 6.4 Público-Alvo

_a) Segmentação de Mercado (até 250 palavras)_
Descreva os principais segmentos de mercado a serem atendidos pela aplicação. Utilize bases de dados e fontes confiáveis.\*

_b) Perfil do Público-Alvo (até 250 palavras)_
_Caracterize o público-alvo com dados demográficos, psicográficos e comportamentais, incluindo necessidades específicas. Utilize fontes obrigatórias._

## 6.5 Posicionamento

_a) Proposta de Valor Única (até 250 palavras)_
_Defina de maneira clara o que torna a sua aplicação única e valiosa para o mercado._

_b) Estratégia de Diferenciação (até 250 palavras)_
_Explique como sua aplicação se destacará da concorrência, evidenciando a lógica por trás do posicionamento._

## 6.6 Estratégia de Marketing

_a) Produto/Serviço (até 200 palavras)_
_Descreva as funcionalidades, benefícios e diferenciais da aplicação_

_b) Preço (até 200 palavras)_
_Explique o modelo de precificação adotado e justifique com base nas análises anteriores._

_c) Praça (Distribuição) (até 200 palavras)_
_Apresente os canais digitais utilizados para distribuir e entregar a aplicação ao público._

_d) Promoção (até 200 palavras)_
_Descreva as estratégias digitais planejadas, como SEO, redes sociais, marketing de conteúdo e campanhas pagas._

# <a name="c7"></a>7. Conclusões e trabalhos futuros (sprint 5)

_Escreva de que formas a solução da aplicação web atingiu os objetivos descritos na seção 2 deste documento. Indique pontos fortes e pontos a melhorar de maneira geral._

_Relacione os pontos de melhorias evidenciados nos testes com planos de ações para serem implementadas. O grupo não precisa implementá-las, pode deixar registrado aqui o plano para ações futuras_

_Relacione também quaisquer outras ideias que o grupo tenha para melhorias futuras_

# <a name="c8"></a>8. Referências (sprints 1 a 5)

Alisson, E. (2025, 23 de novembro). Expandir o cultivo de cana, milho e soja em terras degradadas pode triplicar produção de bioenergia no Brasil. Um Só Planeta. https://umsoplaneta.globo.com/clima/noticia/2025/11/23/expandir-o-cultivo-de-cana-milho-e-soja-em-terras-degradadas-pode-triplicar-producao-de-bioenergia-no-brasil.ghtml

Basso, E. (2025, 1 de novembro). Raízen aprova reorganização bilionária para consolidar operações de bioenergia. Times Brasil. https://timesbrasil.com.br/empresas-e-negocios/raizen-aprova-reorganizacao-bilionaria-para-consolidar-operacoes-de-bioenergia/

Cruz, D. M. (s.d.). Crescem as opções de mercado para a eletricidade feita a partir da cana. Fenasucro. https://www.fenasucro.com.br/pt-br/blog/bioenergia/crescem-as-opcoes-de-mercado-para-a-eletricidade-feita-a-partir-.html

g1. (2025, 16 de agosto). Indústrias do setor de bioenergia faturaram R$ 37,1 bilhões em 2024 no interior de SP, aponta estudo inédito. G1. https://g1.globo.com/sp/ribeirao-preto-franca/estacao-agro/noticia/2025/08/16/industrias-do-setor-de-bioenergia-faturaram-r-371-bilhoes-em-2024-no-interior-de-sp-aponta-estudo-inedito.ghtml

g1. (2026, 31 de março). Etanol ajuda Brasil a conter alta do petróleo em meio à guerra com o Irã. G1. https://g1.globo.com/economia/agronegocios/noticia/2026/03/31/etanol-ajuda-brasil-a-conter-impacto-da-alta-do-petroleo-em-meio-a-guerra-com-o-ira.ghtml

PORTER, Michael E. The five competitive forces that shape strategy. Harvard Business Review, v. 86, n. 1, p. 78–93, 2008. Disponível em: https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy
. <br>

SAVARESE, M. Etanol ajuda Brasil a conter alta do petróleo em meio à guerra com o Irã. UDOP – União Nacional da Bioenergia, 31 mar. 2026. Disponível em: https://www.udop.com.br/noticia/2026/3/31/etanol-ajuda-brasil-a-conter-alta-do-petroleo-em-meio-a-guerra-com-o-ira
. <br><br>

# <a name="c9"></a>Anexos

## Imagens

<div align="center">
  <sub>Imagem 1 - Infográfico 5 Forças de Porter - ATVOS</sub>
  <img src="assets/Infográfico 5 Forças de Porters.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 2 - Análise SWOT - ATVOS</sub>
  <img src="assets/swot.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 3 - Canvas da proposta de valor - ATVOS</sub>
  <img src="assets/ValuePropositionCanvas.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 4 - Matriz de Riscos - ATVOS</sub>
  <img src="assets/Matriz_De_Risco.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 5 - Persona Coordenador de Fornecedores - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Fornecedores.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 6 - Persona Coordenador de Parceiros - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Parceiros.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 7 - Persona Gerente de Operações - ATVOS</sub>
  <img src="assets/Persona_Gerente.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 8 - UC-01 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-01.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 9 - UC-02 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-02.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 10 - UC-03 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-03.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 11 - UC-04 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-04.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 12 - UC-05 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-05.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 13 - UC-06 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-06.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 14 - UC-07 - ATVOS</sub><br>
  <img src="../documentos/outros/UC-07.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 15 - Diagrama de Sequência UML — Cadastrar Fornecedor</sub><br>
  <img src="../documentos/assets/diagramaUMLCadastro.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 16 - Diagrama de Sequência UML — Atualizar Produção</sub><br>
  <img src="../documentos/assets/diagramaUML.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 17 - Diagrama de Sequência UML — Consultar Fornecedores</sub><br>
  <img src="../documentos/assets/diagramaUMLConsulta.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

## Tabelas

<sub>Tabela 1 - User Storie 1 </sub>

| Identificação        | US01                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| User Storie          | Como Coordenador de Parceiros, posso fazer login com minhas credenciais, para acessar o sistema de forma segura e personalizada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 1 | CR1: Tela de login com campos de e-mail e senha.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 2 | CR2: Credenciais corretas redirecionam para a tela inicial.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 3 | CR3: Credenciais incorretas exibem mensagem de erro sem indicar qual campo está errado.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critérios INVEST     | **Independente:** pode ser desenvolvida isoladamente, pois autenticação não consome dados nem depende de nenhuma outra história do sistema. **Negociável:** layout e regras de segurança podem ser ajustados, pois a identidade visual e as políticas de acesso podem mudar antes da entrega. **Valorosa:** garante que apenas usuários autorizados acessem o sistema, pois sem autenticação qualquer pessoa poderia visualizar ou alterar dados sensíveis dos parceiros. **Estimável:** autenticação com e-mail e senha é um padrão técnico amplamente conhecido, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de login, pois controle de perfis, permissões e recuperação de senha são funcionalidades tratadas em histórias separadas. **Testável:** autenticação com credenciais corretas, mensagem de erro sem especificar o campo e redirecionamento têm comportamento esperado claro e verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 2 - User Storie 2</sub>

| Identificação        | US02                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| User Storie          | Como Coordenador de Parceiros, posso cadastrar novos parceiros arrendatários em um formulário centralizado, para que todas as informações fiquem salvas em um só lugar, sem risco de perda ou duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 1 | CR1: Formulário com campos obrigatórios: nome completo, CPF/CNPJ, contato, localização da terra e área arrendada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 3 | CR3: Confirmar cadastro salvo com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 4 | CR4: Validar campos obrigatórios antes do envio, com mensagem de erro por campo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critérios INVEST     | **Independente:** não depende de outras histórias para ser desenvolvida ou entregue, pois o formulário de cadastro é uma funcionalidade isolada que não consome dados de nenhum outro fluxo. **Negociável:** os campos do formulário podem mudar conforme a ATVOS refinar o que é essencial, pois as informações exigidas de um parceiro arrendatário podem evoluir com o uso real do sistema. **Valorosa:** centraliza dados que hoje ficam espalhados em planilhas e e-mails, eliminando diretamente o risco de duplicidade e perda de informação. **Estimável:** formulário com validação de campos e bloqueio de duplicidade é um padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas o ato de cadastrar, pois edição, visualização e relatórios são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, podendo ser verificados objetivamente por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 3 - User Storie 3 </sub>

| Identificação        | US03                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| User Storie          | Como Coordenadora de Fornecedores, posso cadastrar novos fornecedores de cana-de-açúcar em um formulário centralizado, para que todas as informações fiquem em um só lugar, sem risco de perda ou duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Critério de aceite 1 | CR1: Campos obrigatórios: nome completo, CPF/CNPJ, contato, localização e volume de fornecimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 3 | CR3: Confirmar cadastro com mensagem de sucesso e registrar data e hora automaticamente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 4 | CR4: Validar campos antes do envio, com mensagem de erro por campo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critérios INVEST     | **Independente:** não depende de nenhuma outra história, pois o formulário de cadastro de fornecedores é uma funcionalidade isolada que não consome dados de outros fluxos. **Negociável:** os campos podem ser revisados com a ATVOS, pois as exigências contratuais dos fornecedores de cana podem evoluir conforme a operação. **Valorosa:** substitui o controle em arquivos dispersos por um cadastro único e sem duplicatas, resolvendo diretamente a dor de dados fragmentados no dia a dia da coordenadora. **Estimável:** formulário com validação e bloqueio de duplicidade é escopo previsível, pois segue o mesmo padrão técnico do cadastro de parceiros. **Pequena:** cobre apenas o cadastro, pois visualização do perfil e acompanhamento de metas são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, verificável objetivamente por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 4 - User Storie 4 </sub>

| Identificação        | US04                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| User Storie          | Como Coordenador de Parceiros, posso visualizar uma visão 360° de cada parceiro cadastrado, contendo dados cadastrais, histórico de encontros e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 1 | CR1: Exibir no perfil do parceiro: dados cadastrais, data de cadastro, área arrendada e contatos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 2 | CR2: Tela somente leitura, sem edição.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critérios INVEST     | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados já existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos no perfil podem ser revisados, pois o coordenador pode identificar informações mais relevantes conforme usa o sistema na rotina. **Valorosa:** elimina a necessidade de abrir várias planilhas para reunir informações de um parceiro, pois tudo fica acessível em uma única tela. **Estimável:** tela de leitura com busca é tecnicamente conhecida e não apresenta incertezas que comprometam a estimativa. **Pequena:** cobre apenas a visualização do perfil, pois edição de dados e registro de encontros são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 5 - User Storie 5 </sub>

| Identificação        | US05                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| User Storie          | Como Coordenadora de Fornecedores, posso visualizar uma visão completa de cada fornecedor, contendo dados cadastrais, histórico de interações e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 1 | CR1: Exibir no perfil: dados cadastrais, data de cadastro, volume de fornecimento, histórico de entregas e contatos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critério de aceite 2 | CR2: Tela somente leitura, sem edição.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critérios INVEST     | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos podem ser revisados, pois a equipe pode identificar informações mais úteis conforme usa o perfil do fornecedor na rotina. **Valorosa:** reúne em uma tela o que hoje exige abrir e-mail, arquivo e planilha ao mesmo tempo, eliminando o tempo perdido para tomar uma decisão simples. **Estimável:** tela de leitura com busca segue o mesmo padrão técnico da visão de parceiros, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas visualização, pois edição de dados e acompanhamento de metas são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 6 - User Storie 6 </sub>

| Identificação        | US06                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Ricardo Mendes — Coordenador de Parceiros                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| User Storie          | Como Coordenador de Parceiros, posso registrar novos encontros e interações com parceiros, para manter o histórico atualizado e facilitar o acompanhamento do relacionamento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 1 | CR1: Registrar data, tipo do encontro e observações relevantes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 2 | CR2: Registrar o responsável pelo encontro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critério de aceite 3 | CR3: Vincular obrigatoriamente o encontro a um parceiro cadastrado.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 4 | CR4: O registro aparece automaticamente no histórico do parceiro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 5 | CR5: Filtrar encontros por período e por parceiro.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critério de aceite 6 | CR6: Confirmar salvamento com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critérios INVEST     | **Independente:** depende apenas de que exista um parceiro cadastrado, pois a lógica de registro de encontros não interfere nem consome nenhum outro fluxo do sistema. **Negociável:** os campos do registro podem ser ajustados, pois a operação pode identificar informações mais relevantes sobre os encontros conforme o uso real. **Valorosa:** garante que nenhuma interação com parceiro se perca entre visitas, pois o histórico fica centralizado e acessível a qualquer momento. **Estimável:** formulário de registro com vínculo obrigatório e filtro é um escopo previsível, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas o registro do encontro, pois a visualização consolidada do histórico é tratada em outra história. **Testável:** salvamento, vínculo obrigatório com parceiro e exibição automática no histórico são comportamentos com resultado esperado claro, verificáveis por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 7 - User Storie 7 </sub>

| Identificação        | US07                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Juliana Santos — Coordenadora de Fornecedores                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| User Storie          | Como Coordenadora de Fornecedores, posso visualizar o status de metas de cada fornecedor, para acompanhar se os volumes e entregas acordados estão sendo cumpridos e tomar decisões baseadas em dados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 1 | CR1: Exibir por fornecedor: meta acordada, volume entregue e percentual de cumprimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 2 | CR2: Sinalizar visualmente fornecedores abaixo de 70% de cumprimento.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 3 | CR3: Painel somente leitura.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 4 | CR4: Filtrar fornecedores por status de meta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 5 | CR5: Acessar o perfil completo do fornecedor direto pelo painel.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critérios INVEST     | **Independente:** consome apenas dados já cadastrados, pois a lógica de exibição de metas não interfere nem depende de histórias ainda em desenvolvimento. **Negociável:** o percentual de alerta e os critérios de sinalização podem mudar, pois as metas operacionais da ATVOS podem ser revisadas a cada safra. **Valorosa:** a coordenadora identifica de imediato quem está abaixo da meta, pois o painel concentra a informação que hoje exige cruzar diversas planilhas manualmente. **Estimável:** cálculo de percentual e sinalização condicional são lógicas bem definidas, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas a visualização de metas, pois edição e cadastro de metas são funcionalidades tratadas em histórias separadas. **Testável:** regras de sinalização abaixo de 70%, filtros por status e cálculo de percentual têm resultado esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 8 - User Storie 8 </sub>

| Identificação        | US08                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| User Storie          | Como Gerente de Operações, posso acessar um dashboard executivo com os principais KPIs da operação em tempo real, para responder às demandas da diretoria sem precisar consolidar dados manualmente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critério de aceite 1 | CR1: Dashboard exibido como tela inicial após o login.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 2 | CR2: KPIs atualizados automaticamente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 3 | CR3: Filtros por região, gerente, período e tipo de parceiro ou fornecedor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 4 | CR4: Variações críticas destacadas visualmente com alerta de cor ou ícone.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 5 | CR5: Somente leitura, sem edição direta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critérios INVEST     | **Independente:** exibe dados já existentes no sistema, pois não depende das histórias de aprovação ou edição para ser desenvolvida e entregue. **Negociável:** os KPIs exibidos e os filtros disponíveis podem mudar, pois as prioridades estratégicas da ATVOS podem ser redefinidas antes da entrega. **Valorosa:** o gerente para de montar relatórios na mão antes de cada reunião com a diretoria, pois os indicadores ficam disponíveis em tempo real logo ao abrir o sistema. **Estimável:** tela de leitura com filtros e atualização automática é um escopo bem definido, sem incertezas técnicas que dificultem a estimativa. **Pequena:** cobre apenas o dashboard, pois aprovações de cadastros e geração de relatórios são funcionalidades tratadas em histórias separadas. **Testável:** filtros por região e período, atualização automática dos KPIs e ausência de edição têm comportamento esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 9 - User Storie 9 </sub>

| Identificação        | US09                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| User Storie          | Como Gerente de Operações, posso visualizar o histórico completo de alterações de cada registro, com quem alterou, o que mudou e quando, para ter rastreabilidade total e identificar responsáveis por inconsistências.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Critério de aceite 1 | CR1: Log de auditoria gerado automaticamente a cada alteração.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 2 | CR2: Exibir: usuário, data, hora, campo alterado, valor anterior e novo valor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Critério de aceite 3 | CR3: Filtrar por usuário, período e tipo de alteração.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critério de aceite 4 | CR4: Somente leitura; registros de auditoria não podem ser excluídos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Critério de aceite 5 | CR5: Restaurar versão anterior de um registro direto pelo histórico.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Critérios INVEST     | **Independente:** funciona como módulo transversal ao sistema, pois registra alterações de qualquer parte sem depender de uma história específica para operar. **Negociável:** os campos rastreados e o período de retenção podem ser ajustados, pois a política de compliance da ATVOS pode definir regras diferentes conforme o tipo de dado. **Valorosa:** o gerente sabe exatamente quem mexeu em quê, pois o log elimina a necessidade de rastrear alterações por e-mail ou perguntar manualmente para a equipe. **Estimável:** log automático com filtros é padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas auditoria e rastreabilidade, pois edição de registros e fluxo de aprovação são funcionalidades tratadas em histórias separadas. **Testável:** geração automática do log a cada alteração, filtros por usuário e período, e bloqueio de exclusão têm comportamento esperado verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 10 - User Storie 10 </sub>

| Identificação        | US10                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| User Storie          | Como Gerente de Operações, posso revisar e aprovar ou rejeitar cadastros e alterações contratuais submetidos pelos gerentes, para que nada entre em vigor sem minha validação.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 1 | CR1: Fila de itens pendentes com nome do solicitante, data e tipo de solicitação.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 2 | CR2: Comparativo entre versão anterior e nova antes da decisão.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critério de aceite 3 | CR3: Aprovar ou rejeitar com justificativa opcional.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 4 | CR4: Notificar o gerente responsável após a decisão.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Critério de aceite 5 | CR5: Bloquear alteração de status sem aprovação do gerente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 6 | CR6: Confirmar decisão com mensagem de sucesso.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Critérios INVEST     | **Independente:** consome solicitações já geradas por outras histórias, pois a lógica de aprovação é um fluxo à parte que não interfere no cadastro ou na edição direta. **Negociável:** os tipos de solicitação sujeitos a aprovação e as regras de notificação podem ser ajustados, pois o fluxo de validação pode mudar conforme a operação real da ATVOS. **Valorosa:** nenhuma alteração crítica entra no sistema sem passar pelo gerente, pois o bloqueio garante controle e compliance sobre todos os dados operacionais. **Estimável:** fluxo de fila com comparativo, decisão e notificação é bem delimitado, sem ambiguidades que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de aprovação, pois edição direta de registros e auditoria são funcionalidades tratadas em histórias separadas. **Testável:** bloqueio sem aprovação, notificação ao solicitante e exibição do comparativo de versões têm comportamento verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Tabela 11 - User Storie 11 </sub>

| Identificação        | US11                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | Marcelo Oliveira — Gerente de Operações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| User Storie          | Como Gerente de Operações, posso gerar relatórios executivos com os dados da operação e exportá-los em PDF ou Excel, para entregar informações confiáveis à diretoria sem consolidação manual.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Critério de aceite 1 | CR1: Templates pré-configurados por tipo: operacional, contratual e performance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 2 | CR2: Filtros de período, região e gerente antes de gerar.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 3 | CR3: Exportar em PDF e Excel com um clique.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 4 | CR4: Dados sempre sincronizados com a base em tempo real.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Critério de aceite 5 | CR5: Registrar automaticamente data de geração e usuário responsável.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Critérios INVEST     | **Independente:** consome dados já existentes no sistema, pois não cria dependência com histórias em andamento para ser desenvolvida e entregue. **Negociável:** templates, filtros e formatos de exportação podem ser revisados, pois as exigências reais da diretoria sobre o conteúdo dos relatórios podem mudar antes da entrega. **Valorosa:** o gerente para de passar horas montando planilha antes de cada reunião executiva, pois o relatório é gerado com um clique a partir de dados sempre atualizados. **Estimável:** geração de relatório com filtros e exportação é escopo conhecido tecnicamente, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas geração e exportação de relatórios, pois dashboard e fluxo de aprovações são funcionalidades tratadas em histórias separadas. **Testável:** filtros aplicados corretamente, sincronização dos dados com a base, exportação em PDF e Excel e registro do usuário têm comportamento verificável por QA. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 12 - Requisitos Funcionais do Projeto</sub>

| ID    | Descrição                                                                | Prioridade | Status    |
| ----- | ------------------------------------------------------------------------ | ---------- | --------- |
| RF001 | O sistema deve autenticar usuários por e-mail e senha.                   | Alta       | Planejado |
| RF002 | O sistema deve autorizar funcionalidades por perfil de acesso (RBAC).    | Alta       | Planejado |
| RF003 | O sistema deve permitir cadastro de novos usuários internos.             | Alta       | Planejado |
| RF004 | O sistema deve permitir aprovação/reprovação de usuários pendentes.      | Alta       | Planejado |
| RF005 | O sistema deve permitir cadastro de parceiros.                           | Alta       | Planejado |
| RF006 | O sistema deve permitir cadastro de fornecedores.                        | Alta       | Planejado |
| RF007 | O sistema deve permitir consulta/listagem com busca e filtros.           | Alta       | Planejado |
| RF008 | O sistema deve permitir edição de parceiros e fornecedores.              | Alta       | Planejado |
| RF009 | O sistema deve permitir exclusão de registros conforme perfil permitido. | Média      | Planejado |
| RF010 | O sistema deve registrar interações vinculadas ao parceiro/fornecedor.   | Alta       | Planejado |
| RF011 | O sistema deve exibir histórico/auditoria de alterações por registro.    | Alta       | Planejado |
| RF012 | O sistema deve apresentar dashboard executivo com KPIs operacionais.     | Média      | Planejado |
| RF013 | O sistema deve suportar fluxo de aprovação de alterações críticas.       | Média      | Planejado |
| RF014 | O sistema deve gerar relatórios filtráveis e exportáveis (PDF/Excel).    | Média      | Planejado |
| RF015 | O sistema deve notificar o solicitante após decisão de aprovação.        | Baixa      | Planejado |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 13 - Regras de Negócios do Projeto</sub>

| ID   | Descrição                                                                          | RF associado        |
| ---- | ---------------------------------------------------------------------------------- | ------------------- |
| RN01 | Apenas usuários ativos e aprovados podem autenticar no sistema.                    | RF001, RF004        |
| RN02 | Senha informada no login deve corresponder ao hash persistido do usuário.          | RF001               |
| RN03 | Cada ação protegida deve validar perfil antes da execução (RBAC obrigatório).      | RF002               |
| RN04 | Novo usuário deve iniciar com status "pendente" até decisão de aprovação.          | RF003, RF004        |
| RN05 | Apenas perfil de gerente pode aprovar/reprovar usuário pendente.                   | RF004               |
| RN06 | Cadastro de parceiro/fornecedor deve conter CPF/CNPJ único no tipo de entidade.    | RF005, RF006        |
| RN07 | Todo parceiro/fornecedor deve possuir responsável ativo associado no cadastro.     | RF005, RF006, RF008 |
| RN08 | Exclusão de parceiro/fornecedor é permitida somente aos perfis autorizados.        | RF009               |
| RN09 | Toda interação deve ser vinculada a entidade válida e ao usuário autor.            | RF010               |
| RN10 | Toda alteração de cadastro deve gerar trilha de auditoria imutável.                | RF011               |
| RN11 | Alterações críticas só podem ser efetivadas após aprovação gerencial.              | RF013               |
| RN12 | Decisão de aprovação/reprovação deve registrar decisor, data/hora e justificativa. | RF004, RF013        |
| RN13 | Dashboard e relatórios devem considerar somente dados válidos e não excluídos.     | RF012, RF014        |
| RN14 | Notificação ao solicitante deve ser enviada após decisão no fluxo de aprovação.    | RF015               |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 14 - Requisitos não Funcionais do Projeto</sub>

| Eixo                     | ID RNF      | Requisito                                                                                                        | Métrica / Critério verificável                                                                                                          | Evidência esperada                       |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| USAB — Usabilidade       | RNF-USAB-01 | Fluxo principal (login → busca → visualização de registro) deve ser executável sem apoio externo.                | Pelo menos 90% dos usuários de teste devem concluir 3 tarefas-chave em até 3 minutos; SUS global >= 75.                                 | Relatório de teste de usabilidade e SUS  |
| CONF — Confiabilidade    | RNF-CONF-01 | Operações críticas devem manter consistência após falha de aplicação.                                            | 0 perda de dados em teste de reinício inesperado; 100% das transações de cadastro/interação confirmadas com commit atômico.             | Testes de integração e logs de transação |
| DES — Desempenho         | RNF-DES-01  | Endpoints de leitura centrais devem responder com baixa latência.                                                | p95 < 300 ms para listagem com até 100 registros e p95 < 600 ms para dashboard com base de homologação.                                 | Relatório de benchmark local             |
| SUP — Suportabilidade    | RNF-SUP-01  | O código deve permitir evolução incremental por sprint com baixo acoplamento.                                    | Alteração de uma regra de negócio prioritária realizada em <= 4 horas, com cobertura de teste atualizada e sem regressão crítica.       | Histórico de PR e execução de testes     |
| SEG — Segurança          | RNF-SEG-01  | Acesso deve ser protegido por autenticação, autorização e armazenamento seguro de credenciais.                   | 100% das rotas protegidas retornando 401/403 sem credencial/perfil válido; 0 senha em texto plano no banco.                             | Testes automatizados de autorização      |
| CAP — Capacidade         | RNF-CAP-01  | O sistema deve manter estabilidade com crescimento da base de dados do minimundo do parceiro.                    | Operação estável com 5.000 parceiros/fornecedores e 50.000 interações, mantendo taxa de erro < 1% em consultas críticas.                | Teste de carga controlado                |
| REST — Restrições Design | RNF-REST-01 | A solução deve respeitar as restrições tecnológicas definidas para o projeto acadêmico e para o MVP do parceiro. | 100% aderência à stack definida (frontend web + API Node/Express + SQLite) e 0 dependência obrigatória de API externa no fluxo central. | Revisão técnica da arquitetura           |
| ORG — Organizacionais    | RNF-ORG-01  | A entrega deve atender critérios acadêmicos e de aceite interno do parceiro.                                     | 100% dos artefatos obrigatórios entregues por sprint (WAD, backlog, protótipo, MVP, testes e apresentação) com checklist do grupo.      | Checklist de entrega do sprint           |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 15 - Matriz de Rastreabilidade</sub>

| RF    | RN associadas    | Endpoint                                            | Método     |
| ----- | ---------------- | --------------------------------------------------- | ---------- |
| RF001 | RN01, RN02       | `/auth/login`                                       | POST       |
| RF002 | RN03             | `/auth/validate`                                    | GET        |
| RF003 | RN04             | `/usuarios`                                         | POST       |
| RF004 | RN01, RN05, RN12 | `/usuarios/{id}/aprovacao`                          | PATCH      |
| RF005 | RN06, RN07       | `/parceiros`                                        | POST       |
| RF006 | RN06, RN07       | `/fornecedores`                                     | POST       |
| RF007 | RN03, RN13       | `/parceiros` ; `/fornecedores`                      | GET        |
| RF008 | RN07, RN10       | `/parceiros/{id}` ; `/fornecedores/{id}`            | PUT        |
| RF009 | RN08, RN10       | `/parceiros/{id}` ; `/fornecedores/{id}`            | DELETE     |
| RF010 | RN09             | `/interacoes`                                       | POST       |
| RF011 | RN10             | `/auditoria` ; `/interacoes/{entidadeId}/historico` | GET        |
| RF012 | RN13             | `/dashboard/kpis`                                   | GET        |
| RF013 | RN11, RN12       | `/aprovacoes` ; `/aprovacoes/{id}`                  | GET; PATCH |
| RF014 | RN13             | `/relatorios` ; `/relatorios/export`                | GET; POST  |
| RF015 | RN14             | `/notificacoes`                                     | POST       |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>tabela 16 - User Case</sub>

| Campo                     | Descrição                                                                                                                               |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente                                                                                                                                 |
| **Ator secundário**       | Sistema                                                                                                                                 |
| **Requisitos associados** | RN02                                                                                                                                    |
| **Rastreabilidade**       | Atende: RF002 · Obedece: RN02 · Mede-se por: RFN SEG e RNF USAB                                                                         |
| **Pré-condição**          | O gerente deve estar autenticado no sistema                                                                                             |
| **Pós-condição**          | O status do novo usuário é alterado para ativo no banco de dados e a permissão para execução do UC-01 é concedida ao usuário cadastrado |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>tabela 17 - Critério de aceite 1</sub>

| Critério                                                                                        |
| ----------------------------------------------------------------------------------------------- |
| O cadastro de novos usuários deve ser realizado exclusivamente por gerentes                     |
| O status do usuário deve ser alterado para ativo no banco de dados após a aprovação do cadastro |

<sub>Fonte: Elaboração própria (2026).</sub>

---

<div align="center">
<sub>tabela 18 - User Case</sub>

| Campo                     | Descrição                                                                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                                                      |
| **Ator secundário**       | Sistema                                                                                                                                                    |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05                                                                                                                             |
| **Rastreabilidade**       | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES                                                                          |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo utilizado deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é iniciada, o acesso é autorizado e o redirecionamento de página é realizado                                                                      |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 19 - Critério de aceite <sub>

| Critério                                                                                              |
| ----------------------------------------------------------------------------------------------------- |
| O login deve ser realizado com sucesso quando as credenciais forem válidas                            |
| O usuário deve estar previamente cadastrado no sistema                                                |
| Uma mensagem de erro deve ser retornada quando a tentativa de login for realizada com senha incorreta |
| A senha deve estar armazenada de forma criptografada no banco de dados                                |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 20 - User Case</sub>

| Campo                     | Descrição                                                                                                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                                                                 |
| **Ator secundário**       | Sistema                                                                                                                                                               |
| **Requisitos associados** | RF008, RF009                                                                                                                                                          |
| **Rastreabilidade**       | Atende: RF003, RF008 · Obedece: RN04, RN08, RN09 · Mede-se por: RFN CONF e RNF DES                                                                                    |
| **Pré-condição**          | O usuário deve estar autenticado com perfil que permita a realização de alterações e um responsável ativo deve estar identificado para associação ao cadastro (RF009) |
| **Pós-condição**          | O novo registro é inserido na base de dados, o log de criação é registrado no histórico (RF008) e o registro é disponibilizado para busca imediata                    |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 21 - Critério de aceite 3</sub>

| Critério                                                                                         |
| ------------------------------------------------------------------------------------------------ |
| O cadastro deve ser realizado por usuário autenticado com perfil que possua permissão de escrita |
| Um responsável ativo deve ser identificado e associado ao cadastro (RN09)                        |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 22 - User Case</sub>

| Campo                     | Descrição                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ator principal**        | Gerente / Coordenador                                                                                                                            |
| **Ator secundário**       | Sistema                                                                                                                                          |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05                                                                                                                   |
| **Rastreabilidade**       | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES                                                                |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado                                                                 |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 23 - Critério de aceite 4</sub>

| Critério                                                                                             |
| ---------------------------------------------------------------------------------------------------- |
| O acesso deve ser realizado por usuário autenticado como Coordenador ou Gerente (RF006)              |
| O parceiro deve estar previamente cadastrado e selecionado antes que as alterações sejam registradas |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 24 - User Case</sub>

| Campo                     | Descrição                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                              |
| **Ator secundário**       | Sistema                                                                                                                            |
| **Requisitos associados** | RF008                                                                                                                              |
| **Rastreabilidade**       | Atende: RF009 · Obedece: RN07 · Mede-se por: RFN CAP e RNF DES                                                                     |
| **Pré-condição**          | As informações do parceiro ou fornecedor devem estar cadastradas no banco de dados e o usuário deve estar autenticado como gerente |
| **Pós-condição**          | A interação é vinculada ao ID do parceiro e ao ID do usuário responsável e a linha temporal das alterações é exibida               |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 25 - Critério de aceite 5</sub>

| Critério                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- |
| A exibição do histórico deve ser permitida somente quando a autenticação do usuário estiver confirmada pelo sistema                |
| Todas as alterações vinculadas ao parceiro ou fornecedor selecionado devem ser recuperadas e exibidas pelo sistema                 |
| As entradas da linha temporal devem ser ordenadas cronologicamente pelo sistema                                                    |
| Uma mensagem informativa deve ser exibida pelo sistema quando nenhum histórico for encontrado para o parceiro buscado pelo usuário |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 26 - User Case</sub>

| Campo                     | Descrição                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ator principal**        | Gerente / Coordenador                                                                                                                            |
| **Ator secundário**       | Sistema                                                                                                                                          |
| **Requisitos associados** | RF007, RF009                                                                                                                                     |
| **Rastreabilidade**       | Atende: RF004, RF007, RF010 · Obedece: RN03, RN07 · Mede-se por: RFN SEG e RNF DES                                                               |
| **Pré-condição**          | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição**          | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado                                                                 |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 27 - Critério de aceite 6</sub>

| Critério                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------- |
| A renderização dos gráficos deve ser realizada somente quando a autenticação do usuário estiver confirmada pelo sistema          |
| Os dados exibidos devem ser filtrados de acordo com o período selecionado pelo usuário                                           |
| A atualização dos gráficos deve ser realizada pelo sistema quando um filtro por parceiro ou fornecedor for aplicado pelo usuário |
| O carregamento dos gráficos deve ser concluído em tempo compatível com o estabelecido pelo RNF DES                               |

<sub>Fonte: Elaboração própria (2026).</sub>

---

</div>

<div align="center">
<sub>Tabela 28 - User Case</sub>

| Campo                     | Descrição                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Ator principal**        | Gerente / Coordenador                                                                                                              |
| **Ator secundário**       | Sistema                                                                                                                            |
| **Requisitos associados** | RF008                                                                                                                              |
| **Rastreabilidade**       | Atende: RF009 · Obedece: RN07 · Mede-se por: RFN CAP e RNF DES                                                                     |
| **Pré-condição**          | As informações do parceiro ou fornecedor devem estar cadastradas no banco de dados e o usuário deve estar autenticado como gerente |
| **Pós-condição**          | A interação é vinculada ao ID do parceiro e ao ID do usuário responsável e a linha temporal das alterações é exibida               |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
<sub>Tabela 29- Critério de aceite 7</sub>

| Critério                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- |
| A exibição do histórico deve ser permitida somente quando a autenticação do usuário estiver confirmada pelo sistema                |
| Todas as alterações vinculadas ao parceiro ou fornecedor selecionado devem ser recuperadas e exibidas pelo sistema                 |
| Cada interação exibida deve estar associada ao ID do parceiro e ao ID do usuário responsável pelo registro                         |
| As entradas da linha temporal devem ser ordenadas cronologicamente pelo sistema                                                    |
| Uma mensagem informativa deve ser exibida pelo sistema quando nenhum histórico for encontrado para o parceiro buscado pelo usuário |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>
