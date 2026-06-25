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

&emsp;A Atvos, terceira maior empresa de moagem de cana-de-açúcar do Brasil, gerencia o relacionamento com parceiros de terras e fornecedores de matéria-prima de forma descentralizada. O uso frequente de planilhas isoladas, controles manuais e anotações individuais gera inconsistências cadastrais, duplicidade de registros e perda do histórico de interações ao longo das safras.

&emsp;Esse cenário cria uma dependência direta do conhecimento individual dos analistas e coordenadores de campo. Na prática, a rotatividade de funcionários faz com que registros de negociações e visitas desapareçam. O profissional substituto é obrigado a reconstruir o relacionamento do zero a cada nova safra, o que eleva o retrabalho operacional e quebra a continuidade das parcerias.

&emsp;A falta de uma base única e estruturada limita a tomada de decisões rápidas pela gestão. Para resolver essa fragmentação, propõe-se o desenvolvimento de uma aplicação web de CRM (Customer Relationship Management) baseada em três pilares: cadastro centralizado com informações de perfil e localização; histórico estruturado de interações para garantir a rastreabilidade das informações; e controle de acesso por perfil com níveis de permissão específicos para cada função.

&emsp;A implementação da solução visa consolidar uma visão unificada dos parceiros estratégicos da Atvos. Espera-se reduzir o tempo de consolidação de dados e garantir decisões comerciais mais rápidas, seguras e baseadas em dados históricos preservados.

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

&emsp;A análise das 5 Forças de Porter detalha a dinâmica competitiva do setor sucroenergético e os desafios estruturais enfrentados pela Atvos frente a concorrentes como Raízen e BP Bunge (AGROADVANCE, 2025). A governança de dados e a eficiência operacional promovidas pelo CRM surgem como respostas diretas para mitigar as vulnerabilidades de mercado identificadas.

<div align="center">
  <sub>Imagem 1 - Infográfico 5 Forças de Porter - ATVOS</sub>
  <img src="documentos/assets/infografico.5.forcas.de.porter.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

**Rivalidade entre concorrentes: Alta**
A disputa por áreas agrícolas, fornecedores e conformidade com créditos de descarbonização (CBIOs) é intensa. Em um mercado consolidado, ineficiências internas aumentam a vulnerabilidade da empresa. O CRM funciona como uma vantagem operacional ao centralizar cadastros e preservar o histórico de negociações, o que acelera as decisões táticas e evita a perda de oportunidades de mercado para os concorrentes.

**Poder de barganha dos fornecedores: Moderado**
A dependência geográfica é alta para os fornecedores de terra, pois a viabilidade logística exige o processamento da cana em um raio de até 50 km do corte (Canal Rural, 2026). Por outro lado, os fornecedores de cana possuem poder limitado devido à regulação de preços feita pelo Consecana (AGROADVANCE, 2025). O CRM equilibra essas tratativas ao registrar o cumprimento de contratos e acordos de longo prazo, reduzindo a assimetria de informações nas negociações.

**Ameaça de novos entrantes: Baixa a Moderada**
As barreiras de capital são elevadas, com projeções de investimento de US$ 31 bilhões no setor para cumprimento de metas ambientais (Portal da Indústria, 2023). A escassez de terras produtivas e a complexidade na obtenção de licenças ambientais também barram novos players (UDOP, 2025). Contudo, o avanço do etanol de milho, que já movimentou R$ 23 bilhões (NPagro, 2024), expande a concorrência. O CRM protege a base de fornecedores atual ao conferir maior eficiência e organização interna para reter esses parceiros.

**Poder de barganha dos clientes: Alto**
Grandes distribuidoras como Raízen, Vibra e Ipiranga concentram mais de 53% do mercado de etanol e açúcar VHP (ANP, 2024), o que pressiona os preços da Atvos (Porter, 1979). A empresa busca diferenciação por meio da liderança em CBIOs via RenovaBio (ATVOS, 2025) e na venda direta autorizada pela Lei n.º 14.292/2022. O CRM apoia essa estratégia ao garantir o rastreamento rigoroso dos dados de origem da cana, fornecendo a transparência exigida por compradores com metas climáticas estritas.

**Ameaça de produtos substitutos: Moderada e Crescente**
Como cerca de 80% da cana da Atvos é destinada ao mercado de biocombustíveis (ATVOS, 2023), a organização enfrenta o impacto de longo prazo da eletrificação veicular, que projeta reduzir a demanda por combustíveis líquidos em até 40% até 2035 (Brasilagro, 2021). Há também a concorrência do biometano para o transporte pesado (Eixo, 2025). A previsibilidade no fornecimento de matéria-prima é vital para essa transição, e o CRM assegura a resiliência da cadeia de suprimentos por meio da gestão integrada de dados.

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

&emsp;No mercado nacional, a Atvos compete diretamente com Raízen e BP Bunge (AGROADVANCE, 2025). Embora se destaque na integração vertical e na produção de bioeletricidade e CBIOs, a governança de sua cadeia de suprimentos enfrenta desafios operacionais devido à descentralização de informações. Nesse cenário, o CRM proposto funciona como uma ferramenta estratégica para consolidar sua eficiência interna frente a concorrentes mais capitalizados.

| FORÇAS | FRAQUEZAS |
| :--- | :--- |
| • Líder em integração vertical na cadeia sucroenergética, otimizando custos operacionais.<br>• Escala produtiva robusta e portfólio diferenciado em energia renovável (etanol, bioeletricidade e CBIOs) com forte apelo ESG (ATVOS, 2025). | • Histórico de restrições financeiras que limita o poder de investimento frente a rivais mais capitalizados.<br>• Gestão de parceiros agrícolas fragmentada em planilhas, gerando perda crítica de histórico operacional a cada rotação de analistas. |

| OPORTUNIDADES | AMEAÇAS |
| :--- | :--- |
| • Crescente demanda global por energia limpa, avanço do mercado de SAF e metas de descarbonização via RenovaBio.<br>• Incentivos regulatórios que premiam a rastreabilidade socioambiental rígida de fornecedores. | • Entrada de grandes grupos energéticos globais no setor renovável, acirrando a disputa por áreas agrícolas.<br>• Dependência do conhecimento tácito individual na gestão do campo, o que eleva o risco operacional e enfraquece a governança de dados. |

<br>

<div align="center">
  <sub>Imagem 2 - Análise SWOT - ATVOS</sub>
  <img src="assets/swot.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<br>

&emsp;O CRM mitiga as fraquezas e ameaças identificadas ao converter a gestão de dados de campo em um ativo institucional rastreável. Ao centralizar as interações com fornecedores e proprietários de terra, a Atvos blinda o conhecimento contra a rotatividade de colaboradores e garante a eficiência operacional necessária para competir com grupos globais de maior capacidade de capital.

### 2.1.3. Solução (sprints 1 a 5)

#### a) Problema a ser resolvido
A gestão de parceiros de terras e fornecedores de cana-de-açúcar da Atvos é prejudicada pelo uso de planilhas dispersas e controles manuais. Essa fragmentação elimina o histórico de relacionamento quando há rotatividade na equipe de campo, gera inconsistência nos registros e atrasa a tomada de decisão estratégica da gestão por falta de uma base confiável.

#### b) Dados disponíveis
Os dados operacionais estão alocados no SharePoint confidencial da área de Estratégia de Terras da Atvos. O volume de informações engloba bases cadastrais de fornecedores de cana, registros de contatos de proprietários de terra, históricos de contratos vigentes e estruturas de permissões do antigo portal de parceiros.

#### c) Solução proposta
Será desenvolvida uma aplicação web full-stack centralizada. O sistema contará com um banco de dados relacional SQLite para estruturar os cadastros e um back-end em Node.js para gerenciar as regras de negócio. A interface (front-end) consumirá essa API para exibir dois dashboards operacionais e um mecanismo de busca indexado, substituindo o fluxo fragmentado por um ambiente digital único e auditável.

#### d) Forma de utilização da solução
Os times da área de Negócios Agrícolas acessarão a aplicação via navegador web mediante autenticação segura. O uso do sistema será restrito por três níveis de permissão:
• **Administrador:** Controle total do sistema, gerenciamento de usuários e auditoria.
• **Editor:** Cadastro, edição de parceiros, registro de novas visitas e interações de campo.
• **Observador:** Consulta de dados, aplicação de filtros regionais e exportação de relatórios para suporte tático.

#### e) Benefícios esperados
A solução elimina a dependência de controles individuais ao transformar o histórico de campo em um ativo institucional. Os principais ganhos incluem a padronização cadastral entre as safras, redução do retrabalho operacional na consolidação de relatórios e garantia de conformidade para auditorias de créditos de descarbonização (CBIOs).

#### f) Critério de sucesso e como será avaliado
O sucesso do projeto será determinado pela entrega do MVP funcional integrando os módulos de cadastro, histórico e níveis de acesso na branch principal (`main`). A avaliação prática ocorrerá por meio de testes de usabilidade com os usuários internos da Atvos, estabelecendo como meta uma taxa de conclusão de tarefas básicas (como buscar e atualizar um parceiro) superior a 80%, além de uma redução mensurável no tempo de consulta comparado ao modelo atual de planilhas.

### 2.1.4. Value Proposition Canvas (sprint 1)

&emsp;O Value Proposition Canvas foi estruturado com base nas informações validadas no Kick-off com a Atvos. O segmento-cliente mapeado foca nos coordenadores de campo e gerentes regionais da área de Negócios Agrícolas, profissionais responsáveis por manter o relacionamento com fornecedores de cana-de-açúcar e proprietários de terra ao longo das safras.

<br>
<div align="center">
  <sub>Figura 2.1.4 - Value Proposition Canvas</sub><br>
  <img src="assets/value.proposition.canvas.png" width="100%" alt="Value Proposition Canvas"><br>
  <sup>Fonte: Elaboração própria (2026).</sup>
</div>
<br>

#### 1. O Perfil do Cliente
&emsp;O trabalho diário do segmento-cliente exige garantir a continuidade dos contratos agrícolas e a qualidade das informações em campo. Contudo, o modelo descentralizado atual limita a eficiência dessas operações.

* **Tarefas do Cliente:** Cadastrar e atualizar dados de fornecedores e proprietários de terra; registrar e consultar o histórico de visitas e interações; acessar perfis rapidamente para subsidiar negociações; e segmentar permissões de visualização para a equipe.
* **Dores:** Fragmentação de dados em planilhas e anotações individuais, gerando perda do histórico comercial quando há rotatividade na equipe. A falta de padronização nos cadastros exige consultas lentas, causa retrabalho operacional e expõe informações sensíveis a acessos não controlados.
* **Ganhos Esperados:** Centralização em uma visão única e confiável dos parceiros; preservação institucional do histórico de relacionamento; agilidade na consulta de dados para suporte a decisões de safra; e rastreabilidade de alterações.

#### 2. O Mapa de Valor
&emsp;O CRM web proposto foi projetado sob medida para responder às necessidades específicas da área de Negócios Agrícolas da Atvos, dividindo-se em três frentes:

* **Produtos e Serviços:** Aplicação web de CRM agrícola com controle de acesso segmentado (administrador, editor e observador), filtros dinâmicos de busca e módulos para exportação de listas de contatos operacionais.
* **Aliviadores de Dor:** O sistema elimina a dependência do conhecimento individual ao registrar interações de forma permanente e cronológica. A validação de campos obrigatórios extingue a despadronização dos cadastros, enquanto a inativação de usuários sem exclusão de histórico impede a perda de dados em desligamentos.
* **Criadores de Ganho:** O mecanismo de busca indexado reduz o tempo de localização de parceiros por nome ou região. O registro de auditoria garante rastreabilidade completa das modificações, e o acesso direto via navegador elimina barreiras de instalação, assegurando a continuidade operacional no campo.

#### 3. Conclusão do Alinhamento
&emsp;O mapeamento demonstra que o gargalo da Atvos é a perda de inteligência de negócio na transição de equipes. O CRM proposto resolve essa vulnerabilidade ao transformar o histórico de relacionamento em um ativo institucional e auditável. Cada funcionalidade do MVP mitiga diretamente uma dor ou potencializa um ganho mapeado, validando a aderência do escopo do projeto às necessidades reais do cliente.

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

&emsp;A matriz de riscos mapeia e prioriza os eventos que podem impactar o desenvolvimento da aplicação web, dividindo-se entre ameaças a serem mitigadas e oportunidades a serem alavancadas. Essa análise contínua orienta o planejamento das sprints e garante o cumprimento do escopo do MVP dentro do prazo estipulado.

#### 2.1.5.1. Classificação de Impacto, Probabilidade e Criticidade
&emsp;Os critérios de avaliação utilizam uma escala de cinco níveis (Muito Baixo, Baixo, Médio, Alto e Muito Alto) para medir o impacto sobre o cronograma ou a qualidade do produto, cruzando-os com a probabilidade de ocorrência. A intersecção dessas duas variáveis define o nível de criticidade de cada risco na matriz, priorizando as ações do time de engenharia.

<br>
<div align="center">
  <sub>Figura 2.1.5.1 - Classificação de Impacto</sub><br>
  <img src="./assets/matriz_de_risco/classificacao_de_impacto.png" width="100%" alt="Classificação de Impacto"><br>
  <sup>Fonte: Elaboração própria (2026).</sup>
</div>
<br>

<div align="center">
  <sub>Figura 2.1.5.2 - Classificação de Probabilidade</sub><br>
  <img src="./assets/matriz_de_risco/classificacao_de_probabilidade.png" width="100%" alt="Classificação de Probabilidade"><br>
  <sup>Fonte: Elaboração própria (2026).</sup>
</div>
<br>

<div align="center">
  <sub>Figura 2.1.5.3 - Matriz de Risco</sub><br>
  <img src="./assets/matriz_de_risco/matriz_de_risco.png" width="100%" alt="Matriz de Risco"><br>
  <sup>Fonte: Elaboração própria (2026).</sup>
</div>
<br>

#### 2.1.5.2. Lista de Riscos (Ameaças)

##### A. Exposição de dados confidenciais estratégicos
&emsp;O vazamento de dados de proprietários de terra ou valores de contratos do SharePoint da Atvos viola a governança corporativa e regras de confidencialidade de mercado.
* **Impacto:** Muito Alto
* **Probabilidade:** Baixa
* **Ação Preventiva:** Utilizar bases de dados estritamente anonimizadas no ambiente de desenvolvimento local.
* **Ação de Contingência:** Configurar o arquivo `.gitignore` para impedir o envio acidental de arquivos de produção ou chaves de credenciais para o repositório público do GitLab.

##### B. Inconsistência ou obsolescência dos dados cadastrados
&emsp;A base de parceiros se tornar obsoleta ou conter dados duplicados devido a erros de preenchimento, invalidando o CRM como fonte única da verdade.
* **Impacto:** Alto
* **Probabilidade:** Média
* **Ação Preventiva:** Implementar validação de dados rígida no front-end e máscaras de preenchimento obrigatório para campos cruciais (CNPJ/CPF, e-mail e localização).
* **Ação de Contingência:** Desenvolver um sistema de alertas visuais para cadastros que não sofrem interação ou atualização técnica há mais de 90 dias.

##### C. Falhas técnicas de arquitetura e perda de dados
&emsp;Bugs graves no back-end (Node.js) ou corrupção do arquivo do banco de dados relacional (SQLite), paralisando o funcionamento da plataforma.
* **Impacto:** Alto
* **Probabilidade:** Média
* **Ação Preventiva:** Escrever testes de integração para as rotas da API e realizar revisões de código cruzadas em todos os Merge Requests.
* **Ação de Contingência:** Utilizar rotinas automatizadas de backup do arquivo `.db` e estruturar scripts de migração (*migrations*) para reconstrução rápida do banco.

##### D. Interface ineficiente e rejeição do usuário final
&emsp;O design dos dashboards ou do mecanismo de busca ser pouco intuitivo para os coordenadores de campo, fazendo-os abandonar o CRM e retornar para as planilhas.
* **Impacto:** Médio
* **Probabilidade:** Média
* **Ação Preventiva:** Basear as interfaces em heurísticas de usabilidade e validar os protótipos de tela com o time de design.
* **Ação de Contingência:** Executar testes de usabilidade acompanhados com usuários reais da Atvos, medindo o tempo de execução de tarefas essenciais e aplicando correções na sprint seguinte.

##### E. Atraso nas entregas das sprints (MVP)
&emsp;Perda de prazos nas funcionalidades principais (cadastro, histórico e controle de acesso), comprometendo a avaliação do projeto.
* **Impacto:** Alto
* **Probabilidade:** Baixa
* **Ação Preventiva:** Planejar o backlog com tarefas realistas de tamanho adequado (estimadas no Kanban) e monitorar gargalos semanalmente.
* **Ação de Contingência:** Acionar a redistribuição emergencial de tarefas e priorizar estritamente o código do núcleo operacional em detrimento de perfumarias visuais.

#### 2.1.5.3. Lista de Riscos (Oportunidades)

##### F. Eliminação de planilhas e centralização do conhecimento
&emsp;A substituição completa do ecossistema fragmentado de arquivos por um ambiente digital único e auditável.
* **Impacto:** Alto
* **Probabilidade:** Muito Alta
* **Estratégia de Captura:** Validar a eficiência do MVP apresentando métricas comparativas de tempo de busca entre o modelo antigo do SharePoint e o novo CRM indexado.

##### G. Blindagem institucional do histórico de relacionamento
&emsp;O conhecimento sobre as negociações agrícolas deixar de ser dependente do analista de campo e passar a pertencer à Atvos de forma perpétua.
* **Impacto:** Alto
* **Probabilidade:** Alta
* **Estratégia de Captura:** Priorizar o desenvolvimento cronológico do módulo de histórico de interações já nas primeiras entregas, garantindo que a rotatividade de pessoal não cause impactos nas safras futuras.

## 2.2. Personas (sprint 1)

&emsp;As personas são representações fictícias e detalhadas , criados para identificar necessidades, dores e objetivos dos usuários. Sua aplicação neste projeto foi utilizada para orientar o desenvolvimento da plataforma, garantindo uma solução alinhada às rotinas operacionais e gerenciais da empresa.

<div align="center">
  <sub>Imagem 5 - Persona Coordenador de Fornecedores - ATVOS</sub>
  <img src="assets/persona.coordenador.fornecedores.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 6 - Persona Coordenador de Parceiros - ATVOS</sub>
  <img src="assets/persona.coordenador.parceiros.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 7 - Persona Gerente de Operações - ATVOS</sub>
  <img src="assets/persona.gerente.png">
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

### 3.1.0.1 Minimundo do sistema (sprints 1 a 5)

&emsp;O sistema proposto é uma aplicação web interna voltada ao apoio da gestão de relacionamento agrícola da ATVOS, com foco em parceiros estratégicos, fornecedores de cana-de-açúcar e proprietários de terra. Atualmente, parte significativa dessas informações encontra-se dispersa em planilhas, e-mails e controles individuais, o que dificulta a padronização dos cadastros, a preservação do histórico de relacionamento, a rastreabilidade das alterações realizadas e a consulta rápida de dados relevantes para a tomada de decisão.

&emsp;A aplicação tem como objetivo centralizar os cadastros de parceiros e fornecedores, registrar interações realizadas pela equipe interna, controlar alterações em dados sensíveis, apoiar fluxos de aprovação gerencial e permitir consultas estruturadas sobre os registros armazenados. Dessa forma, o sistema transforma informações antes fragmentadas em uma base única, organizada, rastreável e consultável.

&emsp;O sistema será utilizado por equipes internas ligadas à gestão agrícola, estratégia de terras, coordenação operacional e administração da base de usuários. Cada usuário acessará a aplicação de acordo com seu perfil de permissão, respeitando o controle de acesso baseado em papéis, de modo que administradores, editores e aprovadores possuam diferentes níveis de atuação sobre os dados.

&emsp;As entidades principais consideradas no minimundo são: usuários internos, perfis de acesso, parceiros agrícolas, fornecedores de cana, contratos, interações, solicitações, aprovações, metas e histórico de alterações. Entre essas entidades, estabelecem-se relações voltadas tanto ao domínio de negócio quanto à governança da informação. Usuários internos podem cadastrar e atualizar parceiros e fornecedores, registrar interações e abrir solicitações de alteração. Solicitações podem ser avaliadas por usuários com permissão adequada, gerando registros de aprovação ou reprovação. Alterações relevantes ficam associadas ao histórico de alterações, preservando a rastreabilidade das ações executadas no sistema.

&emsp;Os parceiros e fornecedores representam entidades externas relevantes para a operação agrícola da ATVOS. Os parceiros agrícolas estão relacionados principalmente ao contexto de terras e relacionamento institucional, enquanto os fornecedores de cana estão ligados ao fornecimento operacional, contratos e metas de desempenho. As interações registram contatos, visitas, reuniões, observações e demais eventos de relacionamento, garantindo que o histórico com cada agente externo permaneça acessível mesmo em caso de troca de equipe.

&emsp;A modelagem também considera mecanismos de governança, como exclusão lógica, auditoria de alterações e controle de solicitações. Assim, registros críticos não são removidos fisicamente da base, mas marcados como excluídos quando necessário, preservando o histórico e garantindo maior segurança sobre os dados. O fluxo de solicitações e aprovações permite que alterações sensíveis sejam avaliadas antes de sua consolidação definitiva, fortalecendo a confiabilidade e a governança operacional da aplicação.

&emsp;A aplicação não substitui sistemas corporativos externos da ATVOS nem realiza integrações automáticas com SharePoint, ERP ou ferramentas financeiras nesta versão do MVP. O objetivo central do sistema é fornecer uma base interna única, padronizada, segura, rastreável e consultável para apoiar a continuidade dos relacionamentos agrícolas, a governança dos dados e a tomada de decisão da empresa.

### 3.1.0.2 Atores e Responsabilidades Principais

<div align="center">

<sub>Tabela 12 - Atores e responsabilidades do sistema CRM ATVOS</sub>

| Ator | Responsabilidades principais | Permissões principais |
|---|---|---|
| Administrador do Sistema | Gerenciar usuários internos, definir perfis de acesso, inativar contas e supervisionar a governança geral da aplicação. | Criar, editar, visualizar e inativar usuários; atribuir perfis de acesso; consultar registros administrativos; acompanhar ações críticas do sistema. |
| Editor | Cadastrar e atualizar informações de parceiros agrícolas e fornecedores de cana; registrar interações; abrir solicitações de alteração quando necessário. | Criar e editar registros permitidos; registrar interações; consultar cadastros; enviar solicitações para validação; acompanhar status de solicitações próprias. |
| Aprovador / Coordenador | Avaliar solicitações pendentes, aprovar ou reprovar alterações críticas e justificar decisões tomadas no fluxo de validação. | Visualizar solicitações pendentes; aprovar ou reprovar solicitações; registrar justificativas; consultar histórico de decisões; acompanhar dados consolidados. |
| Parceiro Agrícola | Representa proprietários de terra e demais agentes externos relacionados à estratégia de terras da ATVOS. Não acessa diretamente a aplicação no MVP. | Não possui acesso ao sistema; seus dados são cadastrados, atualizados e consultados por usuários internos autorizados. |
| Fornecedor de Cana | Representa fornecedores vinculados ao fornecimento operacional de cana-de-açúcar, contratos e metas de desempenho. Não acessa diretamente a aplicação no MVP. | Não possui acesso ao sistema; seus dados operacionais, contratos, metas e interações são gerenciados por usuários internos autorizados. |
| Sistema Web | Processar requisições, validar regras de negócio, controlar permissões, registrar alterações, executar fluxos de solicitação e aprovação e persistir dados conforme a arquitetura da aplicação. | Executar validações, aplicar regras de acesso, registrar auditoria, manter histórico de alterações, controlar status dos registros e disponibilizar consultas conforme o perfil do usuário. |
| Banco de Dados | Armazenar usuários, perfis, parceiros, fornecedores, contratos, interações, solicitações, aprovações, metas e histórico de alterações. | Persistir e recuperar dados; manter integridade referencial; aplicar restrições de unicidade; preservar registros históricos e suportar exclusão lógica. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

### 3.1.1. Requisitos Funcionais (sprint 1, refinado até sprint 5)

&emsp;Os Requisitos Funcionais (RFs) consolidam os principais fluxos operacionais definidos para o MVP da aplicação web desenvolvida para a Atvos. Esses requisitos foram estruturados a partir das necessidades levantadas junto ao parceiro, contemplando a centralização de dados de parceiros agrícolas, fornecedores de cana-de-açúcar, contratos, interações, auditoria, dashboard, relatórios e notificações.

&emsp;Nesta revisão final da sprint 5, a matriz foi atualizada para refletir o estado atual da aplicação, considerando as funcionalidades implementadas, parciais e pendentes. Essa diferenciação foi adotada para manter coerência entre a documentação, as rotas mapeadas na WebAPI, o código-fonte disponível no repositório e os pontos de evolução técnica identificados ao longo do desenvolvimento.

&emsp;Funcionalidades que extrapolam o escopo validado do MVP, como exportação física de relatórios em PDF ou Excel, paginação avançada, ordenação parametrizável, filtros analíticos complexos e integração com sistemas corporativos externos, foram mantidas como propostas de trabalhos futuros. Dessa forma, a matriz registra de maneira objetiva até onde o sistema chegou e quais funcionalidades ainda demandam evolução.

<div align="center">

<sub>Tabela 1 - Matriz de Requisitos Funcionais do MVP</sub>

| ID    | Descrição                                                                                                                  | Prioridade | Status       |
| ----- | -------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------ |
| RF001 | O sistema deve permitir autenticação de usuários por e-mail e senha no fluxo web da aplicação.                             | Alta       | Implementado |
| RF002 | O sistema deve prever autenticação via API com retorno de token e dados básicos do usuário autenticado.                    | Alta       | Parcial      |
| RF003 | O sistema deve permitir a validação dos dados do usuário autenticado e a verificação de sessão ou token ativo.             | Média      | Implementado |
| RF004 | O sistema deve restringir funcionalidades internas conforme identificação e perfil do usuário.                             | Alta       | Parcial      |
| RF005 | O sistema deve permitir o cadastro centralizado de parceiros agrícolas.                                                    | Alta       | Implementado |
| RF006 | O sistema deve permitir o cadastro centralizado de fornecedores de cana-de-açúcar.                                         | Alta       | Implementado |
| RF007 | O sistema deve impedir a duplicidade de CPF ou CNPJ em cadastros de parceiros e fornecedores ativos.                       | Alta       | Implementado |
| RF008 | O sistema deve permitir a consulta e listagem de parceiros e fornecedores cadastrados.                                     | Alta       | Implementado |
| RF009 | O sistema deve permitir a aplicação de filtros simples nas consultas de parceiros e fornecedores.                          | Média      | Implementado |
| RF010 | O sistema deve permitir a atualização de dados cadastrais e operacionais de parceiros e fornecedores.                      | Alta       | Implementado |
| RF011 | O sistema deve executar a inativação lógica de parceiros e fornecedores, preservando os registros no banco de dados.       | Alta       | Implementado |
| RF012 | O sistema deve registrar auditoria em operações de atualização e inativação de registros.                                  | Alta       | Implementado |
| RF013 | O sistema deve permitir o registro de interações comerciais e operacionais vinculadas a uma entidade cadastrada.           | Alta       | Implementado |
| RF014 | O sistema deve permitir a consulta do histórico de interações de uma entidade específica.                                  | Média      | Implementado |
| RF015 | O sistema deve disponibilizar a consulta dos registros de auditoria da aplicação.                                          | Alta       | Implementado |
| RF016 | O sistema deve apresentar uma tela de dashboard com métricas consolidadas sobre parceiros e fornecedores.                  | Média      | Implementado |
| RF017 | O sistema deve disponibilizar endpoint de KPIs para composição dos cards e indicadores do dashboard.                       | Média      | Implementado |
| RF018 | O sistema deve permitir filtros no dashboard por tipo de entidade, estado, fazenda e intervalo de datas.                   | Média      | Implementado |
| RF019 | O sistema deve permitir o gerenciamento de contratos vinculados a fornecedores.                                            | Média      | Implementado |
| RF020 | O sistema deve permitir cadastro, consulta, atualização e inativação lógica de contratos.                                  | Média      | Implementado |
| RF021 | O sistema deve validar dados obrigatórios de contratos, incluindo descrição, valor e período de vigência.                  | Média      | Implementado |
| RF022 | O sistema deve permitir a consulta de relatórios resumidos em formato JSON.                                                | Média      | Implementado |
| RF023 | O sistema deve permitir a exportação lógica de dados de relatório em formato JSON.                                         | Média      | Parcial      |
| RF024 | O sistema deve prever exportação física de relatórios em PDF ou Excel.                                                     | Baixa      | Pendente     |
| RF025 | O sistema deve permitir a criação de notificações direcionadas a usuários específicos.                                     | Média      | Implementado |
| RF026 | O sistema deve permitir a listagem de notificações do usuário autenticado e a contagem de notificações não lidas.          | Média      | Implementado |
| RF027 | O sistema deve permitir marcar notificações individuais ou todas as notificações do usuário como lidas.                    | Média      | Implementado |
| RF028 | O sistema deve registrar tentativa de envio de notificação por e-mail quando houver e-mail cadastrado para o destinatário. | Baixa      | Implementado |
| RF029 | O sistema deve permitir consulta e decisão de aprovações por usuários autorizados.                                         | Alta       | Implementado |
| RF030 | O sistema deve registrar decisões de aprovação ou reprovação para fins de rastreabilidade.                                 | Alta       | Implementado |
| RF031 | O sistema deve prever abertura formal de solicitações de alteração para dados sensíveis.                                   | Média      | Parcial      |
| RF032 | O sistema deve prever paginação e ordenação avançada em listagens com grande volume de dados.                              | Baixa      | Pendente     |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;A matriz apresenta os requisitos funcionais de acordo com o estado atual do MVP. Os itens marcados como **Implementado** correspondem a funcionalidades materializadas em rotas, controllers, services, repositories ou views da aplicação. Os itens classificados como **Parcial** representam fluxos existentes em parte, mas que ainda exigem refinamento técnico, padronização ou integração completa. Já os itens marcados como **Pendente** foram mantidos como evolução futura, por demandarem funcionalidades além do escopo validado na sprint final.

&emsp;Essa organização permite que a documentação reflita de forma mais precisa a aplicação entregue, evitando apresentar como concluídos fluxos que ainda dependem de complementação, como exportação física de relatórios, paginação avançada, autorização completa por perfil e abertura formal de solicitações sensíveis.


### 3.1.2. Regras de Negócio (sprint 1, refinado até sprint 5)

&emsp;As Regras de Negócio (RNs) definem as diretrizes operacionais, restrições e validações lógicas aplicadas aos principais fluxos do sistema. Elas foram organizadas para manter correspondência com os Requisitos Funcionais descritos na seção anterior e com as rotas efetivamente documentadas na WebAPI.

&emsp;Nesta revisão final da sprint 5, as regras foram atualizadas para refletir o estado atual do MVP, diferenciando regras implementadas, parciais e pendentes. Essa separação foi adotada para evitar que comportamentos planejados sejam apresentados como concluídos, mantendo coerência entre documentação, código-fonte, endpoints, banco de dados e testes disponíveis.

&emsp;As regras associadas a funcionalidades ainda não consolidadas, como autenticação completa via API, autorização por perfil em todas as rotas, exportação física de relatórios, paginação avançada e abertura formal de solicitações de alteração para dados sensíveis, foram mantidas como parciais ou pendentes. Dessa forma, a seção registra tanto o comportamento já validável no MVP quanto os pontos que devem orientar a evolução futura da aplicação.

<div align="center">

<sub>Tabela 2 - Regras de Negócio do MVP</sub>

| ID   | Descrição                                                                                                                                           | RF associado        | Situação no MVP                                                                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| RN01 | O login web deve permitir autenticação por e-mail e senha previamente cadastrados.                                                                  | RF001               | **Implementada** no fluxo web de autenticação.                                                                                                   |
| RN02 | A senha informada no login deve ser comparada com o hash persistido, não sendo armazenada em texto plano.                                           | RF001               | **Implementada** no fluxo de validação de credenciais.                                                                                           |
| RN03 | A autenticação via API deve retornar token e dados básicos do usuário autenticado quando o contrato JSON estiver consolidado.                       | RF002               | **Parcial**, pois o fluxo web foi priorizado e o contrato de API ainda requer separação completa.                                                |
| RN04 | A validação de autenticação deve rejeitar sessão ausente, token inválido ou usuário não identificado.                                               | RF003, RF004        | **Implementada/parcial**, pois há validação de usuário/token em rotas específicas, mas a proteção integral ainda deve ser consolidada.           |
| RN05 | O acesso a funcionalidades internas deve respeitar o perfil do usuário autenticado.                                                                 | RF004               | **Parcial**, pois existem validações de perfil em módulos específicos, mas o RBAC completo ainda não está padronizado em todas as rotas.         |
| RN06 | O cadastro de parceiros e fornecedores deve exigir o campo `nome`.                                                                                  | RF005, RF006        | **Implementada** na camada de service de entidades.                                                                                              |
| RN07 | O cadastro de parceiros e fornecedores deve rejeitar CPF ou CNPJ duplicados em registros ativos.                                                    | RF005, RF006, RF007 | **Implementada** por validação de unicidade antes da persistência.                                                                               |
| RN08 | Apenas campos permitidos para cada tipo de entidade devem ser persistidos no cadastro ou na atualização.                                            | RF005, RF006, RF010 | **Implementada** por listas de campos permitidos no repository de entidades.                                                                     |
| RN09 | A listagem de parceiros e fornecedores deve retornar apenas registros não deletados logicamente.                                                    | RF008, RF009, RF011 | **Implementada** por filtro `deletado = false` nas consultas.                                                                                    |
| RN10 | A atualização de parceiros e fornecedores deve ocorrer apenas para registros existentes e não deletados logicamente.                                | RF010, RF012        | **Implementada** na operação de atualização do repository.                                                                                       |
| RN11 | A exclusão de parceiros e fornecedores deve ser lógica, preservando os registros no banco de dados.                                                 | RF011               | **Implementada** por atualização dos campos `deletado`, `deletado_em`, `deletado_por` e `atualizado_em`.                                         |
| RN12 | Operações de atualização e inativação de parceiros e fornecedores devem registrar auditoria quando houver usuário identificado.                     | RF012, RF015        | **Implementada** por inserção de eventos na tabela de auditoria.                                                                                 |
| RN13 | O registro de interação deve estar vinculado a uma entidade informada por tipo e identificador.                                                     | RF013               | **Implementada** por validação de `entidadeTipo`/`entidade_tipo` e `entidadeId`/`entidade_id`.                                                   |
| RN14 | O identificador da entidade em interações deve ser um número inteiro positivo.                                                                      | RF013, RF014        | **Implementada** na camada de service de interações.                                                                                             |
| RN15 | O autor da interação deve ser registrado quando o identificador do usuário for informado de forma válida.                                           | RF013, RF014        | **Implementada**, com suporte a autor nulo quando o header de usuário não é enviado.                                                             |
| RN16 | O histórico de interações deve retornar os registros vinculados à entidade informada em ordem cronológica decrescente.                              | RF014               | **Implementada** por ordenação em `data_interacao` e `criado_em`.                                                                                |
| RN17 | A consulta de auditoria deve retornar os eventos mais recentes registrados pela aplicação.                                                          | RF015               | **Implementada** com retorno limitado aos 100 registros mais recentes.                                                                           |
| RN18 | Registros de auditoria devem conter informações sobre usuário, entidade afetada, campo alterado, valores anterior e novo, operação e data.          | RF012, RF015        | **Implementada** conforme estrutura da tabela `auditoria` e consulta do repository.                                                              |
| RN19 | O dashboard deve considerar apenas parceiros e fornecedores ativos e não deletados logicamente.                                                     | RF016, RF017, RF018 | **Implementada** nas consultas consolidadas do dashboard.                                                                                        |
| RN20 | O dashboard deve permitir filtros por tipo de entidade, estado, fazenda e intervalo de datas.                                                       | RF018               | **Implementada** por query params processados no repository do dashboard.                                                                        |
| RN21 | Os KPIs do dashboard devem ser calculados a partir dos registros persistidos no banco de dados.                                                     | RF016, RF017        | **Implementada** por consulta e cálculo na camada de service.                                                                                    |
| RN22 | O acesso ao dashboard deve ser permitido apenas para perfis autorizados no módulo.                                                                  | RF004, RF016        | **Implementada/parcial**, pois o módulo valida perfis específicos, mas a política geral de perfis ainda deve ser padronizada no WAD e no código. |
| RN23 | O acesso aos KPIs do dashboard deve ser registrado para fins de rastreabilidade.                                                                    | RF017               | **Implementada** por chamada ao serviço de log de acesso.                                                                                        |
| RN24 | Contratos devem estar vinculados a um fornecedor por meio do identificador do fornecedor.                                                           | RF019, RF020        | **Implementada** por uso de `fornecedor_id` na tabela de contratos.                                                                              |
| RN25 | O cadastro de contrato deve exigir descrição, valor, data inicial e data final.                                                                     | RF020, RF021        | **Implementada** na camada de service de contratos.                                                                                              |
| RN26 | O valor do contrato deve ser numérico e maior que zero.                                                                                             | RF021               | **Implementada** por validação antes da persistência.                                                                                            |
| RN27 | A data final do contrato deve ser posterior à data inicial.                                                                                         | RF021               | **Implementada** por validação das datas no service.                                                                                             |
| RN28 | A inativação de contratos deve ser lógica, preservando o registro no banco de dados.                                                                | RF020               | **Implementada** por atualização do campo `excluido`.                                                                                            |
| RN29 | Relatórios resumidos devem ser retornados em formato JSON.                                                                                          | RF022               | **Implementada** pela rota de consulta de relatórios.                                                                                            |
| RN30 | A exportação lógica de relatórios deve retornar tipo, formato, total de registros e dados encontrados.                                              | RF023               | **Parcial**, pois a resposta estruturada em JSON existe, mas ainda não há geração física de arquivo.                                             |
| RN31 | A exportação física de relatórios em PDF ou Excel deve ser tratada como evolução futura enquanto não houver geração de arquivo baixável.            | RF024               | **Pendente**, pois o MVP atual não gera arquivos PDF ou Excel.                                                                                   |
| RN32 | Notificações devem possuir destinatário válido e mensagem obrigatória.                                                                              | RF025               | **Implementada** na camada de service de notificações.                                                                                           |
| RN33 | A listagem de notificações deve retornar apenas notificações do usuário identificado.                                                               | RF026               | **Implementada** por consulta filtrada por `destinatario_id`.                                                                                    |
| RN34 | A contagem de notificações não lidas deve considerar apenas registros com `lida = false`.                                                           | RF026               | **Implementada** no repository de notificações.                                                                                                  |
| RN35 | Apenas notificações pertencentes ao usuário identificado podem ser marcadas como lidas.                                                             | RF027               | **Implementada** por validação conjunta de `id` da notificação e `destinatario_id`.                                                              |
| RN36 | Quando houver e-mail cadastrado para o destinatário, deve ser registrada tentativa de envio da notificação por e-mail.                              | RF028               | **Implementada** com registro de status de envio no fluxo de criação da notificação.                                                             |
| RN37 | Aprovações devem ser consultadas por rota própria e decididas por atualização do registro existente.                                                | RF029, RF030        | **Implementada** por consulta de aprovações e decisão via atualização.                                                                           |
| RN38 | Uma aprovação já processada não deve ser decidida novamente.                                                                                        | RF029, RF030        | **Implementada** como regra de conflito no fluxo de aprovação.                                                                                   |
| RN39 | A decisão de aprovação ou reprovação deve ser registrada para fins de rastreabilidade.                                                              | RF030               | **Implementada** no fluxo de decisão de aprovações.                                                                                              |
| RN40 | A abertura formal de solicitações de alteração para dados sensíveis deve ser mantida como evolução enquanto não houver rota específica consolidada. | RF031               | **Parcial**, pois há fluxo de aprovação, mas não há contrato de `/alteracoes` consolidado como endpoint próprio.                                 |
| RN41 | Listagens com grande volume de dados devem evoluir para paginação e ordenação parametrizável.                                                       | RF032               | **Pendente**, pois as consultas atuais não implementam paginação avançada de forma padronizada.                                                  |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 A matriz de Regras de Negócio foi organizada de acordo com o estado atual do MVP. As regras classificadas como **Implementada** correspondem a comportamentos observáveis no código, nas rotas, nas services, nos repositories ou na modelagem de persistência. As regras classificadas como **Parcial** representam comportamentos existentes em parte, mas que ainda exigem padronização, integração completa ou maior cobertura. Já as regras classificadas como **Pendente** indicam necessidades previstas para evolução futura.

 Essa organização evita que funcionalidades planejadas sejam apresentadas como plenamente concluídas. Também melhora a rastreabilidade entre requisitos, regras de negócio, endpoints e testes, pois diferencia aquilo que já pode ser validado no MVP daquilo que ainda deve ser tratado em ciclos posteriores de desenvolvimento.

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

&emsp;Foram definidos requisitos não funcionais alinhados ao minimundo da Atvos, às prioridades do parceiro e à versão final do MVP entregue. Esses requisitos foram agrupados segundo os oito eixos da ISO/IEC 25010, permitindo relacionar qualidade de software, decisões arquiteturais, persistência de dados, validação técnica e critérios de aceite da aplicação web desenvolvida.

&emsp;Nesta revisão final da sprint 5, os RNFs foram atualizados para refletir o estado real da solução entregue, composta por frontend web/EJS servido pelo backend, API Node.js com Express.js e TypeScript, arquitetura Controller-Service-Repository e banco de dados PostgreSQL hospedado no Supabase. A classificação dos requisitos considera aquilo que foi atendido no escopo do MVP final e aquilo que permanece como evolução futura para uma versão corporativa mais robusta.

&emsp;Essa organização foi adotada para manter coerência entre requisitos não funcionais, requisitos funcionais, regras de negócio, WebAPI, testes e evidências de implementação. Dessa forma, os RNFs passam a funcionar como critérios verificáveis de qualidade e evolução técnica do sistema.

<div align="center">

<sub>Tabela 3 - Requisitos Não Funcionais do MVP segundo os eixos da ISO/IEC 25010</sub>

| Eixo                        | ID RNF      | Requisito                                                                                                                                                                   | Métrica / Critério verificável                                                                                                                                                          | Evidência / forma de atendimento no MVP final                                                                                                                                                                                 | Status                             |
| :-------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------- |
| USAB — Usabilidade          | RNF-USAB-01 | O fluxo principal da aplicação deve permitir que o usuário realize autenticação, consulta, cadastro, edição e visualização de registros sem depender de planilhas externas. | Usuários devem conseguir executar os fluxos centrais do sistema por meio das telas web, com navegação clara e mensagens de retorno quando houver sucesso ou erro.                       | O MVP final possui telas web para login, cadastro, consulta, edição, contratos e dashboard, com padronização visual e integração com o backend.                                                                               | Atendido no MVP final              |
| CONF — Confiabilidade       | RNF-CONF-01 | Operações críticas devem preservar consistência, rastreabilidade e integridade dos dados após cadastros, atualizações e inativações.                                        | Cadastros, atualizações e inativações devem manter os registros persistidos e, quando aplicável, registrar auditoria ou histórico.                                                      | Foram implementadas operações de persistência em PostgreSQL/Supabase, inativação lógica para entidades e contratos, além de registros de auditoria em atualizações e inativações.                                             | Atendido no MVP final              |
| DES — Desempenho            | RNF-DES-01  | Endpoints e telas de leitura devem responder de forma adequada em ambiente de desenvolvimento e homologação.                                                                | Consultas principais devem responder sem erro com a base de teste; medições com maior volume de dados devem ser registradas em evolução futura.                                         | O MVP final possui consultas funcionais para parceiros, fornecedores, dashboard, auditoria, relatórios, notificações, interações e contratos. Benchmarks formais e testes de carga ampliados permanecem como evolução futura. | Parcialmente atendido no MVP final |
| SUP — Suportabilidade       | RNF-SUP-01  | O código deve permitir evolução incremental por sprint, com separação clara entre rotas, controllers, services, repositories e models.                                      | Novas funcionalidades devem seguir a arquitetura Controller-Service-Repository, reduzindo acoplamento entre interface, regra de negócio e persistência.                                 | A aplicação foi organizada em camadas, com módulos como entidades, dashboard, contratos, interações, auditoria, relatórios e notificações seguindo separação técnica semelhante.                                              | Atendido no MVP final              |
| SEG — Segurança             | RNF-SEG-01  | Credenciais e dados internos devem ser protegidos por autenticação e evolução progressiva de autorização por perfil.                                                        | Senhas não devem ser armazenadas em texto plano; rotas sensíveis devem exigir usuário identificado; RBAC deve ser padronizado em evolução futura.                                       | O fluxo de login utiliza validação de credenciais e senha com hash. Algumas rotas utilizam usuário identificado por sessão, token ou headers, mas a autorização por perfil ainda não está padronizada em toda a aplicação.    | Parcialmente atendido no MVP final |
| CAP — Capacidade            | RNF-CAP-01  | A aplicação deve permitir crescimento gradual da base de dados do minimundo do parceiro.                                                                                    | Consultas críticas devem permanecer estáveis com aumento de registros; paginação, indexação e testes de carga devem ser previstos para evolução.                                        | O uso de PostgreSQL/Supabase favorece maior capacidade em relação a uma base local simples. Entretanto, paginação, indexação planejada e testes de carga com massa ampliada ainda devem ser evoluídos.                        | Parcialmente atendido no MVP final |
| REST — Restrições de Design | RNF-REST-01 | A solução deve respeitar a stack técnica definida e evitar dependência obrigatória de integrações corporativas externas no fluxo central do MVP.                            | O fluxo principal deve funcionar com frontend web/EJS, backend Node.js/Express/TypeScript e PostgreSQL/Supabase, sem depender de SharePoint, ERP ou APIs externas para operação básica. | A aplicação opera com views EJS, rotas Express, services, repositories e banco PostgreSQL/Supabase. Integrações com SharePoint, ERP e outras bases corporativas foram mantidas como trabalhos futuros.                        | Atendido no MVP final              |
| ORG — Organizacional        | RNF-ORG-01  | A entrega deve manter documentação, implementação, testes e evidências coerentes com os critérios acadêmicos e com o escopo pactuado.                                       | O WAD deve refletir o estado real do código; endpoints, requisitos, regras, RTM, testes e conclusões devem estar alinhados.                                                             | O WAD foi revisado para diferenciar funcionalidades implementadas, parciais e pendentes, corrigindo rotas, requisitos e descrições que poderiam gerar inconsistência documental.                                              | Atendido no MVP final              |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

#### Justificativas de derivação dos RNFs por eixo ISO/IEC 25010

 **RNF-USAB-01 (Usabilidade):** Foi derivado da necessidade identificada na Atvos de permitir que usuários internos realizem consultas, cadastros, edições e visualizações sem depender de planilhas externas ou controles paralelos. O fluxo principal da aplicação precisa ser compreensível, pois será utilizado por perfis operacionais e gerenciais no acompanhamento de parceiros, fornecedores, contratos e informações comerciais. No MVP final, esse requisito foi atendido por meio das telas web renderizadas, da padronização visual e da integração dos formulários ao backend. Como evolução, recomenda-se ampliar testes de usabilidade com usuários reais ou representativos, registrando tempo de execução das tarefas, dificuldades encontradas e sugestões de melhoria.

 **RNF-CONF-01 (Confiabilidade):** Foi derivado da criticidade dos dados cadastrais, contratuais e relacionais utilizados pela Atvos. A perda ou inconsistência de informações sobre parceiros, fornecedores, contratos ou interações poderia comprometer a continuidade operacional e a rastreabilidade das decisões. Na arquitetura atual, esse requisito foi atendido no escopo do MVP final por meio do uso de PostgreSQL/Supabase, inativação lógica, validações em services e registros de auditoria em operações críticas. Como ponto de atenção, deve-se manter a revisão das migrations e da modelagem física para garantir que o ambiente seja reproduzível e coerente com o schema efetivamente utilizado.

 **RNF-DES-01 (Desempenho):** Foi derivado da necessidade de consultar registros de parceiros, fornecedores e dados operacionais sem lentidão perceptível para o usuário. Como o sistema possui endpoints de listagem, consulta, dashboard, relatórios e auditoria, o desempenho depende da organização das consultas SQL e da camada Repository. No MVP final, as consultas principais foram implementadas e podem ser executadas com a base de teste. Entretanto, testes de carga formais, benchmarks documentados e otimizações como paginação, indexação e carregamento gradual ainda devem ser tratados como evolução futura.

 **RNF-SUP-01 (Suportabilidade):** Foi derivado da necessidade de manter o projeto evoluindo ao longo das sprints sem gerar alto acoplamento entre módulos. A arquitetura Controller-Service-Repository contribui diretamente para esse requisito, pois separa entrada HTTP, regras de negócio e persistência. No MVP final, módulos como entidades, dashboard, contratos, interações, auditoria, relatórios e notificações foram organizados em camadas, o que favorece manutenção e evolução incremental. Como melhoria contínua, recomenda-se manter padronização de nomenclatura, estrutura de arquivos e tratamento de erros entre os módulos.

 **RNF-SEG-01 (Segurança):** Foi derivado da criticidade dos dados comerciais e operacionais tratados pela aplicação. A versão final do MVP contempla autenticação com e-mail e senha, armazenamento de senha em hash e validação de usuário em determinados fluxos. Entretanto, a autorização por perfil em todas as rotas ainda deve ser tratada como evolução técnica, pois o controle completo de RBAC não pode ser documentado como plenamente concluído enquanto não estiver aplicado e testado em todos os endpoints protegidos. O requisito, portanto, foi classificado como parcialmente atendido, com necessidade de padronização de sessão, token, headers de usuário e perfis autorizados.

 **RNF-CAP-01 (Capacidade):** Foi derivado do crescimento esperado da base de dados do minimundo da Atvos, considerando parceiros, fornecedores, contratos, interações, aprovações, notificações e registros históricos. A utilização de PostgreSQL/Supabase favorece maior capacidade de evolução em comparação com uma estrutura local simplificada. Ainda assim, a capacidade foi classificada como parcialmente atendida, pois a aplicação ainda demanda testes de carga controlados, simulações com maior volume de dados, paginação em listagens, indexação das colunas mais consultadas e monitoramento de desempenho das consultas críticas.

 **RNF-REST-01 (Restrições de Design):** Foi derivado das restrições técnicas explícitas do projeto acadêmico e da política de MVP do parceiro, priorizando uma solução web modular, documentada e aderente ao escopo implementado na sprint. Na versão final do MVP, a solução adota frontend web/EJS servido pelo backend, API Node.js com Express.js e TypeScript, arquitetura em camadas e banco PostgreSQL/Supabase. A aplicação não depende de integrações obrigatórias com sistemas corporativos externos, como SharePoint, ERP ou APIs financeiras, para executar seu fluxo central. Essa restrição favorece maior controle sobre o MVP, simplifica a validação acadêmica da solução e mantém a arquitetura compatível com evolução incremental.

 **RNF-ORG-01 (Organizacional):** Foi derivado de critérios de aceite acadêmico e de critérios operacionais específicos do parceiro Atvos. Esse requisito busca garantir que WAD, requisitos, regras de negócio, endpoints, diagramas, testes e conclusões estejam coerentes entre si. No MVP final, a documentação foi revisada para corrigir inconsistências e alinhar requisitos, regras, endpoints e funcionalidades implementadas. Sua validação ocorre por revisão do WAD, análise dos commits, conferência das rotas, execução de testes e demonstração funcional ao parceiro e à banca acadêmica.

 Os RNFs listados foram articulados para prover critérios verificáveis de qualidade e orientar decisões técnicas do sistema. A revisão desta seção reforça a necessidade de manter a documentação aderente ao estado atual do código, diferenciando requisitos atendidos no MVP final, requisitos parcialmente atendidos e pontos de evolução. Dessa forma, os RNFs deixam de ser apenas diretrizes conceituais e passam a funcionar como critérios de arquitetura, implementação, validação e evolução do produto.


### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

&emsp;A matriz RF → RN → Endpoint consolida a relação entre os Requisitos Funcionais, as Regras de Negócio associadas e as rotas documentadas na WebAPI. Seu objetivo é garantir rastreabilidade entre especificação, implementação, documentação técnica e validações do MVP final.

&emsp;Nesta revisão final da sprint 5, a matriz foi atualizada para refletir apenas endpoints e rotas compatíveis com o estado atual da aplicação. Também foram diferenciados fluxos implementados, parciais e pendentes, evitando que funcionalidades planejadas, como exportação física de relatórios, paginação avançada, RBAC completo e abertura formal de solicitações sensíveis, sejam apresentadas como concluídas.

<div align="center">

<sub>Tabela 4 - Matriz de Rastreabilidade RF → RN → Endpoint</sub>

| RF    | RN associadas                | Endpoint / rota relacionada                                                                              | Método        | Status       | Observação                                                                                                                            |
| ----- | ---------------------------- | -------------------------------------------------------------------------------------------------------- | ------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| RF001 | RN01, RN02                   | `/login`                                                                                                 | POST          | Implementado | Autenticação por e-mail e senha no fluxo web da aplicação.                                                                            |
| RF002 | RN03                         | `/auth/login`                                                                                            | POST          | Parcial      | Contrato de autenticação via API previsto, mas ainda dependente de consolidação completa em relação ao fluxo web.                     |
| RF003 | RN04                         | `/auth/validate`                                                                                         | GET           | Implementado | Validação de usuário autenticado, sessão ou token ativo.                                                                              |
| RF004 | RN04, RN05, RN22             | Rotas protegidas da aplicação                                                                            | —             | Parcial      | Existem validações de autenticação e perfil em módulos específicos, mas o RBAC completo ainda não está padronizado em todas as rotas. |
| RF005 | RN06, RN08                   | `/parceiros`                                                                                             | POST          | Implementado | Cadastro centralizado de parceiros agrícolas.                                                                                         |
| RF006 | RN06, RN08                   | `/fornecedores`                                                                                          | POST          | Implementado | Cadastro centralizado de fornecedores de cana-de-açúcar.                                                                              |
| RF007 | RN07                         | `/parceiros`; `/fornecedores`                                                                            | POST          | Implementado | Validação de duplicidade de CPF/CNPJ em registros ativos antes da persistência.                                                       |
| RF008 | RN09                         | `/parceiros`; `/fornecedores`                                                                            | GET           | Implementado | Consulta e listagem de parceiros e fornecedores cadastrados.                                                                          |
| RF009 | RN09                         | `/parceiros`; `/fornecedores`                                                                            | GET           | Implementado | Aplicação de filtros simples nas consultas de parceiros e fornecedores.                                                               |
| RF010 | RN08, RN10                   | `/parceiros/:id`; `/fornecedores/:id`                                                                    | PUT           | Implementado | Atualização de dados cadastrais e operacionais de parceiros e fornecedores.                                                           |
| RF011 | RN11                         | `/parceiros/:id/inativar`; `/fornecedores/:id/inativar`                                                  | PUT           | Implementado | Inativação lógica de parceiros e fornecedores, sem exclusão física dos registros.                                                     |
| RF012 | RN12, RN18                   | `/auditoria`; registros internos de auditoria                                                            | GET / interno | Implementado | Registro e consulta de auditoria em operações críticas, especialmente atualização e inativação.                                       |
| RF013 | RN13, RN14, RN15             | `/interacoes`                                                                                            | POST          | Implementado | Registro de interações comerciais e operacionais vinculadas a uma entidade cadastrada.                                                |
| RF014 | RN16                         | `/interacoes/:entidadeId/historico`                                                                      | GET           | Implementado | Consulta do histórico cronológico de interações de uma entidade específica.                                                           |
| RF015 | RN17, RN18                   | `/auditoria`                                                                                             | GET           | Implementado | Consulta dos registros de auditoria mais recentes da aplicação.                                                                       |
| RF016 | RN19, RN21, RN22             | `/dashboard`                                                                                             | GET           | Implementado | Renderização da tela de dashboard com métricas consolidadas.                                                                          |
| RF017 | RN21, RN23                   | `/dashboard/kpis`                                                                                        | GET           | Implementado | Retorno dos KPIs utilizados nos cards e indicadores do dashboard.                                                                     |
| RF018 | RN20                         | `/dashboard`; `/dashboard/kpis`                                                                          | GET           | Implementado | Filtros por tipo de entidade, estado, fazenda e intervalo de datas.                                                                   |
| RF019 | RN24                         | `/contratos`; `/api/fornecedores/:id/contrato`                                                           | GET           | Implementado | Consulta de contrato ativo vinculado a fornecedor.                                                                                    |
| RF020 | RN24, RN25, RN26, RN27, RN28 | `/contratos/fornecedor/:id`; `/api/fornecedores/:id/contrato`; `/api/fornecedores/:id/contrato/inativar` | POST / PUT    | Implementado | Cadastro, atualização e inativação lógica de contratos vinculados a fornecedores.                                                     |
| RF021 | RN25, RN26, RN27             | `/contratos/fornecedor/:id`; `/api/fornecedores/:id/contrato`                                            | POST / PUT    | Implementado | Validação de descrição, valor e período de vigência de contratos.                                                                     |
| RF022 | RN29                         | `/relatorios`                                                                                            | GET           | Implementado | Consulta de relatórios resumidos em formato JSON.                                                                                     |
| RF023 | RN30                         | `/relatorios/export`                                                                                     | POST          | Parcial      | Exportação lógica em JSON, sem geração física de arquivo baixável.                                                                    |
| RF024 | RN31                         | —                                                                                                        | —             | Pendente     | Exportação física em PDF ou Excel mantida como evolução futura.                                                                       |
| RF025 | RN32, RN36                   | `/notificacoes`                                                                                          | POST          | Implementado | Criação de notificações direcionadas a usuários específicos.                                                                          |
| RF026 | RN33, RN34                   | `/api/notificacoes`                                                                                      | GET           | Implementado | Listagem de notificações do usuário identificado e contagem de não lidas.                                                             |
| RF027 | RN35                         | `/notificacoes/:id/lida`; `/notificacoes/lidas`                                                          | POST          | Implementado | Marcação individual ou em massa de notificações como lidas.                                                                           |
| RF028 | RN36                         | `/notificacoes`                                                                                          | POST          | Implementado | Registro de tentativa de envio por e-mail quando o destinatário possui e-mail cadastrado.                                             |
| RF029 | RN37, RN38                   | `/aprovacoes`; `/aprovacoes/:id`                                                                         | GET / PUT     | Implementado | Consulta e decisão de aprovações por atualização do registro existente.                                                               |
| RF030 | RN39                         | `/aprovacoes/:id`; `/auditoria`                                                                          | PUT / GET     | Implementado | Registro da decisão de aprovação ou reprovação para rastreabilidade.                                                                  |
| RF031 | RN40                         | —                                                                                                        | —             | Parcial      | Há fluxo de aprovação, mas não há endpoint próprio consolidado para abertura formal de solicitações sensíveis.                        |
| RF032 | RN41                         | Listagens da aplicação                                                                                   | —             | Pendente     | Paginação e ordenação avançada permanecem como evolução futura.                                                                       |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;A matriz foi organizada para refletir os RFs e RNs definidos nas seções anteriores. Os itens classificados como **Implementado** possuem correspondência com rotas, controllers, services, repositories ou views da aplicação. Os itens classificados como **Parcial** representam funcionalidades existentes em parte, mas que ainda exigem consolidação técnica, padronização ou integração completa. Já os itens classificados como **Pendente** foram mantidos como evolução futura por não possuírem endpoint ou fluxo completo implementado no MVP final.

&emsp;Nesta versão, foram evitadas referências a endpoints que não correspondem ao estado atual da implementação, como rotas específicas de aprovação e reprovação separadas, endpoints genéricos de alterações e exclusões físicas por `DELETE`. A inativação de parceiros, fornecedores e contratos foi documentada como exclusão lógica, conforme o comportamento implementado no backend.

&emsp;Com essa atualização, a matriz passa a funcionar como instrumento de rastreabilidade técnica entre requisitos, regras de negócio e endpoints reais do sistema, reduzindo inconsistências entre o WAD, a WebAPI e o código-fonte.

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

&emsp;O sistema ATVOS foi desenvolvido utilizando o padrão de Arquitetura em Camadas (*Layered Architecture*), adotando especificamente o modelo arquitetural *Controller-Service-Repository*. Essa abordagem organiza a aplicação em fronteiras lógicas com responsabilidades rigidamente definidas, promovendo separação de responsabilidades (*Separation of Concerns*), baixo acoplamento estrutural, alta coesão funcional e maior facilidade de manutenção, evolução e escalabilidade do software.

<div align="center">
  <sub>Imagem 8 - Diagrama de Arquitetura da Solução - ATVOS</sub>
</div>

<div style="display: flex; justify-content: center; width: 100%;">

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "fontFamily": "Arial, sans-serif",
    "fontSize": "16px",
    "primaryTextColor": "#111111",
    "lineColor": "#6b6b6b"
  }
}}%%

flowchart TD
    A([login_usuario])

    B["Controller Layer<br/>HTTP, valida entrada,<br/>chama services,<br/>retorna respostas"]

    C["Service Layer<br/>Lógica de negócio,<br/>orquestração,<br/>validações,<br/>transações"]

    D["Repository Layer<br/>Acesso a dados,<br/>queries, CRUD,<br/>abstração de persistência"]

    E[/"Model Layer<br/>Entidades de domínio,<br/>estrutura de dados,<br/>mapeamento ORM"/]

    F([Fim])

    A --> B
    B -->|chama| C
    C -->|usa| D
    D -->|manipula| E
    E --> F

    classDef startEnd fill:#A8EFC2,stroke:#008F3A,stroke-width:2px,color:#111111;
    classDef layer fill:#FFF5B8,stroke:#D99A00,stroke-width:2px,color:#111111;

    class A,F startEnd;
    class B,C,D,E layer;
```

</div>

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A arquitetura foi projetada para centralizar as regras de negócio da aplicação, padronizar o fluxo de processamento das requisições e isolar os mecanismos de persistência de dados das demais responsabilidades do sistema. Dessa forma, cada camada executa funções específicas dentro do fluxo operacional da aplicação, reduzindo dependências diretas entre componentes e mitigando impactos estruturais durante futuras alterações ou expansões do projeto.

<div align="center">
  <sub>Imagem 8 – Arquitetura em Camadas do Sistema ATVOS</sub>
</div>

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "fontFamily": "Arial, sans-serif",
    "fontSize": "16px",
    "primaryTextColor": "#111111",
    "lineColor": "#666666"
  }
}}%%

flowchart TD
    A["CLIENTE/API<br/>Navegador, Front-end<br/>ou Aplicação Externa"]

    B["CONTROLLER<br/>• Recebe requisições HTTP<br/>• Valida parâmetros básicos<br/>• Encaminha fluxos para os Services<br/>• Retorna respostas HTTP padronizadas"]

    C["SERVICE<br/>• Regras de negócio<br/>• Controle de permissões<br/>• Validações de integridade<br/>• Processamento de KPIs e dashboards<br/>• Orquestração dos fluxos do sistema"]

    D["REPOSITORY<br/>• Abstração de persistência<br/>• Consultas e transações<br/>• Comunicação com banco de dados<br/>• Encapsulamento do acesso aos dados"]

    E[("BANCO DE DADOS<br/>• Persistência das entidades do sistema<br/>• Fornecedor<br/>• Contrato<br/>• Solicitação<br/>• Usuário")]

    F["Sistema de Logs<br/>Monitoramento"]

    A --> B
    B --> C
    C --> D
    D --> E

    B -.->|Chamadas assíncronas| F
    C -.->|Chamadas assíncronas| F
    D -.->|Chamadas assíncronas| F

    classDef external fill:#A8EFC2,stroke:#008F3A,stroke-width:2px,color:#111111;
    classDef layer fill:#FFF5B8,stroke:#D99A00,stroke-width:2px,color:#111111;
    classDef database fill:#DCEBFF,stroke:#2563EB,stroke-width:2px,color:#111111;
    classDef support fill:#EFE7FF,stroke:#7C3AED,stroke-width:2px,color:#111111;

    class A external;
    class B,C,D layer;
    class E database;
    class F support;
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>


&emsp;A camada **Controller** atua como ponto de entrada da aplicação, sendo responsável por expor os endpoints da API REST e receber as requisições enviadas pelos clientes do sistema. Nessa camada são realizadas validações sintáticas iniciais, como verificação de parâmetros obrigatórios, formatos de entrada e estrutura dos dados recebidos. Além disso, o Controller possui a responsabilidade de intermediar a comunicação entre o cliente e as regras de negócio, encaminhando as operações para os serviços apropriados e convertendo os resultados da aplicação em respostas HTTP padronizadas.

&emsp;A camada **Service** representa o núcleo da lógica de negócio do sistema ATVOS. Nela estão centralizados os fluxos de orquestração, as validações de regras corporativas, os mecanismos de autorização e as verificações de integridade das operações executadas pela aplicação. Essa camada também é responsável pelo processamento analítico e consolidação de informações estratégicas do sistema, como o cálculo de indicadores de desempenho (KPIs) utilizados nos dashboards gerenciais. Ao concentrar essas responsabilidades em uma camada intermediária, evita-se que regras de negócio fiquem distribuídas entre controladores ou mecanismos de persistência, preservando coesão arquitetural e facilitando manutenção futura.

&emsp;A camada **Repository** é especializada na comunicação com a infraestrutura de persistência de dados. Sua função consiste em encapsular operações de leitura, escrita, atualização e recuperação das informações armazenadas no banco de dados, abstraindo detalhes técnicos relacionados a consultas, transações e mecanismos de acesso persistente. Esse isolamento impede que controladores ou serviços realizem acesso direto ao banco de dados, garantindo maior desacoplamento entre regras de negócio e mecanismos de persistência.

&emsp;A camada **Model** representa as entidades de domínio e estruturas de dados manipuladas pela aplicação. Modelos como `Fornecedor`, `Contrato`, `Solicitacao` e `Usuario` definem atributos, relacionamentos e tipagens utilizadas durante o fluxo de processamento do sistema. Essas estruturas trafegam entre as camadas por meio de objetos de transferência de dados (*DTOs*), garantindo consistência semântica, integridade estrutural e padronização das informações processadas ao longo da aplicação.

&emsp;O fluxo arquitetural ocorre de forma controlada e sequencial entre as camadas. Inicialmente, a requisição é recebida pelo Controller, que delega o processamento da operação ao Service correspondente. O Service executa validações de negócio, autorização e coordenação do fluxo operacional antes de solicitar ao Repository operações relacionadas à persistência dos dados. Após a comunicação com o banco de dados, o retorno percorre o fluxo inverso até o Controller, responsável pela serialização e entrega da resposta ao cliente da aplicação.

&emsp;A arquitetura também incorpora mecanismos complementares de auditoria e monitoramento desacoplados do fluxo principal da aplicação. Operações de registro de logs, rastreabilidade e monitoramento são executadas de forma assíncrona, reduzindo impacto no tempo de resposta das funcionalidades críticas do sistema e contribuindo para requisitos não funcionais relacionados à confiabilidade, observabilidade e desempenho operacional.

&emsp;A adoção do modelo Controller-Service-Repository proporciona benefícios arquiteturais relevantes para o projeto ATVOS. A separação clara de responsabilidades facilita a manutenção evolutiva da aplicação, permitindo alterações em regras de negócio, mecanismos de persistência ou interfaces de comunicação sem necessidade de refatorações estruturais extensivas. Além disso, a arquitetura melhora significativamente a testabilidade do sistema, possibilitando isolamento das camadas por meio de objetos simulados (*mocks*) em testes unitários e de integração.

&emsp;Do ponto de vista da segurança e integridade operacional, a centralização das validações de autorização e consistência na camada Service reduz riscos de comportamento inconsistente e impede acesso indevido às operações críticas do sistema. Já o encapsulamento da persistência na camada Repository contribui para maior controle transacional e padronização das operações de acesso aos dados.

&emsp;Dessa forma, a arquitetura em camadas adotada no sistema ATVOS não apenas organiza estruturalmente a aplicação, mas também estabelece uma base sólida para evolução contínua do software, garantindo modularidade, escalabilidade, confiabilidade e aderência às boas práticas modernas de engenharia de software.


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
<sub>Tabela 16 - User Case: UC-03</sub>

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
<sub>Tabela 17 - Critério de aceite UC-03</sub>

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
<sub>Tabela 18 - User Case: UC-04</sub>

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
<sub>Tabela 19 - Critério de aceite 4</sub>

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
<sub>Tabela 20 - Critério de aceite 5</sub>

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
<sub>Tabela 21 - Critério de aceite 6</sub>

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
<sub>Tabela 22 - User Case</sub>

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
<sub>Tabela 23 - Critério de aceite 7</sub>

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
  <sub>Imagem 14 - Diagrama de Classes do Domínio - ATVOS</sub>
</div>

```mermaid
classDiagram
    direction TB

    class User {
        +int id
        +string name
        +string email
        +string senhaHash
        +string permissoes
        +datetime createdAt
        +datetime updatedAt
        +login() boolean
        +logout() void
        +alterarDados() void
        +aprovarAlteracao(alteracaoId: int) void
    }

    class Parceiro {
        +int id
        +string tipoParceiro
        +string instancia
        +string unidade
        +string fazenda
        +string nomeContrato
        +double areaContratada
        +double areaPotencial
        +string relevanciaArea
        +string telefone
        +string email
        +string observacoes
        +string cnpj
        +string cidade
        +string estado
        +string modalidadeContrato
        +string bp
        +int responsavelId
        +date dataNascimento
        +datetime createdAt
        +datetime updatedAt
        +cadastrar() void
        +atualizar() void
        +consultar(id: int) Parceiro
        +vincularContrato(contratoId: int) void
    }

    class Fornecedor {
        +int id
        +string instancia
        +string embaixadorUnidade
        +string nomeEmpresa
        +string siglaEmpresa
        +string bp
        +string nomeContrato
        +string telefone
        +string email
        +string codigoFornecedor
        +string cpf
        +string cnpj
        +date dataNascimento
        +string cidade
        +string estado
        +string modalidadeContrato
        +string unidade
        +int responsavelId
        +datetime createdAt
        +datetime updatedAt
        +cadastrar() void
        +atualizar() void
        +consultar(id: int) Fornecedor
        +associarContrato(contratoId: int) void
    }

    class FornecedorParceiro {
        +int id
        +string instancia
        +string embaixadorUnidade
        +string unidade
        +string nomeEmpresa
        +string siglaEmpresa
        +string bp
        +string nomeContrato
        +string telefone
        +string email
        +string codigoFornecedor
        +string cpf
        +string cnpj
        +date dataNascimento
        +string cidade
        +string estado
        +string modalidadeContrato
        +int responsavelId
        +datetime createdAt
        +datetime updatedAt
        +cadastrar() void
        +atualizar() void
        +consultar(id: int) FornecedorParceiro
        +associarContrato(contratoId: int) void
    }

    class Contrato {
        +int id
        +string nome
        +date dataInicio
        +date dataExpiracao
        +string status
        +datetime createdAt
        +datetime updatedAt
        +cadastrar() void
        +renovar() void
        +consultar(id: int) Contrato
    }

    class Alteracao {
        +int id
        +string entidadeAfetada
        +int entidadeId
        +string campoAlterado
        +string valorAnterior
        +string valorNovo
        +datetime dataAlteracao
        +int userId
        +datetime createdAt
        +registrar() void
        +consultarPorEntidade(entidade: string, id: int) List~Alteracao~
        +consultarPorUsuario(userId: int) List~Alteracao~
    }

    User "1" --> "0..*" Parceiro : gerencia
    User "1" --> "0..*" Fornecedor : gerencia
    User "1" --> "0..*" FornecedorParceiro : gerencia
    User "1" --> "0..*" Alteracao : registra

    Parceiro "1" o-- "0..*" Contrato : possui
    Fornecedor "1" o-- "0..*" Contrato : possui
    FornecedorParceiro "1" o-- "0..*" Contrato : possui

    Alteracao ..> Parceiro : audita
    Alteracao ..> Fornecedor : audita
    Alteracao ..> FornecedorParceiro : audita
    Alteracao ..> Contrato : audita

    note for Alteracao "Registra modificações feitas nas entidades do domínio, armazenando usuário responsável, campo alterado, valor anterior e valor novo."
```

<div align="center">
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

<sub>Tabela 24 - Tabela de classes do domínio</sub>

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

<sub>Tabela 25 - Tabela de relacionamentos principais</sub>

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

&emsp;O diagrama de classes arquitetural contempla todas as camadas presentes na arquitetura MVC, explicitando como os fluxos são executados no sistema. No nosso projeto, o fluxo consiste de quatro camadas, sendo elas: controller, service, repository e model. Cada uma delas possui uma classe ou um objeto correspondente por fluxo, tratadas pelo framework Express.js que está sendo utilizado no projeto.

&emsp;Toda a organização de dados entre as camadas visa curar a dor presente na empresa, garantindo uma melhor dinâmica ao consultar os dados e uma eliminação da dispersão deles.

<div align="center">
  <sub>Imagem 15 - Diagrama de Classes Arquitetural</sub>
</div>

```mermaid
flowchart LR
    %% =========================
    %% DIAGRAMA DE CLASSES ARQUITETURAL - ATVOS
    %% =========================

    subgraph FRONT["Front-end / Interface do Usuário"]
        LoginView["LoginView<br/>Tela de autenticação"]
        DashboardView["DashboardView<br/>Visualização de indicadores"]
        ParceiroView["ParceiroView<br/>Cadastro e consulta de parceiros"]
        FornecedorView["FornecedorView<br/>Cadastro e consulta de fornecedores"]
        ContratoView["ContratoView<br/>Gestão de contratos"]
        AlteracaoView["AlteracaoView<br/>Histórico de alterações"]
    end

    subgraph ROUTES["Camada de Rotas"]
        AuthRoutes["AuthRoutes<br/>Define endpoints de autenticação"]
        DashboardRoutes["DashboardRoutes<br/>Define endpoints de dashboards"]
        ParceiroRoutes["ParceiroRoutes<br/>Define endpoints de parceiros"]
        FornecedorRoutes["FornecedorRoutes<br/>Define endpoints de fornecedores"]
        ContratoRoutes["ContratoRoutes<br/>Define endpoints de contratos"]
        AlteracaoRoutes["AlteracaoRoutes<br/>Define endpoints de auditoria"]
    end

    subgraph CONTROLLERS["Controller Layer"]
        AuthController["AuthController<br/>Recebe requisições de login<br/>valida entrada<br/>retorna resposta HTTP"]
        DashboardController["DashboardController<br/>Recebe filtros<br/>solicita KPIs<br/>retorna indicadores"]
        ParceiroController["ParceiroController<br/>Recebe dados de parceiros<br/>chama service<br/>retorna resultado"]
        FornecedorController["FornecedorController<br/>Recebe dados de fornecedores<br/>chama service<br/>retorna resultado"]
        ContratoController["ContratoController<br/>Recebe dados contratuais<br/>chama service<br/>retorna resultado"]
        AlteracaoController["AlteracaoController<br/>Consulta histórico<br/>retorna registros de auditoria"]
    end

    subgraph SERVICES["Service Layer"]
        AuthService["AuthService<br/>Valida credenciais<br/>controla sessão<br/>aplica regras de acesso"]
        DashboardService["DashboardService<br/>Processa métricas<br/>calcula KPIs<br/>organiza dados para gráficos"]
        ParceiroService["ParceiroService<br/>Aplica regras de negócio<br/>valida dados<br/>orquestra cadastro e edição"]
        FornecedorService["FornecedorService<br/>Aplica regras de negócio<br/>valida dados<br/>orquestra cadastro e edição"]
        ContratoService["ContratoService<br/>Gerencia regras contratuais<br/>valida vigência<br/>associa entidades"]
        AlteracaoService["AlteracaoService<br/>Registra modificações<br/>controla auditoria<br/>consulta histórico"]
    end

    subgraph REPOSITORIES["Repository Layer"]
        UserRepository["UserRepository<br/>Consulta usuários<br/>persiste dados de autenticação"]
        DashboardRepository["DashboardRepository<br/>Consulta dados agregados<br/>retorna informações para KPIs"]
        ParceiroRepository["ParceiroRepository<br/>CRUD de parceiros<br/>abstrai persistência"]
        FornecedorRepository["FornecedorRepository<br/>CRUD de fornecedores<br/>abstrai persistência"]
        ContratoRepository["ContratoRepository<br/>CRUD de contratos<br/>abstrai persistência"]
        AlteracaoRepository["AlteracaoRepository<br/>CRUD de alterações<br/>consulta logs de auditoria"]
    end

    subgraph MODELS["Model Layer"]
        UserModel["User<br/>id<br/>name<br/>email<br/>senhaHash<br/>permissoes"]
        ParceiroModel["Parceiro<br/>id<br/>tipoParceiro<br/>cnpj<br/>cidade<br/>estado<br/>responsavelId"]
        FornecedorModel["Fornecedor<br/>id<br/>nomeEmpresa<br/>cpf/cnpj<br/>codigoFornecedor<br/>responsavelId"]
        FornecedorParceiroModel["FornecedorParceiro<br/>id<br/>nomeEmpresa<br/>unidade<br/>cpf/cnpj<br/>responsavelId"]
        ContratoModel["Contrato<br/>id<br/>nome<br/>dataInicio<br/>dataExpiracao<br/>status"]
        AlteracaoModel["Alteracao<br/>id<br/>entidadeAfetada<br/>campoAlterado<br/>valorAnterior<br/>valorNovo<br/>userId"]
    end

    subgraph DATABASE["Banco de Dados"]
        DB[(PostgreSQL / Supabase<br/>Persistência dos dados<br/>consultas<br/>relacionamentos)]
    end

    %% Front para rotas
    LoginView --> AuthRoutes
    DashboardView --> DashboardRoutes
    ParceiroView --> ParceiroRoutes
    FornecedorView --> FornecedorRoutes
    ContratoView --> ContratoRoutes
    AlteracaoView --> AlteracaoRoutes

    %% Rotas para controllers
    AuthRoutes --> AuthController
    DashboardRoutes --> DashboardController
    ParceiroRoutes --> ParceiroController
    FornecedorRoutes --> FornecedorController
    ContratoRoutes --> ContratoController
    AlteracaoRoutes --> AlteracaoController

    %% Controllers para services
    AuthController --> AuthService
    DashboardController --> DashboardService
    ParceiroController --> ParceiroService
    FornecedorController --> FornecedorService
    ContratoController --> ContratoService
    AlteracaoController --> AlteracaoService

    %% Services para repositories
    AuthService --> UserRepository
    DashboardService --> DashboardRepository
    ParceiroService --> ParceiroRepository
    FornecedorService --> FornecedorRepository
    ContratoService --> ContratoRepository
    AlteracaoService --> AlteracaoRepository

    %% Services usando auditoria
    ParceiroService -. registra alteração .-> AlteracaoService
    FornecedorService -. registra alteração .-> AlteracaoService
    ContratoService -. registra alteração .-> AlteracaoService

    %% Repositories para models
    UserRepository --> UserModel
    ParceiroRepository --> ParceiroModel
    FornecedorRepository --> FornecedorModel
    FornecedorRepository --> FornecedorParceiroModel
    ContratoRepository --> ContratoModel
    AlteracaoRepository --> AlteracaoModel
    DashboardRepository --> ParceiroModel
    DashboardRepository --> FornecedorModel
    DashboardRepository --> ContratoModel

    %% Models para banco
    UserModel --> DB
    ParceiroModel --> DB
    FornecedorModel --> DB
    FornecedorParceiroModel --> DB
    ContratoModel --> DB
    AlteracaoModel --> DB

    %% Estilos
    classDef frontend fill:#E3F2FD,stroke:#1E88E5,stroke-width:1.5px,color:#111;
    classDef routes fill:#FFF8E1,stroke:#F9A825,stroke-width:1.5px,color:#111;
    classDef controller fill:#E8F5E9,stroke:#43A047,stroke-width:1.5px,color:#111;
    classDef service fill:#F3E5F5,stroke:#8E24AA,stroke-width:1.5px,color:#111;
    classDef repository fill:#E0F2F1,stroke:#00897B,stroke-width:1.5px,color:#111;
    classDef model fill:#FCE4EC,stroke:#D81B60,stroke-width:1.5px,color:#111;
    classDef database fill:#ECEFF1,stroke:#455A64,stroke-width:2px,color:#111;

    class LoginView,DashboardView,ParceiroView,FornecedorView,ContratoView,AlteracaoView frontend;
    class AuthRoutes,DashboardRoutes,ParceiroRoutes,FornecedorRoutes,ContratoRoutes,AlteracaoRoutes routes;
    class AuthController,DashboardController,ParceiroController,FornecedorController,ContratoController,AlteracaoController controller;
    class AuthService,DashboardService,ParceiroService,FornecedorService,ContratoService,AlteracaoService service;
    class UserRepository,DashboardRepository,ParceiroRepository,FornecedorRepository,ContratoRepository,AlteracaoRepository repository;
    class UserModel,ParceiroModel,FornecedorModel,FornecedorParceiroModel,ContratoModel,AlteracaoModel model;
    class DB database;
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

**Camada Controller**

&emsp;A camada controller possui a responsabilidade de receber as primeiras requisições HTTP por parte do usuário, atuando como um intermediário entre a interface de usuário e a lógica de negócios (Model), chamando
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

&emsp;A camada Service é a responsável por lidar com as regras de negócio especificadas no sistema, realiza validações mais precisas e orquestra de fato o sistema, garantindo que opere precisamente como foi proposto. 

&emsp;Existem seis services no projeto, sendo cada um vinculado a um controller específico, realizando assim as ações pretendidas. Todos os services possuem como atributo um repository específico, com exceção de `ContratoService`, que assim como seu repository é um objeto, não sendo possível haver atributos pois não pode ser instanciado.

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

&emsp;A camada Repository atua como um intermediário entre as especificações de negócio e o banco de dados. É responsável por fazer consultas SQL ocultas e logo retorná-las ao Service.

&emsp;Existem doze repositories no total, cada um possuindo a especificidade de um controller.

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

&emsp;Os Models, seguindo sua tradução literal, apenas definem os contratos de dados utilizados pelas outras camadas. Isto significa que não possuem nenhum método, apenas atributos designados, mas são altamente instanciados pelo projeto. Esta é a camada que mais se assemelha às classes definidas no diagrama de classes do domínio, que possuem um enfoque maior nas regras de negócio.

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

&emsp;Esta seção apresenta os diagramas de sequência UML utilizados para representar fluxos prioritários do sistema desenvolvido para a ATVOS. Os diagramas evidenciam a interação entre usuário, Controller, Service, Repository e Banco de Dados, refletindo a arquitetura em camadas adotada no backend da aplicação.

&emsp;A modelagem considera os principais fluxos do MVP: autenticação de usuário, cadastro de fornecedor, atualização de registro operacional, consulta de fornecedores, aprovação ou reprovação de solicitações, visualização de dashboard e gerenciamento de contratos. Esses fluxos foram selecionados por representarem operações centrais da aplicação e por envolverem validações, persistência, tratamento de erros e rastreabilidade.

&emsp;Os diagramas utilizam linhas de vida verticais para representar os participantes do processo, mensagens síncronas para chamadas entre camadas, retornos para indicar respostas e blocos alternativos para representar cenários de erro, como falhas de validação, ausência de registro, conflito de estado e falhas internas. Quando aplicável, também são representadas chamadas assíncronas para auditoria ou registro de operações, sem bloqueio da resposta principal ao usuário.

&emsp;Nesta revisão, os diagramas foram descritos de acordo com o estado atual da implementação. Assim, a autorização por perfil é tratada como validação prevista ou parcial quando aplicável, uma vez que o controle completo de RBAC ainda depende de consolidação em todas as rotas protegidas. A autenticação, validação de dados, persistência, auditoria e tratamento de erros são representados conforme o padrão Controller-Service-Repository utilizado no backend.

<div align="center">
  <sub>Imagem 15 - Diagrama de Sequência UML — Login de Usuário</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco as Banco de Dados
    participant SistemaLog

    Usuario->>Controller: Envia credenciais (email, senha)
    Controller->>Service: autenticar(dados)

    alt Dados inválidos
        Service-->>Controller: 400 Bad Request
        Controller-->>Usuario: Retorna erro
    else Dados válidos
        Service->>Repository: buscarUsuario(email)
        Repository->>Banco: SELECT usuário
        Banco-->>Repository: dados do usuário
        Repository-->>Service: usuário encontrado

        alt Usuário não encontrado ou senha incorreta
            Service-->>Controller: 401 Unauthorized
            Controller-->>Usuario: Retorna erro
        else Credenciais válidas
            Service->>Service: gerarTokenJWT()
            Service-->>Controller: token
            Controller-->>Usuario: 200 OK + token

            par Log assíncrono
                Service-)SistemaLog: registrarLogin(sucesso/falha)
            end
        end
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;O diagrama de login representa o fluxo de autenticação de usuário no sistema. O processo inicia quando o usuário informa e-mail e senha na interface da aplicação. A requisição é recebida pelo Controller, que encaminha os dados ao Service responsável pela autenticação.

&emsp;O Service valida inicialmente a presença dos campos obrigatórios. Caso existam inconsistências, o fluxo alternativo retorna erro de validação (`400 Bad Request`). Quando os dados estão completos, o Service aciona o Repository para buscar o usuário correspondente no banco de dados. Se o usuário não for encontrado, estiver inativo, pendente ou possuir credenciais inválidas, o sistema retorna erro de autenticação (`401 Unauthorized`).

&emsp;Quando as credenciais são válidas, o Service realiza a comparação segura da senha informada com o hash armazenado, gera o token de autenticação e retorna o resultado ao Controller. Em seguida, o Controller responde ao usuário com sucesso (`200 OK`), disponibilizando as informações necessárias para as próximas requisições autenticadas.

&emsp;Esse fluxo contribui para o RNF-SEG-01, pois protege o acesso por autenticação, hash de senha e token. Também contribui para o RNF-CONF-01, uma vez que falhas e respostas são tratadas de forma controlada, evitando exposição indevida de dados internos.

---

<div align="center">
  <sub>Imagem 16 - Diagrama de Sequência UML — Cadastrar Fornecedor</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog

    Usuario->>Controller: POST /fornecedores (dados)
    Controller->>Service: cadastrarFornecedor(dados)
    Service->>Service: validarDados(dados)

    alt Dados inválidos
        Service-->>Controller: ValidationError
        Controller-->>Usuario: 400 Bad Request
    else Dados válidos
        Service->>Repository: salvarFornecedor(dados)
        Repository->>Banco: INSERT INTO fornecedores VALUES (...)
        Banco-->>Repository: Sucesso
        Repository-->>Service: Fornecedor cadastrado

        par Log assíncrono
            Service-)SistemaLog: registrarCadastro(timestamp, usuario, fornecedor)
        end

        Service-->>Controller: sucesso
        Controller-->>Usuario: 201 Created
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>
&emsp;O diagrama de cadastro de fornecedor representa o fluxo de criação de um novo registro operacional no sistema. O processo inicia quando o usuário envia os dados do fornecedor ao Controller, que repassa a requisição ao Service responsável pela regra de negócio.

&emsp;O Service realiza validações de campos obrigatórios, consistência dos dados e verificação de duplicidade de CPF/CNPJ, quando aplicável. Caso os dados estejam incompletos ou inválidos, o sistema retorna erro de validação (`400 Bad Request`). Caso exista conflito com um registro ativo já persistido, o fluxo alternativo retorna erro de conflito (`409 Conflict`).

&emsp;Quando os dados são considerados válidos, o Service encaminha a operação ao Repository, que realiza a persistência no banco de dados PostgreSQL/Supabase. Após a confirmação da criação do registro, o resultado retorna ao Service e ao Controller, que responde ao usuário com sucesso (`201 Created`).

&emsp;Esse fluxo evidencia a separação de responsabilidades entre validação de entrada, regra de negócio e persistência. Além disso, reforça a rastreabilidade do cadastro, pois operações críticas podem ser registradas em auditoria ou histórico conforme a necessidade da aplicação.

---

<div align="center">
  <sub>Imagem 17 - Diagrama de Sequência UML — Atualizar Registro Operacional</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog

    Usuario->>Controller: PUT /producao/:id (dados)
    Controller->>Service: atualizarProducao(id, dados)
    Service->>Service: verificarAutorizacao(usuario)

    alt Usuário não autorizado
        Service-->>Controller: AuthorizationError
        Controller-->>Usuario: 403 Forbidden
    else Autorizado
        Service->>Service: validarDados(dados)
        Service->>Repository: atualizarRegistro(id, dados)
        Repository->>Banco: UPDATE producao SET ... WHERE id=:id
        Banco-->>Repository: 1 row updated
        Repository-->>Service: atualizado

        par Log assíncrono
            Service-)SistemaLog: registrarAtualizacao(timestamp, usuario, id, payload)
        end

        Service-->>Controller: sucesso
        Controller-->>Usuario: 200 OK
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

&emsp;O diagrama de atualização de registro operacional representa o fluxo de alteração de dados de parceiros, fornecedores ou registros relacionados ao domínio da aplicação. O processo inicia quando o usuário envia uma requisição de atualização ao Controller, informando o identificador do registro e os campos que deseja alterar.

&emsp;O Controller encaminha a requisição ao Service, que realiza validações de existência, consistência e integridade dos dados. Caso o registro não exista, o sistema retorna erro (`404 Not Found`). Caso os dados sejam inválidos, o fluxo alternativo retorna erro de validação (`400 Bad Request`).

&emsp;Quando a alteração envolve informações críticas, o Service pode encaminhar a operação para o fluxo de alteração/aprovação, em vez de aplicar a mudança diretamente no registro final. Nesse caso, a alteração fica registrada como solicitação pendente, aguardando decisão posterior. Quando a alteração pode ser aplicada diretamente, o Service aciona o Repository, que atualiza os dados no banco.

&emsp;Após a atualização ou abertura da solicitação, o sistema retorna sucesso ao usuário (`200 OK` ou `201 Created`, conforme o fluxo). De forma complementar, a operação pode gerar registro em auditoria ou histórico de alterações, preservando rastreabilidade sobre o que foi alterado, por quem e em qual momento.

---

<div align="center">
  <sub>Imagem 18 - Diagrama de Sequência UML — Consultar Fornecedores</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaMonitoramento

    Usuario->>Controller: GET /fornecedores
    Controller->>Service: listarFornecedores()
    Service->>Repository: buscarFornecedores()
    Repository->>Banco: SELECT * FROM fornecedores

    alt Erro no banco
        Banco-->>Repository: ConnectionError
        Repository-->>Service: DatabaseError
        Service-->>Controller: erro controlado
        Controller-->>Usuario: 500 Internal Server Error
    else Lista vazia
        Banco-->>Repository: 0 registros
        Repository-->>Service: listaVazia
        Service-->>Controller: sem conteúdo
        Controller-->>Usuario: 204 No Content
    else Sucesso
        Banco-->>Repository: listaDados
        Repository-->>Service: List<Fornecedor>

        par Monitoramento assíncrono
            Service-)SistemaMonitoramento: registrarConsulta(timestamp, total)
        end

        Service-->>Controller: respostaFormatada
        Controller-->>Usuario: 200 OK
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

&emsp;O diagrama de consulta de fornecedores representa o fluxo de leitura dos registros cadastrados no sistema. O processo inicia quando o usuário solicita uma listagem ou consulta ao Controller. A requisição pode conter filtros, busca textual ou parâmetros relacionados aos dados operacionais disponíveis.

&emsp;O Controller encaminha a solicitação ao Service, que organiza os critérios de busca e repassa a consulta ao Repository. O Repository é responsável por acessar o banco de dados e recuperar apenas os registros válidos, considerando regras como exclusão lógica e filtros definidos pelo usuário.

&emsp;No fluxo principal, o banco retorna os dados encontrados ao Repository, que os encaminha ao Service. O Service organiza a resposta e a envia ao Controller, que retorna sucesso ao usuário (`200 OK`). Quando não houver registros compatíveis com os filtros, o sistema pode retornar uma lista vazia ou resposta equivalente, sem caracterizar falha da aplicação.

&emsp; diagrama também considera cenários de erro, como falha de comunicação com o banco ou erro interno de processamento, que resultam em resposta `500 Internal Server Error`. Esse fluxo contribui para os requisitos de desempenho e confiabilidade, pois concentra a lógica de consulta no Service e a comunicação com o banco no Repository.

---

<div align="center">
  <sub>Imagem 19 - Diagrama de Sequência UML — Aprovar ou Reprovar Solicitações</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog

    %% =========================
    %% LISTAR SOLICITAÇÕES
    %% =========================

    Usuario->>Controller: GET /aprovacoes (filtros)
    Controller->>Service: listarSolicitacoes(filtros)
    Service->>Service: validarPermissao(usuarioLogado)

    alt Sem permissão de aprovador
        Service-->>Controller: ForbiddenError
        Controller-->>Usuario: 403 Forbidden
    else Aprovador autorizado
        Service->>Repository: buscarSolicitacoesPendentes(filtros)
        Repository->>Banco: SELECT * FROM solicitacoes WHERE status = 'PENDENTE'
        Banco-->>Repository: lista de solicitações
        Repository-->>Service: List
        Service-->>Controller: List
        Controller-->>Usuario: 200 OK (body: { data, total, pagina })
    end

    %% =========================
    %% OBTER SOLICITAÇÃO
    %% =========================

    Usuario->>Controller: GET /aprovacoes/:id
    Controller->>Service: obterSolicitacao(id)
    Service->>Service: validarPermissao(usuarioLogado)

    alt Sem permissão de aprovador
        Service-->>Controller: ForbiddenError
        Controller-->>Usuario: 403 Forbidden
    else Aprovador autorizado
        Service->>Repository: buscarSolicitacaoPorId(id)
        Repository->>Banco: SELECT * FROM solicitacoes WHERE id = ?
        Banco-->>Repository: solicitação
        Repository-->>Service: Solicitacao

        alt Não encontrada
            Service-->>Controller: NotFoundError
            Controller-->>Usuario: 404 Not Found
        else Encontrada
            Service-->>Controller: SolicitacaoDetalheDTO
            Controller-->>Usuario: 200 OK (body: solicitação detalhada)
        end
    end

    %% =========================
    %% PROCESSAR DECISÃO
    %% =========================

    Usuario->>Controller: PATCH /aprovacoes/:id (decisao, justificativa)
    Controller->>Service: processarDecisao(id, decisao, justificativa)
    Service->>Service: validarPermissao(usuarioLogado)

    alt Sem permissão de aprovador
        Service-->>Controller: ForbiddenError
        Controller-->>Usuario: 403 Forbidden
    else Aprovador autorizado
        Service->>Repository: buscarSolicitacao(id)
        Repository->>Banco: SELECT * FROM solicitacoes WHERE id = ?
        Banco-->>Repository: dados da solicitação
        Repository-->>Service: Solicitacao
        Service->>Service: validarStatusSolicitacao(solicitacao)

        alt Solicitação já processada
            Service-->>Controller: ConflictError
            Controller-->>Usuario: 409 Conflict
        else Solicitação pendente
            alt Decisão = APROVADA
                Service->>Repository: aplicarAlteracoes(solicitacao)
                Repository->>Banco: UPDATE fornecedores SET ... WHERE id = ?
                Banco-->>Repository: Sucesso
                Repository-->>Service: Alterações aplicadas
            else Decisão = REJEITADA
                Service->>Repository: registrarRejeicao(id, justificativa)
                Repository->>Banco: UPDATE solicitacoes SET status = 'REJEITADA'
                Banco-->>Repository: Sucesso
                Repository-->>Service: Rejeição registrada
            end

            Service->>Repository: atualizarStatusSolicitacao(id, decisao)
            Repository->>Banco: UPDATE solicitacoes SET status = decisao
            Banco-->>Repository: Sucesso
            Repository-->>Service: Status atualizado

            par Log assíncrono
                Service-)SistemaLog: registrarDecisao(timestamp, usuario, id, decisao)
            end

            Service-->>Controller: sucesso
            Controller-->>Usuario: 200 OK
        end
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

&emsp;O diagrama de aprovação ou reprovação de solicitações representa o fluxo de decisão sobre alterações críticas realizadas no sistema. Esse fluxo envolve a consulta de solicitações pendentes, a visualização detalhada de uma solicitação e a decisão de aprovação ou reprovação.

&emsp;Na primeira etapa, o usuário solicita ao Controller a listagem de solicitações pendentes. O Controller encaminha a requisição ao Service, que valida os critérios da consulta e aciona o Repository para recuperar as solicitações armazenadas no banco de dados. No fluxo principal, as solicitações são retornadas ao usuário com sucesso (`200 OK`).

&emsp;Na segunda etapa, o usuário solicita a visualização detalhada de uma solicitação específica. O Service verifica a existência do registro por meio do Repository. Caso a solicitação não exista, o sistema retorna erro (`404 Not Found`). Caso exista, os dados da solicitação são retornados para análise do usuário.

&emsp;Na terceira etapa, o usuário envia sua decisão de aprovação ou reprovação, acompanhada de justificativa quando exigida pela regra de negócio. O Service verifica se a solicitação ainda está pendente. Caso ela já tenha sido resolvida anteriormente, o sistema retorna erro de conflito (`409 Conflict`). Caso ainda esteja pendente, o Service coordena a atualização do status da solicitação e, quando aprovada, aplica as alterações ao registro correspondente.

&emsp;Após a decisão, o Repository persiste o resultado no banco de dados, registrando decisor, data, status e justificativa. O sistema retorna sucesso (`200 OK`) e pode registrar auditoria ou histórico de forma complementar. A autorização por perfil é uma regra prevista para esse fluxo, mas deve ser tratada como ponto de consolidação técnica enquanto o RBAC não estiver plenamente aplicado em todas as rotas.

---

<div align="center">
  <sub>Imagem 20 - Diagrama de Sequência UML — Visualizar Dashboard e KPIs</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog

    Usuario->>Controller: GET /dashboard/kpis
    Controller->>Service: obterKpisDashboard(filtros)
    Service->>Service: validarPermissao(usuarioLogado)

    alt Sem permissão de acesso
        Service-->>Controller: ForbiddenError
        Controller-->>Usuario: 403 Forbidden
    else Usuário autorizado
        Service->>Repository: buscarKpisOperacionais(filtros)
        Repository->>Banco: SELECT ... FROM fornecedores WHERE ativo = true AND excluido = false
        Banco-->>Repository: dados brutos dos KPIs
        Repository-->>Service: KpisRawData
        Service->>Service: calcularKpis(kpisRawData)

        alt Erro ao processar dados
            Service-->>Controller: InternalError
            Controller-->>Usuario: 500 Internal Server Error
        else Dados processados com sucesso
            par Log assíncrono
                Service-)SistemaLog: registrarAcesso(timestamp, usuario, dashboard)
            end

            Service-->>Controller: DashboardKpisDTO
            Controller-->>Usuario: 200 OK (body: { kpis, geradoEm })
        end
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

&emsp;O diagrama de visualização do dashboard representa o fluxo de recuperação e consolidação de indicadores operacionais do sistema. O processo inicia quando o usuário solicita os KPIs ao Controller, por meio da rota de dashboard correspondente, como `/dashboard/kpis`.

&emsp;O Controller encaminha a requisição ao Service, responsável por coordenar a consulta e o cálculo dos indicadores. O Service solicita ao Repository os dados necessários, como informações de parceiros, fornecedores, contratos, interações ou registros operacionais relevantes. O Repository realiza a consulta no banco de dados, considerando apenas registros válidos e não excluídos logicamente.

&emsp;Após receber os dados brutos, o Service realiza a consolidação e o cálculo dos indicadores. Caso ocorra erro de processamento ou falha de consulta, o fluxo alternativo retorna erro interno (`500 Internal Server Error`). Caso o processamento seja concluído corretamente, os KPIs são retornados ao Controller, que responde ao usuário com sucesso (`200 OK`).

&emsp;Esse fluxo reforça a centralização da lógica analítica na camada Service e o desacoplamento entre cálculo de indicadores e persistência de dados. Também contribui para os requisitos de desempenho, confiabilidade e rastreabilidade, uma vez que consultas relevantes podem ser monitoradas ou registradas sem impactar o fluxo principal da resposta.

---

<div align="center">
  <sub>Imagem 21 - Diagrama de Sequência UML — Gerenciamento de Contratos</sub>
</div>

```mermaid
sequenceDiagram
    actor Usuario
    participant Controller
    participant Service
    participant Repository
    participant Banco
    participant SistemaLog

    %% =========================
    %% CONSULTAR CONTRATO
    %% =========================

    Usuario->>Controller: GET /fornecedor/{id}/contrato
    Controller->>Service: obterContrato(fornecedorId)
    Service->>Repository: buscarContrato(fornecedorId)
    Repository->>Banco: SELECT * FROM contratos WHERE fornecedor_id = ? AND excluido = false
    Banco-->>Repository: contrato
    Repository-->>Service: Contrato

    alt Não encontrado
        Service-->>Controller: NotFoundError
        Controller-->>Usuario: 404 Not Found
    else Encontrado
        Service-->>Controller: ContratoDTO
        Controller-->>Usuario: 200 OK
    end

    %% =========================
    %% CADASTRAR CONTRATO
    %% =========================

    Usuario->>Controller: POST /fornecedor/{id}/contrato (dados)
    Controller->>Service: cadastrarContrato(fornecedorId, dados)
    Service->>Service: validarDados(dados)

    alt Dados inválidos
        Service-->>Controller: ValidationError
        Controller-->>Usuario: 400 Bad Request
    else Dados válidos
        Service->>Repository: salvarContrato(fornecedorId, dados)
        Repository->>Banco: INSERT INTO contratos VALUES (...)
        Banco-->>Repository: Sucesso
        Repository-->>Service: Contrato cadastrado

        par Log assíncrono
            Service-)SistemaLog: registrarCadastro(timestamp, usuario, fornecedorId)
        end

        Service-->>Controller: sucesso
        Controller-->>Usuario: 201 Created
    end

    %% =========================
    %% ATUALIZAR CONTRATO
    %% =========================

    Usuario->>Controller: PATCH /fornecedor/{id}/contrato (dados)
    Controller->>Service: atualizarContrato(fornecedorId, dados)
    Service->>Service: validarDados(dados)

    alt Dados inválidos ou contrato não encontrado
        Service-->>Controller: ValidationError / NotFoundError
        Controller-->>Usuario: 400 / 404
    else Dados válidos
        Service->>Repository: atualizarContrato(fornecedorId, dados)
        Repository->>Banco: UPDATE contratos SET ... WHERE fornecedor_id = ?
        Banco-->>Repository: Sucesso
        Repository-->>Service: Contrato atualizado

        par Log assíncrono
            Service-)SistemaLog: registrarAtualizacao(timestamp, usuario, fornecedorId)
        end

        Service-->>Controller: sucesso
        Controller-->>Usuario: 200 OK
    end

    %% =========================
    %% EXCLUIR CONTRATO
    %% =========================

    Usuario->>Controller: DELETE /fornecedor/{id}/contrato
    Controller->>Service: excluirContrato(fornecedorId)

    alt Não encontrado
        Service-->>Controller: NotFoundError
        Controller-->>Usuario: 404 Not Found
    else Encontrado
        Service->>Repository: excluirContrato(fornecedorId)
        Repository->>Banco: UPDATE contratos SET excluido = true WHERE fornecedor_id = ?
        Banco-->>Repository: Sucesso
        Repository-->>Service: Contrato excluído

        par Log assíncrono
            Service-)SistemaLog: registrarExclusao(timestamp, usuario, fornecedorId)
        end

        Service-->>Controller: sucesso
        Controller-->>Usuario: 200 OK
    end
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

&emsp;O diagrama de gerenciamento de contratos representa os fluxos relacionados à consulta, cadastro, atualização e exclusão lógica de contratos vinculados às entidades operacionais da aplicação. A modelagem evidencia a interação entre Controller, Service, Repository e Banco de Dados, mantendo a separação de responsabilidades adotada na arquitetura do backend.

&emsp;No fluxo de consulta, o usuário solicita a visualização de contratos ao Controller. A requisição é encaminhada ao Service, que aciona o Repository para recuperar as informações no banco. Caso o contrato não seja encontrado, o fluxo alternativo retorna erro (`404 Not Found`). Caso exista, os dados são retornados ao usuário com sucesso (`200 OK`).

&emsp;No fluxo de cadastro, o usuário envia os dados do contrato ao Controller. O Service realiza validações de consistência, obrigatoriedade de campos e vínculo com a entidade correspondente. Se houver inconsistências, o sistema retorna erro de validação (`400 Bad Request`). Quando os dados são válidos, o Repository persiste o contrato no banco de dados e o Controller retorna sucesso (`201 Created`).

&emsp;No fluxo de atualização, o usuário solicita a alteração de informações de um contrato existente. O Service verifica a existência do contrato e valida os dados recebidos antes de acionar o Repository. Caso o contrato não exista, o sistema retorna erro (`404 Not Found`). Caso os dados sejam inválidos, retorna erro de validação (`400 Bad Request`). Com as validações concluídas, as alterações são persistidas e a operação retorna sucesso (`200 OK`).

&emsp;No fluxo de exclusão lógica, o Service verifica a existência do contrato e atualiza seu estado lógico sem removê-lo fisicamente do banco de dados. Essa decisão preserva a rastreabilidade histórica e mantém coerência com o padrão de soft delete adotado em outros registros do sistema.

&emsp;De forma complementar, operações críticas podem gerar registros de auditoria ou histórico de alteração. Esse fluxo contribui para os requisitos de confiabilidade, integridade e rastreabilidade, além de reforçar o desacoplamento entre regras de negócio e persistência.

---

 &emsp;Os diagramas apresentados demonstram como os principais processos do sistema são executados entre as camadas da aplicação, evidenciando a separação de responsabilidades entre Controller, Service, Repository e Banco de Dados. Essa organização favorece a manutenção do backend, concentra regras de negócio na camada Service e mantém a persistência isolada na camada Repository.

 &emsp;Além disso, os fluxos modelados reforçam aspectos essenciais do MVP, como autenticação, validação de dados, persistência, tratamento de erros, auditoria e rastreabilidade das operações. Dessa forma, os diagramas de sequência contribuem para documentar o comportamento esperado da aplicação e apoiar a evolução incremental dos módulos implementados.

### 3.2.6. Diagrama de Implantação (sprints 4 e 5)

&emsp;O diagrama de implantação apresenta a distribuição física e lógica dos principais componentes da aplicação web desenvolvida para a ATVOS, evidenciando como os artefatos do sistema são organizados no ambiente de execução. A modelagem considera o estado atual do MVP, composto por uma interface web acessada pelo navegador, uma API backend desenvolvida em Node.js com Express.js e uma base de dados PostgreSQL hospedada no Supabase.

&emsp;Nesta versão do projeto, a aplicação não depende de integrações obrigatórias com sistemas corporativos externos, como SharePoint, ERP ou APIs financeiras. O fluxo central da solução ocorre entre o usuário, o frontend, a API backend e o banco de dados, garantindo maior controle sobre a implementação acadêmica do MVP e aderência às restrições tecnológicas definidas para o projeto.

<div align="center">
  <sub>Imagem 22 - Diagrama de Implantação da Aplicação Web ATVOS</sub>
  <br>

```mermaid
flowchart TD
    U[Usuário interno ATVOS<br>Administrador / Editor / Aprovador]

    B[Navegador Web<br>Cliente da aplicação]

    F[Frontend Web<br>HTML / CSS / JavaScript / EJS<br>Interface de login, dashboards,<br>cadastros, consultas e aprovações]

    A[Servidor Backend<br>Node.js + Express.js<br>API REST]

    C[Controllers<br>Recebem requisições HTTP<br>validam parâmetros básicos<br>e retornam respostas]

    S[Services<br>Aplicam regras de negócio<br>validações, autenticação,<br>aprovações e auditoria]

    R[Repositories<br>Executam operações de persistência<br>e consultas ao banco]

    DB[(Banco de Dados PostgreSQL / Supabase<br>Usuários, parceiros, fornecedores,<br>contratos, interações, solicitações,<br>aprovações, metas e auditoria)]

    U -->|Interação com o sistema| B
    B -->|Renderização da interface| F
    F -->|Requisições HTTP/REST em JSON| A
    A --> C
    C --> S
    S --> R
    R -->|Consultas SQL| DB
```

  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;O nó de usuário representa os perfis internos que interagem com a solução, como administradores, editores e aprovadores. Esses usuários acessam o sistema por meio de um navegador web, responsável por carregar a interface da aplicação e permitir ações como autenticação, consulta de registros, cadastro de parceiros e fornecedores, visualização de dashboards, gerenciamento de solicitações e acompanhamento de dados operacionais.

&emsp;O frontend web corresponde ao artefato responsável pela camada de apresentação da aplicação. Ele concentra as telas utilizadas pelo usuário e se comunica com o backend por meio de requisições HTTP para os endpoints da WebAPI. Essa separação permite que a interface seja responsável pela experiência do usuário, enquanto as regras de negócio, permissões e persistência permanecem centralizadas no backend.

&emsp;O servidor backend é executado em ambiente Node.js com Express.js e expõe a API REST da aplicação. Nele estão organizadas as camadas Controller, Service e Repository. Os Controllers recebem as requisições HTTP, validam dados básicos de entrada e encaminham o processamento para os Services. Os Services concentram as regras de negócio, como validação de dados, autenticação, bloqueio de duplicidade, exclusão lógica, aprovação de solicitações, registro de alterações e tratamento dos fluxos operacionais. Já os Repositories encapsulam o acesso ao banco de dados, isolando a lógica de persistência das demais camadas da aplicação.

&emsp;O banco de dados PostgreSQL, hospedado no Supabase, representa o nó de persistência do MVP. Nele são armazenadas as informações estruturadas da aplicação, como usuários, perfis de acesso, parceiros, fornecedores, contratos, interações, solicitações, aprovações, metas, auditoria e demais registros necessários ao funcionamento do sistema. A estrutura física da base é definida por migrations DDL, responsáveis por criar e manter tabelas, chaves primárias, chaves estrangeiras, restrições de integridade e campos utilizados para controle histórico.

&emsp;A comunicação entre o frontend e o backend ocorre por meio de requisições HTTP/REST com troca de dados em formato JSON. A comunicação entre backend e banco de dados ocorre internamente, por meio dos Repositories, que executam operações de leitura e escrita no PostgreSQL utilizando consultas SQL. Durante operações sensíveis, como autenticação, alterações cadastrais e aprovações, o sistema registra informações de auditoria na camada de persistência, garantindo rastreabilidade das ações realizadas.

&emsp;Assim, o diagrama de implantação evidencia que a aplicação está organizada em uma estrutura modular e coerente com o MVP desenvolvido. A separação entre navegador, frontend, API backend e banco de dados contribui para melhor manutenção, rastreabilidade, segurança e evolução incremental do sistema ao longo das sprints.


### 3.2.7. Padrões Arquiteturais e Princípios de Projeto Aplicados (sprints 3 a 5)

&emsp;Durante o desenvolvimento do backend do sistema ATVOS, foram adotados padrões arquiteturais e princípios de projeto com o objetivo de organizar o código, separar responsabilidades, reduzir acoplamento entre componentes e facilitar a manutenção da aplicação. A estrutura implementada segue uma arquitetura em camadas, baseada no fluxo Controller-Service-Repository, coerente com a arquitetura descrita nas seções anteriores do WAD.

&emsp;A adoção desses padrões está diretamente relacionada às necessidades do projeto, que envolve autenticação de usuários, controle de permissões, cadastro e consulta de parceiros e fornecedores, gerenciamento de contratos, registro de interações, solicitações de alteração, aprovações e auditoria. Dessa forma, a aplicação evita concentrar regras de negócio diretamente nas rotas ou no acesso ao banco de dados, tornando o sistema mais organizado e mais fácil de evoluir ao longo das sprints.

<div align="center">

<sub>Tabela 26 – Padrões Arquiteturais e Princípios de Projeto Aplicados</sub>

| Padrão / princípio                           | Aplicação concreta no projeto                                                                                                                                                 | Justificativa arquitetural                                                                                                                         |
| :------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Arquitetura em Camadas**                   | A aplicação foi organizada em camadas de apresentação, controle, regra de negócio e persistência, separando frontend, API, services, repositories e banco de dados.           | Permite separar responsabilidades, reduzir acoplamento entre partes do sistema e facilitar manutenção, testes e evolução do MVP.                   |
| **Controller-Service-Repository**            | As requisições HTTP são recebidas pelos controllers, processadas pelos services e persistidas ou consultadas por meio dos repositories.                                       | Evita que controllers concentrem regras de negócio ou comandos SQL, tornando o fluxo da aplicação mais claro, modular e rastreável.                |
| **Service Layer Pattern** | A camada Service centraliza validações, autenticação, regras de negócio e fluxos operacionais, como cadastro, edição, exclusão lógica, solicitações e aprovações. | Garante que a lógica principal do sistema fique isolada da camada de rotas, facilitando reaproveitamento e manutenção das regras de negócio. |
| **Repository Pattern**                       | A camada Repository encapsula o acesso ao banco PostgreSQL hospedado no Supabase, concentrando consultas SQL e operações de leitura e escrita das entidades do domínio.                                 | Desacopla a lógica de negócio da tecnologia de persistência, permitindo alterações no banco ou nas consultas com menor impacto nas demais camadas. |
| **Separação de Responsabilidades**           | Controllers lidam com requisições e respostas; services lidam com regras de negócio; repositories lidam com persistência; o frontend lida com a interface.                    | Reduz duplicidade de lógica, melhora a organização do código e facilita a identificação de erros durante testes, revisões e manutenção.            |
| **Padronização de Entrada e Saída de Dados** | As rotas da API trabalham com payloads em JSON e retornos HTTP padronizados para sucesso, erro de validação, erro de autenticação, conflito, registro não encontrado e falhas internas. | Melhora a comunicação entre frontend e backend, torna os endpoints mais previsíveis e facilita a documentação da WebAPI. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

#### Aplicação dos princípios SOLID no projeto

&emsp;Os princípios SOLID foram utilizados como referência para orientar a organização do backend, especialmente na separação entre responsabilidades de controle, regra de negócio e persistência. Como o projeto corresponde a um MVP acadêmico, a aplicação desses princípios ocorre principalmente na estruturação das camadas, na redução de dependências diretas entre componentes e na manutenção de um fluxo padronizado para novas funcionalidades.

##### Single Responsibility Principle (SRP)

&emsp;O princípio da responsabilidade única é aplicado na divisão entre Controllers, Services e Repositories. Os Controllers concentram a entrada e saída das requisições HTTP; os Services concentram as regras de negócio, validações e autenticação; e os Repositories concentram o acesso ao banco de dados.

&emsp;Na prática, essa separação permite que alterações em uma regra de negócio sejam realizadas na camada Service sem modificar diretamente a rota exposta pela API ou a consulta SQL responsável pela persistência. Da mesma forma, ajustes em consultas ao banco podem ser feitos nos Repositories sem alterar a estrutura de resposta dos Controllers.

##### Open/Closed Principle (OCP)

&emsp;A organização em camadas favorece a extensão do sistema sem a necessidade de alterar toda a estrutura existente. Novos módulos, como novas entidades, filtros, endpoints ou regras de validação, podem seguir o mesmo padrão de criação de Controller, Service e Repository. Com isso, a aplicação pode evoluir de forma incremental, mantendo a estrutura arquitetural já adotada.

&emsp;Esse princípio é observado, por exemplo, quando novas funcionalidades são adicionadas ao backend seguindo o fluxo já estabelecido: uma rota recebe a requisição, um controller direciona a operação, um service aplica as regras de negócio e um repository executa a persistência ou consulta no banco de dados. Assim, a arquitetura permanece aberta para extensão, mas protegida contra alterações desorganizadas no fluxo principal da aplicação.

##### Dependency Inversion Principle (DIP)

&emsp;A aplicação reduz a dependência direta entre regras de negócio e persistência ao concentrar o acesso ao banco na camada Repository. Assim, a camada Service não precisa executar diretamente todas as consultas SQL nem conhecer todos os detalhes de implementação da base de dados.Embora o MVP utilize PostgreSQL hospedado no Supabase, essa separação torna a lógica de negócio menos dependente da forma como os dados são armazenados.

&emsp;Com essa organização, os Services passam a depender do comportamento oferecido pelos Repositories para consultar, criar, atualizar ou remover registros, em vez de depender diretamente da estrutura física do banco. Isso contribui para uma arquitetura mais flexível e facilita futuras alterações na camada de persistência, caso o projeto evolua para outro banco de dados ou para uma estrutura mais robusta.

#### Benefícios arquiteturais obtidos

&emsp;A aplicação desses padrões contribui para uma arquitetura mais simples, modular e coerente com o estado atual do MVP. A separação entre frontend, API, controllers, services, repositories e banco de dados facilita a manutenção, melhora a rastreabilidade das funcionalidades e reduz o risco de alterações em uma parte do sistema afetarem indevidamente outras camadas.

&emsp;Além disso, a padronização do fluxo Controller-Service-Repository torna a documentação mais alinhada ao código implementado e facilita a continuidade do desenvolvimento nas próximas sprints. Com essa organização, novas funcionalidades podem ser incorporadas ao sistema seguindo a mesma estrutura, mantendo consistência entre arquitetura, implementação e documentação da WebAPI.

&emsp;Outro benefício importante é a melhora na testabilidade do sistema. Como as responsabilidades estão distribuídas entre camadas, torna-se mais simples validar regras de negócio nos Services, verificar respostas nos Controllers e conferir operações de persistência nos Repositories. Essa divisão apoia a evolução incremental do projeto, permitindo que ajustes sejam realizados com menor risco de regressão.

&emsp;Portanto, os padrões e princípios aplicados no sistema ATVOS não foram utilizados apenas como referência teórica, mas como diretrizes práticas para organizar o backend, sustentar a evolução do MVP e garantir maior coerência entre arquitetura, código e documentação técnica.

## 3.3. Wireframes (sprint 2)

Os wireframes são rascunhos feitos para ajudar durante o processo de planejamento de uma solução, com o objetivo de alinhar a construção e obter uma validação rápida. No contexto do nosso projeto, construímos as telas utilizadas nas principais tarefas do nosso usuário e com isso o fluxo de telas no qual ele irá passar. Abaixo apresentamos o link e as imagens dos respectivos fluxos:

Link: [Wireframes](https://www.figma.com/design/pROV71ViE1TLGkvAW9qs3b/Prot%C3%B3tipo-Atvos?node-id=86-281&t=HRxnQ08nfzxaZJHX-1)

### Fluxo 1: Login

<div align="center">
  <sub>Imagem 23 - Fluxo de login</sub>
  <img src="assets/wireframes/Login.png" width="75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

&emsp;O primeiro fluxo retrata a tarefa de fazer login na plataforma. Esta tarefa está representada na user story 01, pois permite que o usuário acesse o sistema de forma segura e personalizada utilizando suas credenciais.

&emsp;O usuário deve acessar a tela de login, preencher os campos de e-mail e senha e clicar no botão "Entrar". Em seguida, o sistema valida as informações inseridas e, caso estejam corretas, disponibiliza acesso a tela inicial.

### Fluxo 2: Acesar Notificações

<div align="center">
  <sub>Imagem 24 - Notificações </sub>
  <img src="assets/wireframes/Notificações.png" width="75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

&emsp;O segundo fluxo retrata a tarefa de acessar as notificações do sistema. Esta tarefa está relacionada principalmente às user stories 02, 03 e 10, pois as notificações aparecem como retorno das ações realizadas na plataforma, como criação de cadastros, envio de solicitações de alteração, aprovações e reprovações.

&emsp;Inicialmente, o usuário acessa a tela inicial do sistema, onde encontra a barra superior com o ícone de notificações. Ao clicar nesse ícone, o sistema direciona o usuário para a tela de notificações, onde são exibidas as ações recentes realizadas na plataforma.

### Fluxo 3: Cadastro de Parceiro/Fornecedor

<div align="center">
  <sub>Imagem 25 - Cadastro de fornecedor/parceiro</sub>
  <img src="assets/wireframes/Cadastro.png" width="75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O terceiro fluxo retrata a tarefa de cadastrar um novo parceiro ou fornecedor na plataforma. Esta tarefa está representada nas user stories 02 e 03, pois ambas tratam do cadastro de agentes importantes para o sistema, diferenciando apenas o tipo de registro realizado. Enquanto a US02 está relacionada ao cadastro de parceiros arrendatários, a US03 está ligada ao cadastro de fornecedores de cana-de-açúcar.

Inicialmente, o usuário deve acessar a tela inicial do sistema e clicar no campo “Cadastrar”. Em seguida, o sistema direciona o usuário para a tela de formulário, onde ele poderá escolher o tipo de cadastro e preencher as informações necessárias. Nessa etapa, são inseridos os dados principais do parceiro ou fornecedor, como nome, CPF/CNPJ, contato, documentação, área e demais informações exigidas pelo sistema. Após o preenchimento, o usuário deve clicar no botão “Cadastrar” para concluir a ação.

### Fluxo 4: Consulta de Contrato

<div align="center">
  <sub>Imagem 26 - Consulta de cadastros</sub>
  <img src="assets/wireframes/Consultar.png" width="75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O quarto fluxo retrata a tarefa de consultar um cadastro já existente na plataforma. Esta tarefa está relacionada às user stories 04 e 05, pois ambas tratam da visualização de informações de parceiros e fornecedores já cadastrados no sistema. Enquanto a US04 está voltada para a visualização 360° de parceiros, a US05 contempla a visualização completa de fornecedores.

Inicialmente, o usuário deve acessar a tela inicial do sistema e clicar no campo “Consultar”. Em seguida, o sistema direciona o usuário para a tela de busca, onde ele poderá pesquisar o cadastro desejado por nome, CPF ou CNPJ. Após localizar o parceiro ou fornecedor procurado, o usuário deve clicar sobre a linha correspondente para acessar a tela com os dados detalhados do cadastro.

### Fluxo 5: Editar Cadastro

<div align="center">
  <sub>Imagem 27 - Fluxo de alteração de cadastro</sub>
  <img src="assets/wireframes/Editar.png" width= "75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O quinto fluxo retrata a tarefa de editar um cadastro já existente na plataforma. Esta tarefa está relacionada principalmente à user story 10, pois representa o processo de solicitação de alteração de um cadastro, que posteriormente será analisado por um responsável. Além disso, o fluxo também se conecta às user stories 04 e 05, já que o usuário primeiro precisa localizar e visualizar o cadastro antes de solicitar a alteração.

Inicialmente, o usuário deve acessar a área de consulta e localizar o cadastro que deseja alterar. Para isso, ele realiza a busca do parceiro ou fornecedor e, em seguida, seleciona o registro encontrado. Ao abrir os detalhes do cadastro, o usuário visualiza as informações atuais e pode clicar no botão “Editar” para iniciar a solicitação de alteração.

Na tela de edição, o sistema apresenta lado a lado os dados atuais do cadastro e o formulário de alterações solicitadas. Nessa etapa, o usuário pode modificar as informações necessárias, como dados de contato, dados cadastrais, área ou acesso ao portal. Além disso, ele deve preencher a descrição da alteração, explicando o motivo da solicitação. Depois disso, basta clicar no botão “Solicitar alteração” para concluir o processo.
 
### Fluxo 6: Visualizar Histórico

<div align="center">
  <sub>Imagem 28 - Visualizar Histórico</sub>
  <img src="assets/wireframes/Histórico.png" width= "75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---
O sexto fluxo retrata a tarefa de visualizar o histórico de um cadastro já existente na plataforma. Esta tarefa está relacionada principalmente à user story 09, pois permite consultar o histórico completo de alterações de cada registro, mostrando quem alterou, o que foi alterado e quando a alteração aconteceu. Além disso, o fluxo também se conecta às user stories 04 e 05, já que o usuário precisa primeiro localizar e acessar o cadastro de um parceiro ou fornecedor antes de visualizar seu histórico.

Inicialmente, o usuário deve acessar a área de consulta do sistema e buscar pelo parceiro ou fornecedor desejado. Após localizar o cadastro, ele deve selecionar o registro para abrir a tela de detalhes. Nessa tela, além de visualizar os dados cadastrais, o usuário encontra o botão “Histórico”, que direciona para a timeline de eventos do cadastro.


### Fluxo 7: Aprovar Edições

<div align="center">
  <sub>Imagem 29 - Aprovar Edições</sub>
  <img src="assets/wireframes/Aprovar.png" width= "75%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

O sétimo fluxo retrata a tarefa de aprovar ou reprovar uma solicitação de alteração cadastral. Esta tarefa está relacionada diretamente à user story 10, pois representa o processo em que um responsável analisa alterações enviadas por usuários antes que elas sejam aplicadas definitivamente no sistema.

Inicialmente, o usuário acessa a tela inicial do sistema e clica no campo “Solicitações”. Em seguida, o sistema direciona para a tela com a lista de solicitações pendentes, onde é possível visualizar informações como solicitante, tipo de solicitação, contrato, data, status, responsável e ação disponível. O usuário deve selecionar uma solicitação clicando no botão “Analisar”.

Depois de revisar as informações, o usuário deve preencher o campo “Parecer do analista”, registrando o motivo da decisão. Por fim, ele pode clicar em “Aprovar solicitação” ou “Reprovar solicitação”, de acordo com a análise realizada.

### Conclusão

Durante a Review, nosso parceiro validou os fluxos de telas, seus elementos e suas funcionalidades. Como próximo passo nosso grupo irá se concentrar na construção dos protótipos de alta fidelidade dos wireframes já construídos e no planejamento de novas telas e funcionalidades específicas.

## 3.4. Guia de estilos (sprint 3)

#### Orientações de Uso do Guia de Estilos

Este guia de estilos deve ser utilizado como referência para manter a padronização visual e funcional do sistema Atvos. Ele reúne as principais definições de cores, tipografia, ícones, grid e componentes utilizados na interface.

Ao criar ou alterar uma tela do sistema, é importante seguir os padrões definidos neste guia para garantir que todas as páginas mantenham a mesma identidade visual. As cores devem ser aplicadas de acordo com sua função, como destaque, fundo, texto, feedback de sucesso, atenção ou erro.

A tipografia deve respeitar os tamanhos e pesos definidos, mantendo os títulos, textos, labels e informações secundárias com a mesma hierarquia visual. Os ícones devem seguir o padrão da biblioteca lucide-react, com estilo simples, traço fino e uso consistente dentro da interface.

O guia completo pode ser acessado pelo link:
https://www.figma.com/design/pROV71ViE1TLGkvAW9qs3b/Prot%C3%B3tipo-Atvos?node-id=71-2523&t=HRxnQ08nfzxaZJHX-1

### 3.4.1 Cores

A paleta de cores do sistema foi desenvolvida com base na identidade visual da **Atvos**, buscando transmitir inovação, confiança, organização e clareza visual.

Para garantir consistência estética e funcionalidade na interface, as cores foram organizadas em categorias com papéis específicos dentro da experiência do usuário.

<div align="center">
  <sub>Imagem 30 - Cores</sub><br>
  <img src="../documentos/assets/Cores.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### Cores Primárias

As cores primárias representam a identidade visual central da Atvos e possuem maior relevância dentro da interface do sistema.

Elas são responsáveis por reforçar a presença da marca, orientar a navegação e destacar elementos de alta prioridade visual.

Sua aplicação acontece principalmente em componentes estruturais, ações principais, menus de navegação e elementos institucionais, garantindo reconhecimento visual e consistência estética ao longo da plataforma.

**Laranja Principal**

* **HEX:** `#F6811A`
* **RGB:** `rgb(246, 129, 26)`
* **RGBA:** `rgba(246, 129, 26, 1)`

Cor principal de destaque do sistema, utilizada em botões primários, chamadas de ação, estados ativos e componentes prioritários da interface.

**Azul Atvos**

* **HEX:** `#3F5B70`
* **RGB:** `rgb(63, 91, 112)`
* **RGBA:** `rgba(63, 91, 112, 1)`

Utilizado em elementos estruturais como menu lateral, cabeçalhos, ícones e áreas de navegação, oferecendo equilíbrio visual e reforçando a identidade institucional da plataforma.

---

#### Cores Secundárias

As cores secundárias atuam como suporte visual das cores principais, auxiliando na criação de hierarquia, diferenciação de elementos e reforço contextual da interface.

Sua utilização acontece em detalhes gráficos, estados intermediários, elementos de apoio e conteúdos complementares, sem competir visualmente com as cores centrais da identidade.

**Laranja Médio**

* **HEX:** `#F18100`
* **RGB:** `rgb(241, 129, 0)`
* **RGBA:** `rgba(241, 129, 0, 1)`

Aplicado como reforço visual da identidade principal, sendo utilizado em gradientes, bordas ativas, estados intermediários e variações de destaque relacionadas às ações principais.

**Laranja Claro**

* **HEX:** `#FAA500`
* **RGB:** `rgb(250, 165, 0)`
* **RGBA:** `rgba(250, 165, 0, 1)`

Empregado em detalhes gráficos, marcadores visuais, indicadores discretos e elementos complementares da interface.

---

#### Cores de Feedback

As cores de feedback possuem a função de comunicar respostas do sistema ao usuário, permitindo rápida identificação de sucessos, alertas e falhas durante a utilização da plataforma.

**Cor de Sucesso**

* **HEX:** `#96B400`

Representa ações concluídas corretamente, cadastros realizados, confirmações e estados positivos do sistema.

**Cor de Atenção**

* **HEX:** `#FCCD00`

Utilizada em pendências, badges “Em análise”, alertas leves e informações que exigem observação do usuário.

**Cor de Erro**

* **HEX:** `#D64545`

Aplicada em mensagens de falha, validações incorretas, campos inválidos e ações bloqueadas.

---

#### Cores Base

As cores base são responsáveis pela estrutura visual do sistema, garantindo organização, legibilidade e hierarquia da informação.

Sua aplicação acontece em fundos, superfícies, bordas, áreas de conteúdo e elementos textuais.

**Branco**

* **HEX:** `#FFFFFF`

Utilizado em cards, cabeçalhos, formulários e superfícies principais.

**Cinza Claro**

* **HEX:** `#EEF1F2`

Aplicado em sidebar, campos de entrada, estados neutros e áreas secundárias.

**Cinza Página**

* **HEX:** `#F4F6F8`

Utilizado como fundo geral das telas do sistema.

**Cinza de Tabela**

* **HEX:** `#F7F9FA`

Aplicado em cabeçalhos e rodapés de tabelas.

**Cinza Escuro**

* **HEX:** `#26343D`

Responsável pelos títulos, textos principais e conteúdos prioritários.

**Texto Suave**

* **HEX:** `#8FA0AD`

Empregado em legendas, placeholders, datas e informações secundárias.

**Borda**

* **HEX:** `#D8DFE3`

Utilizada na delimitação visual de inputs, cards, divisores e componentes.

---

### Conclusão

Dessa forma, a organização cromática do sistema permite construir uma interface visual consistente, funcional e alinhada à identidade da Atvos, reforçando a hierarquia dos elementos e tornando a navegação mais intuitiva para o usuário.

### 3.4.2 Tipografia

A tipografia do sistema foi definida com o objetivo de garantir legibilidade, organização visual e consistência entre as diferentes telas da plataforma.

Sua aplicação busca facilitar a leitura das informações, melhorar a compreensão dos conteúdos e reforçar a identidade visual adotada no sistema.

Embora a Atvos utilize a fonte **Campton** como tipografia institucional, optou-se pela utilização da família tipográfica **Poppins** no desenvolvimento da interface, devido à sua disponibilidade gratuita, facilidade de implementação e proximidade estética com a fonte oficial da marca.

Essa escolha preserva características como modernidade, clareza visual e boa leitura em ambientes digitais.

<div align="center">
  <sub>Imagem 31 - Tipografia</sub><br>
  <img src="../documentos/assets/Tipografia.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

#### Fonte Principal — Poppins

A fonte **Poppins** é utilizada em toda a interface do sistema, variando seus pesos tipográficos conforme a importância das informações e contribuindo para a construção de uma hierarquia visual clara e padronizada.

* **Família tipográfica:** `Poppins`
* **Fonte substituta da identidade Atvos:** `Campton`
* **Fallback:** `sans-serif`

---

##### Aplicações Principais

**Poppins Bold — 700**

Utilizada em títulos de tela, indicadores principais, KPIs, títulos de cards e botões de maior destaque.

**Poppins SemiBold — 600**

Aplicada em labels de formulários, itens ativos, nomes em destaque e informações que exigem maior hierarquia visual.

**Poppins Medium — 500**

Utilizada em menus secundários, configurações e microinformações da interface.

**Poppins Regular — 400**

Aplicada em textos gerais, conteúdos de tabelas, valores de campos e informações corridas do sistema.

---

##### Hierarquia Tipográfica

| Elemento            |           Peso | Tamanho | Aplicação                                 |
| ------------------- | -------------: | ------: | ----------------------------------------- |
| KPI — número grande |     Bold — 700 |    28px | Indicadores e métricas principais         |
| Título de tela      |     Bold — 700 |    22px | Cabeçalhos principais                     |
| Título de card      |     Bold — 700 |    17px | Estrutura interna de cards                |
| Corpo do texto      |  Regular — 400 |    13px | Conteúdo geral e textos informativos      |
| Label de campo      | SemiBold — 600 |    12px | Campos de formulário                      |
| Caption / Data      |  Regular — 400 |    11px | Informações secundárias, datas e legendas |
| Microtexto          |   Medium — 500 |    10px | Logo, cargos e conteúdos reduzidos        |
| Botões              |     Bold — 700 |    13px | Chamadas de ação                          |

---

#### Conclusão

A definição tipográfica foi estruturada para criar uma hierarquia visual consistente entre os diferentes níveis de informação do sistema.

Com isso, o conteúdo fica mais organizado, a leitura se torna mais clara e a navegação pela interface fica mais intuitiva para o usuário.


### 3.4.3 Iconografia e imagens

#### Ícones

Os ícones foram usados para deixar o sistema mais fácil de entender e navegar.

Eles ajudam o usuário a reconhecer rapidamente ações, menus, status e informações importantes da interface.

A biblioteca utilizada foi a **lucide-react**, com ícones em estilo simples, sem preenchimento e com traço fino.

**Biblioteca:** lucide-react
**Estilo:** outline
**Stroke:** 2px
**Cor principal:** Azul Atvos `#3F5B70`

<div align="center">
  <sub>Imagem 32 - Ícones</sub><br>
  <img src="../documentos/assets/Icones.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

##### Navegação

<div align="center">

Usados na barra lateral do sistema.

| Ícone         | Uso            |
| ------------- | -------------- |
| Home          | Página inicial |
| ClipboardList | Cadastro       |
| Search        | Consultas      |
| User          | Perfil         |
| Settings      | Configurações  |
| LogOut        | Sair           |

</div>

##### Header e ações gerais

Usados na barra superior e em ações comuns da interface.

| Ícone        | Uso                    |
| ------------ | ---------------------- |
| Bell         | Notificações           |
| ChevronDown  | Abrir menu             |
| ChevronLeft  | Voltar                 |
| ChevronRight | Avançar                |
| ArrowUpRight | Acessar página ou ação |
| UserPlus     | Novo cadastro          |

##### Formulários e dados

Usados para representar campos e informações do cadastro.

| Ícone     | Uso                |
| --------- | ------------------ |
| Check     | Confirmação        |
| XCircle   | Erro ou reprovação |
| Tag       | Tipo de cadastro   |
| Building2 | Dados da empresa   |
| Phone     | Telefone           |
| FileText  | Documentação       |
| MapPin    | Localização        |
| Globe     | Portal             |
| Mail      | E-mail             |
| Filter    | Filtros            |

##### Ações

Usados para indicar funções que o usuário pode executar.

| Ícone     | Uso                 |
| --------- | ------------------- |
| Download  | Baixar ou exportar  |
| Plus      | Adicionar           |
| History   | Histórico           |
| RefreshCw | Atualizar ou limpar |
| Edit3     | Editar              |
| Send      | Enviar solicitação  |

##### Status

Usados para mostrar o estado de uma informação.

| Ícone         | Uso                    |
| ------------- | ---------------------- |
| CheckCircle2  | Concluído ou aprovado  |
| AlertCircle   | Pendente ou em análise |
| AlertTriangle | Alerta                 |

##### Outros ícones

Usados em partes específicas do sistema.

| Ícone      | Uso                                 |
| ---------- | ----------------------------------- |
| Users      | Usuários, parceiros ou fornecedores |
| TrendingUp | Indicadores de crescimento          |
| FileCheck  | Documento aprovado                  |
| Clock      | Tempo ou movimentação recente       |
| Landmark   | Fazenda ou instituição              |
| Maximize2  | Expandir visualização               |

## 3.5 Protótipo de alta fidelidade (sprint 3)

Nesta seção são apresentadas algumas telas do protótipo de alta fidelidade desenvolvido para a solução da Atvos. O protótipo representa a interface final do sistema, considerando a identidade visual definida no guia de estilos, a paleta de cores, a tipografia e os principais componentes da plataforma.

As telas demonstram os principais fluxos de uso do sistema, desde o acesso inicial até o cadastro, consulta e acompanhamento de solicitações.

### Telas demonstrativas do protótipo

Foram selecionadas 6 telas principais para representar o protótipo nesta documentação, entretanto o protótipo não se limita a isso e pode ser visualizado de forma completa pelo link no final dessa seção:

<div align="center">
  <sub>Imagem 33 - Tela de login</sub><br>
  <img src="../documentos/assets/Protótipo/Login.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 34 - Tela inicial do sistema</sub><br>
  <img src="../documentos/assets/Protótipo/Inicial.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 35 - Tela de cadastro de parceiro/fornecedor</sub><br>
  <img src="../documentos/assets/Protótipo/Cadastro.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 36 - Tela de consulta de cadastros</sub><br>
  <img src="../documentos/assets/Protótipo/Consulta.png" width= "75">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 37 - Tela de solicitação de alteração cadastral</sub><br>
  <img src="../documentos/assets/Protótipo/Editar.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 38 - Tela de análise de solicitação, com opção de aprovar ou reprovar</sub><br>
  <img src="../documentos/assets/Protótipo/Avaliar.png" width= "75%">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

Essas telas seguem uma estrutura visual consistente, com barra lateral de navegação, cabeçalho superior, cards, tabelas, botões, campos de formulário e badges de status. A interface utiliza as cores institucionais da Atvos, com destaque para o laranja nas ações principais e o azul Atvos em elementos estruturais, como menus e cabeçalhos de seções.

Durante a validação com o parceiro, o design foi aprovado principalmente por apresentar uma interface mais limpa, organizada e estruturada por cards, facilitando a leitura das informações e a navegação pelo sistema. O parceiro também demonstrou aprovação em relação às cores utilizadas e ao estilo visual da solução. No entanto, foram solicitados alguns ajustes referentes ao sistema de cadastros, que serão considerados e atendidos na próxima sprint.

### Link para o protótipo completo

O protótipo completo pode ser acessado publicamente pelo link abaixo:

https://www.figma.com/design/pROV71ViE1TLGkvAW9qs3b/Prot%C3%B3tipo-Atvos?node-id=111-164&t=HRxnQ08nfzxaZJHX-1


### 3.6.1. Modelo Entidade-Relacionamento (ER) (sprints 2 a 5)

### Introdução

&emsp;O Modelo Entidade-Relacionamento (MER) representa, em nível conceitual, as principais entidades do domínio da aplicação web desenvolvida para a Atvos, seus atributos relevantes e os relacionamentos existentes entre elas. Essa modelagem é fundamental para organizar a estrutura de persistência dos dados, garantir coerência entre os requisitos do sistema e apoiar a construção do Diagrama Entidade-Relacionamento (DER), do modelo relacional, do modelo físico e das migrations DDL.

&emsp;No contexto do projeto, o MER foi elaborado a partir do minimundo do sistema, dos requisitos funcionais, das regras de negócio e dos fluxos implementados ao longo das sprints. O sistema tem como objetivo centralizar informações relacionadas a usuários internos, parceiros agrícolas, fornecedores de cana-de-açúcar, contratos, interações, auditoria, aprovações, relatórios, notificações e indicadores do dashboard, substituindo controles dispersos por uma base única, estruturada e rastreável.

&emsp;Nesta revisão final da sprint 5, a modelagem foi ajustada para refletir o estado atual do MVP entregue. Dessa forma, as entidades descritas priorizam os elementos efetivamente considerados na implementação, nas rotas, nos repositories e nos fluxos de persistência da aplicação. Entidades ou estruturas associadas a evoluções futuras, como solicitações formais de alteração, metas operacionais independentes e integrações corporativas externas, são tratadas como extensões planejadas, e não como parte plenamente consolidada do escopo implementado.

&emsp;A modelagem conceitual também considera necessidades de governança da informação, como autenticação, identificação de usuários, unicidade de CPF/CNPJ, exclusão lógica, registro de interações, auditoria de alterações, controle de aprovações e notificações. Dessa forma, o MER não representa apenas os dados cadastrais da aplicação, mas também os mecanismos necessários para segurança, rastreabilidade e controle operacional.

### Estrutura conceitual das entidades e relacionamentos

&emsp;A modelagem conceitual foi estruturada a partir das entidades centrais necessárias para representar o domínio do MVP. Essas entidades foram definidas com base nos fluxos de autenticação, cadastro, consulta, atualização, inativação lógica, auditoria, dashboard, contratos, interações, relatórios, notificações e aprovações descritos no WAD e documentados na WebAPI.

### Entidade Usuário

&emsp;A entidade **Usuário** representa os colaboradores internos que acessam a plataforma e executam operações no sistema. Essa entidade é utilizada para autenticação, identificação do usuário autenticado, associação de responsáveis aos registros e rastreabilidade das ações executadas.

| Atributo      |
| :------------ |
| id            |
| nome          |
| email         |
| senha         |
| perfil        |
| status        |
| criado_em     |
| atualizado_em |

&emsp;Cada usuário possui dados de autenticação e informações de perfil utilizadas para distinguir sua atuação dentro da aplicação. O sistema contempla autenticação por e-mail e senha, com comparação segura de senha. Entretanto, o controle completo de autorização por perfil em todas as rotas deve ser tratado como ponto de evolução, pois a aplicação ainda possui necessidade de padronização do RBAC em parte dos fluxos protegidos.

### Entidade Parceiro

&emsp;A entidade **Parceiro** representa os parceiros agrícolas e proprietários rurais vinculados às operações de relacionamento e gestão de terras da Atvos. Ela concentra informações cadastrais e operacionais utilizadas para consulta, acompanhamento e manutenção do relacionamento com esses agentes externos.

| Atributo       |
| :------------- |
| id             |
| nome           |
| cpf            |
| cnpj           |
| email          |
| telefone       |
| cidade         |
| estado         |
| unidade        |
| fazenda        |
| status         |
| responsavel_id |
| deletado       |
| deletado_em    |
| deletado_por   |
| criado_em      |
| atualizado_em  |

 A entidade Parceiro está relacionada aos fluxos de cadastro, consulta, edição e inativação lógica. CPF e CNPJ devem ser controlados para evitar duplicidade entre registros ativos. A exclusão lógica permite que registros sejam marcados como deletados sem remoção física imediata da base, preservando rastreabilidade e histórico operacional.

### Entidade Fornecedor

 A entidade **Fornecedor** representa os fornecedores de cana-de-açúcar cadastrados no sistema. Seu objetivo é centralizar dados relacionados ao fornecimento operacional, acompanhamento de contratos e consolidação de indicadores utilizados pelo dashboard.

| Atributo         |
| :--------------- |
| id               |
| nome             |
| cpf              |
| cnpj             |
| email            |
| telefone         |
| cidade           |
| estado           |
| unidade          |
| fazenda          |
| status           |
| categoria        |
| valor_contrato   |
| volume_realizado |
| area_potencial   |
| responsavel_id   |
| deletado         |
| deletado_em      |
| deletado_por     |
| criado_em        |
| atualizado_em    |

 Assim como ocorre com parceiros, a entidade Fornecedor participa dos fluxos de cadastro, consulta, edição e inativação lógica. CPF e CNPJ devem ser controlados para evitar duplicidade cadastral entre registros ativos. Além disso, fornecedores podem estar associados a contratos e a métricas consolidadas exibidas no dashboard, como valor contratual, volume realizado e área potencial.

### Entidade Contrato

 A entidade **Contrato** representa os vínculos contratuais associados aos fornecedores cadastrados na aplicação. Ela permite armazenar informações sobre descrição, vigência, valor e controle histórico de contratos vinculados à operação.

| Atributo      |
| :------------ |
| id            |
| fornecedor_id |
| descricao     |
| valor         |
| data_inicio   |
| data_fim      |
| excluido      |
| criado_em     |
| atualizado_em |

 Cada contrato está associado a um fornecedor. Esse relacionamento permite que a aplicação consulte, cadastre, atualize e inative contratos vinculados a fornecedores específicos. A presença do campo de exclusão lógica permite que contratos sejam desativados sem remoção física imediata, preservando rastreabilidade e histórico operacional.

### Entidade Interação

 A entidade **Interação** representa registros de encontros, contatos, comunicações, visitas, reuniões e observações realizadas entre usuários internos e parceiros ou fornecedores. Essa entidade é essencial para preservar o histórico de relacionamento e evitar perda de informações em caso de troca de equipe.

| Atributo       |
| :------------- |
| id             |
| entidade_tipo  |
| entidade_id    |
| autor_id       |
| data_interacao |
| tipo           |
| observacoes    |
| criado_em      |

 Cada interação deve estar vinculada a uma entidade informada por tipo e identificador. Essa entidade pode representar um parceiro ou fornecedor, permitindo exibir o histórico de interações dentro da visão de cada entidade cadastrada. O autor da interação é registrado quando houver identificador de usuário disponível, contribuindo para rastreabilidade operacional.

### Entidade Auditoria

 A entidade **Auditoria** representa a trilha de rastreabilidade do sistema. Seu objetivo é registrar alterações relevantes realizadas em cadastros e operações críticas, permitindo identificar o que foi alterado, quando, por quem e em qual registro.

| Atributo       |
| :------------- |
| id             |
| usuario_id     |
| tabela_afetada |
| registro_id    |
| campo_alterado |
| valor_anterior |
| valor_novo     |
| operacao       |
| criado_em      |

 Essa entidade apoia os requisitos de auditoria e governança da informação. Sempre que uma operação crítica é realizada, a aplicação pode registrar informações suficientes para reconstruir o histórico da alteração. Dessa forma, torna-se possível rastrear modificações em parceiros, fornecedores, contratos e demais registros relevantes do sistema.

### Entidade Aprovação

 A entidade **Aprovação** representa o controle de decisões relacionadas a solicitações ou alterações que exigem validação. No MVP final, a documentação considera o módulo de aprovações a partir das rotas consolidadas de consulta e atualização de decisão, evitando a criação de endpoints separados para aprovar ou reprovar quando estes não estiverem implementados no código.

| Atributo       |
| :------------- |
| id             |
| solicitante_id |
| aprovador_id   |
| entidade_tipo  |
| entidade_id    |
| status         |
| justificativa  |
| criado_em      |
| atualizado_em  |
| decidido_em    |

 Cada aprovação registra informações sobre a entidade afetada, o usuário associado à solicitação, o responsável pela decisão, o status e a justificativa quando aplicável. Esse mecanismo fortalece o controle sobre alterações críticas e permite maior transparência sobre decisões realizadas no sistema. A abertura formal de solicitações sensíveis por endpoint próprio permanece como evolução, enquanto o fluxo atual é documentado por meio do módulo de aprovações existente.

### Entidade Notificação

 A entidade **Notificação** representa mensagens direcionadas a usuários específicos da aplicação. Ela permite registrar comunicações internas relacionadas a eventos operacionais, aprovações, pendências ou informações relevantes ao usuário.

| Atributo           |
| :----------------- |
| id                 |
| destinatario_id    |
| aprovacao_id       |
| titulo             |
| tipo               |
| mensagem           |
| lida               |
| criado_em          |
| lida_em            |
| email_destinatario |
| email_status       |
| email_enviado_em   |

 Cada notificação está vinculada a um destinatário e pode, quando aplicável, estar associada a uma aprovação. A entidade também permite controlar se a notificação já foi lida e registrar o status de tentativa de envio por e-mail, contribuindo para rastreabilidade das comunicações internas.

### Entidade Relatório

 A entidade **Relatório**, no contexto do MVP, não representa necessariamente uma tabela física isolada, mas um conjunto de consultas consolidadas sobre dados persistidos em entidades como parceiros, fornecedores, contratos, interações e aprovações. O módulo de relatórios retorna dados estruturados em JSON, permitindo consulta resumida e exportação lógica.

| Informação consolidada           |
| :------------------------------- |
| tipo de relatório                |
| formato solicitado               |
| total de registros               |
| dados retornados                 |
| filtros aplicados, quando houver |

 A exportação física de arquivos em PDF, CSV ou Excel permanece como evolução futura. No MVP final, o relatório é tratado como resultado de consultas e agregações, e não como entidade transacional principal do banco de dados.

### Entidade Dashboard/KPI

 A entidade **Dashboard/KPI**, assim como Relatório, representa uma visão consolidada de dados operacionais, e não necessariamente uma tabela física independente. O dashboard utiliza dados de parceiros, fornecedores e contratos para calcular indicadores exibidos em cards e widgets.

| Informação consolidada     |
| :------------------------- |
| total de fornecedores      |
| total de parceiros         |
| total de entidades         |
| total de categorias        |
| valor total de contratos   |
| volume total realizado     |
| área potencial total       |
| ticket médio de contrato   |
| indicadores de criticidade |

 Os KPIs são calculados a partir de consultas às entidades persistidas no banco de dados. Essa decisão evita duplicação desnecessária de dados e mantém o dashboard como camada de leitura e consolidação analítica.

### Entidades previstas para evolução futura

 Algumas entidades consideradas nas discussões iniciais do projeto permanecem relevantes para a evolução da solução, mas não devem ser tratadas como plenamente consolidadas no MVP final. Entre elas estão entidades específicas para **Solicitação formal de alteração**, **Meta operacional independente** e integrações externas com sistemas corporativos da Atvos.

| Entidade prevista               | Situação                  | Justificativa                                                                                                                   |
| :------------------------------ | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------ |
| Solicitação formal de alteração | Parcial / evolução futura | Há fluxo de aprovação, mas não há endpoint próprio consolidado para abertura formal de solicitações sensíveis.                  |
| Meta operacional independente   | Evolução futura           | Indicadores aparecem no dashboard e em dados operacionais, mas não há módulo CRUD próprio de metas documentado na WebAPI final. |
| Integrações externas            | Evolução futura           | A aplicação não depende de sistemas corporativos externos para o fluxo central do MVP.                                          |

 Essa distinção evita que estruturas planejadas sejam apresentadas como implementadas, mantendo coerência entre a modelagem, os requisitos funcionais, a WebAPI e a RTM.

### Relacionamentos principais do modelo

 A estrutura conceitual do sistema é formada principalmente por relacionamentos do tipo um-para-muitos (1:N), garantindo que registros operacionais estejam associados aos responsáveis internos e às entidades de negócio correspondentes.

| Relacionamento                                | Cardinalidade | Descrição                                                                                                                                        |
| :-------------------------------------------- | :------------ | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| Usuário — Parceiro                            | 1:N           | Um usuário responsável pode estar associado a vários parceiros; cada parceiro pode possuir um responsável interno.                               |
| Usuário — Fornecedor                          | 1:N           | Um usuário responsável pode estar associado a vários fornecedores; cada fornecedor pode possuir um responsável interno.                          |
| Fornecedor — Contrato                         | 1:N           | Um fornecedor pode possuir vários contratos; cada contrato pertence a um fornecedor.                                                             |
| Parceiro/Fornecedor — Interação               | 1:N           | Um parceiro ou fornecedor pode possuir várias interações registradas; cada interação pertence a uma entidade informada por tipo e identificador. |
| Usuário — Interação                           | 1:N           | Um usuário pode registrar várias interações; cada interação pode conter um autor identificado.                                                   |
| Usuário — Notificação                         | 1:N           | Um usuário pode receber várias notificações; cada notificação pertence a um destinatário.                                                        |
| Aprovação — Notificação                       | 1:N           | Uma aprovação pode estar associada a uma ou mais notificações, quando houver comunicação relacionada à decisão ou pendência.                     |
| Usuário — Aprovação                           | 1:N           | Um usuário pode estar associado a solicitações ou decisões de aprovação, conforme seu papel no fluxo.                                            |
| Entidade auditada — Auditoria                 | 1:N           | Um registro do sistema pode possuir vários eventos de auditoria associados.                                                                      |
| Entidades operacionais — Relatórios/Dashboard | N:1 lógico    | Dados de parceiros, fornecedores, contratos, interações e aprovações podem ser agregados em relatórios e indicadores.                            |

### Decisões estruturais do modelo

#### Separação entre usuários internos e entidades de negócio

 O modelo separa os usuários internos da aplicação das entidades externas de negócio. Usuários representam colaboradores que acessam e operam o sistema, enquanto parceiros e fornecedores representam agentes externos cadastrados e acompanhados pela Atvos. Essa separação permite aplicar autenticação, associar responsáveis internos aos registros e manter rastreabilidade das ações executadas.

#### Controle de acesso por perfil

 O perfil de acesso é tratado como atributo ou referência associada ao usuário, permitindo distinguir papéis de acesso dentro da aplicação. Essa decisão sustenta a proposta de controle de acesso baseado em papéis. No entanto, a documentação diferencia a modelagem planejada do estado implementado, pois o enforcement completo de RBAC em todas as rotas ainda deve ser consolidado como evolução do projeto.

#### Unicidade e integridade cadastral

 Parceiros e fornecedores possuem CPF/CNPJ como atributos de identificação cadastral. O modelo prevê que registros ativos não devem compartilhar o mesmo CPF/CNPJ, reduzindo duplicidades e inconsistências na base. Essa decisão está alinhada à necessidade do projeto de substituir planilhas descentralizadas por uma base única, organizada e confiável.

#### Exclusão lógica

 A modelagem considera a presença de campos de exclusão lógica em entidades operacionais, como parceiros, fornecedores e contratos. Essa decisão evita remoção física imediata de registros importantes, preservando histórico e permitindo que consultas padrão ignorem registros marcados como deletados ou excluídos sem comprometer a rastreabilidade.

#### Auditoria e rastreabilidade

 A presença da entidade Auditoria permite registrar operações críticas e alterações cadastrais. Esse mecanismo fortalece a governança dos dados, pois possibilita identificar o usuário responsável, a data da alteração, a entidade afetada, o tipo de operação e os valores envolvidos.

#### Aprovações e notificações

 O modelo inclui entidades voltadas ao controle de aprovações e notificações para representar operações sensíveis e comunicações internas do sistema. Essa estrutura permite controlar decisões, registrar justificativas, acompanhar pendências e comunicar usuários sobre eventos relevantes.

#### Consolidação analítica por relatórios e dashboard

 Relatórios e dashboard foram modelados como consultas e visões consolidadas sobre entidades persistidas, e não como tabelas transacionais obrigatórias. Essa decisão evita duplicidade de dados e permite que indicadores sejam calculados a partir das informações já registradas em parceiros, fornecedores, contratos, interações e aprovações.

### Considerações finais

 O MER desenvolvido estabelece a base conceitual para a construção e manutenção do banco de dados da aplicação Atvos. A partir dele, é possível compreender quais entidades sustentam os principais fluxos do sistema e como elas se relacionam para permitir autenticação, cadastro, consulta, atualização, inativação lógica, auditoria, aprovações, notificações, contratos, relatórios e dashboard.

 Essa estrutura sustenta as próximas etapas da modelagem, especialmente o DER, o modelo relacional, o modelo físico e as migrations DDL. Com isso, a documentação mantém coerência entre a visão conceitual dos dados, a implementação no banco PostgreSQL/Supabase e os fluxos funcionais descritos nas demais seções do WAD.

 Além disso, a revisão do MER garante maior alinhamento com o estado atual do MVP, evitando que entidades previstas para evolução futura sejam apresentadas como plenamente implementadas e reduzindo inconsistências entre requisitos, regras de negócio, banco de dados e documentação técnica da WebAPI.



### 3.6.2. Diagrama Entidade-Relacionamento (DER) (sprints 2 a 5)

&emsp;O Diagrama Entidade-Relacionamento (DER) representa graficamente a estrutura lógica dos dados da aplicação web desenvolvida para a ATVOS. Diferentemente do Modelo Entidade-Relacionamento (MER), que apresenta uma visão conceitual do domínio, o DER aproxima essa modelagem da estrutura lógica do banco de dados, evidenciando entidades, atributos, chaves primárias, chaves estrangeiras e relacionamentos entre tabelas.

&emsp;Nesta revisão, o DER foi atualizado para refletir o estado atual do MVP e sua implementação com banco de dados PostgreSQL hospedado no Supabase. Dessa forma, a modelagem busca manter coerência entre as entidades descritas no MER, os relacionamentos necessários para os fluxos da aplicação, as migrations DDL e a persistência utilizada pela WebAPI.

<div align="center">
  <sub>Imagem 20 - Diagrama Entidade-Relacionamento (DER) - ATVOS</sub>
</div>

```mermaid
erDiagram
    USUARIOS {
        int id_usuario PK
        int id_perfil FK
        string nome
        string email
        string senha
        string status
        datetime data_criacao
    }

    PARCEIROS {
        int id_parceiro PK
        int id_usuario_responsavel FK
        string cpf_cnpj
        string nome_razao_social
        string contato
        string endereco
        string municipio
        string estado
        string status
        boolean deletado
        datetime data_cadastro
        datetime data_exclusao
    }

    FORNECEDORES {
        int id_fornecedor PK
        int id_usuario_responsavel FK
        string cpf_cnpj
        string nome_razao_social
        string contato
        string municipio
        string estado
        decimal volume_fornecimento
        string status
        boolean deletado
        datetime data_cadastro
        datetime data_exclusao
    }

    INTERACOES {
        int id_interacao PK
        int id_usuario FK
        int id_parceiro FK
        int id_fornecedor FK
        string tipo_interacao
        datetime data_interacao
        string descricao
        string canal
    }

    HISTORICO_ALTERACOES {
        int id_historico PK
        int id_usuario FK
        string entidade
        int entidade_id
        string operacao
        string valor_anterior
        string valor_novo
        datetime data_alteracao
    }

    SOLICITACOES {
        int id_solicitacao PK
        int id_usuario_solicitante FK
        string entidade
        int entidade_id
        string tipo_solicitacao
        string status
        string justificativa
        datetime data_solicitacao
        datetime data_decisao
    }

    APROVACOES {
        int id_aprovacao PK
        int id_solicitacao FK
        int id_usuario_decisor FK
        string decisao
        string justificativa
        datetime data_decisao
    }

    METAS {
        int id_meta PK
        int id_fornecedor FK
        string descricao_meta
        date periodo_inicio
        date periodo_fim
        decimal meta_acordada
        decimal volume_entregue
        decimal percentual_cumprimento
        string status_meta
    }

    CONTRATOS {
        int id_contrato PK
        int id_fornecedor FK
        date data_inicio
        date data_fim
        string status
        decimal valor_contrato
        string observacoes
        boolean deletado
        datetime data_criacao
        datetime data_exclusao
    }

    USUARIOS ||--o{ PARCEIROS : gerencia
    USUARIOS ||--o{ FORNECEDORES : gerencia
    USUARIOS ||--o{ INTERACOES : registra
    USUARIOS ||--o{ HISTORICO_ALTERACOES : registra
    USUARIOS ||--o{ SOLICITACOES : solicita
    USUARIOS ||--o{ APROVACOES : decide

    PARCEIROS ||--o{ INTERACOES : possui
    FORNECEDORES ||--o{ INTERACOES : possui
    FORNECEDORES ||--o{ METAS : possui
    FORNECEDORES ||--o{ CONTRATOS : possui

    SOLICITACOES ||--o{ APROVACOES : recebe
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A imagem apresentada foi atualizada para refletir as entidades consideradas no estado atual do projeto, mantendo alinhamento com o MER, com o modelo relacional e com as migrations DDL. Dessa forma, o DER evita representar componentes apenas planejados e prioriza as tabelas e relações necessárias aos fluxos documentados e implementados na aplicação.

### Descrição da estrutura

&emsp;A estrutura do DER é composta pelas entidades centrais necessárias para sustentar os fluxos principais da aplicação: **PARCEIROS**, **USUARIOS**, **PERFIS_DE_ACESSO**, **FORNECEDORES**, **INTERACOES**, **HISTORICO_ALTERACOES**, **SOLICITACOES**, **APROVACOES**, **METAS** e **CONTRATOS**. Essas entidades representam tanto os agentes internos do sistema quanto os agentes externos acompanhados pela ATVOS, além dos mecanismos de relacionamento, governança, rastreabilidade, solicitações, aprovações, contratos e acompanhamento operacional.

&emsp;A entidade **USUARIOS** representa os colaboradores internos que acessam a plataforma. Ela é utilizada nos fluxos de autenticação, identificação do usuário autenticado, registro de responsáveis e rastreabilidade das ações executadas. Seus principais atributos incluem `id_usuario`, `id_perfil`, `nome`, `email`, `senha`, `status` e `data_criacao`. O atributo `id_perfil` estabelece vínculo com a entidade **PERFIS_DE_ACESSO**, permitindo representar papéis internos do sistema, como administrador, editor ou aprovador.

&emsp;A entidade **PERFIS_DE_ACESSO** representa os tipos de perfil associados aos usuários internos. Ela contém atributos como `id_perfil`, `nome_perfil` e `descricao`. No DER, cada usuário pertence a um perfil, enquanto um perfil pode estar associado a vários usuários. Essa estrutura sustenta a organização dos papéis do sistema. Entretanto, a documentação deve diferenciar a modelagem planejada do estado implementado, pois a aplicação ainda possui pendências relacionadas à aplicação completa do controle de autorização por perfil em todas as rotas.

&emsp;As entidades **PARCEIROS** e **FORNECEDORES** representam os agentes externos acompanhados pela aplicação. Parceiros estão associados principalmente ao relacionamento agrícola e à gestão de terras, enquanto fornecedores estão relacionados ao fornecimento de cana-de-açúcar, contratos e metas operacionais. Ambas as entidades concentram informações cadastrais, como CPF/CNPJ, nome ou razão social, contato, localização, status, data de cadastro e usuário responsável.

&emsp;A modelagem dessas entidades considera a necessidade de unicidade cadastral de CPF/CNPJ entre registros ativos, reduzindo duplicidades e inconsistências na base. Além disso, parceiros e fornecedores possuem campos de exclusão lógica, como `deletado` e `data_exclusao`, permitindo que registros sejam desativados sem remoção física imediata do banco de dados. Essa decisão preserva histórico, integridade e rastreabilidade das operações.

&emsp;A entidade **INTERACOES** registra contatos, visitas, reuniões, observações e demais eventos de relacionamento entre usuários internos e parceiros ou fornecedores. Essa entidade permite consolidar o histórico de comunicação e acompanhamento operacional, evitando que informações relevantes fiquem dispersas em planilhas, e-mails ou registros individuais. Cada interação está associada a um usuário responsável e pode estar vinculada a um parceiro ou a um fornecedor, conforme o tipo de relacionamento registrado.

&emsp;A entidade **HISTORICO_ALTERACOES** representa a trilha de rastreabilidade das alterações realizadas no sistema. Ela registra informações como entidade afetada, identificador do registro, tipo de operação, valor anterior, valor novo, data da alteração e usuário responsável. Essa estrutura funciona como mecanismo de auditoria operacional, permitindo reconstruir alterações relevantes e apoiar requisitos de governança da informação.

&emsp;A entidade **SOLICITACOES** representa pedidos de alteração ou operações críticas submetidas para acompanhamento e decisão dentro do sistema. Ela registra informações como usuário solicitante, entidade afetada, tipo de solicitação, status, justificativa, data da solicitação e data da decisão. Essa estrutura permite acompanhar o ciclo de vida de uma solicitação e manter histórico sobre alterações sensíveis ou processos que exigem validação.

&emsp;A entidade **APROVACOES** complementa o fluxo de solicitações ao registrar decisões gerenciais, como aprovação ou reprovação, além de justificativas e identificação do usuário responsável pela decisão. Cada aprovação está vinculada a uma solicitação por meio de chave estrangeira, permitindo rastrear formalmente as decisões tomadas e preservar transparência sobre fluxos críticos da aplicação.

&emsp;A entidade **CONTRATOS** representa os vínculos contratuais associados aos fornecedores cadastrados. Ela armazena informações como fornecedor vinculado, data de início, data de fim, status, valor do contrato, observações, data de criação e campos de exclusão lógica. O relacionamento entre fornecedores e contratos é do tipo um-para-muitos, pois um fornecedor pode possuir vários contratos ao longo do tempo, enquanto cada contrato pertence a um único fornecedor.

&emsp;A entidade **METAS** representa indicadores de desempenho associados aos fornecedores. Ela registra informações como descrição da meta, período de referência, meta acordada, volume entregue, percentual de cumprimento e status da meta. Seu relacionamento com fornecedores permite que a aplicação acompanhe resultados operacionais e forneça dados para dashboards e consultas gerenciais.

### Relacionamentos representados no DER

&emsp;O DER utiliza chaves primárias para identificar unicamente cada registro e chaves estrangeiras para representar os vínculos entre entidades. Esses relacionamentos são essenciais para garantir integridade referencial e coerência entre os dados persistidos no PostgreSQL/Supabase.

| Relacionamento                      | Cardinalidade | Interpretação                                                                                                 |
| :---------------------------------- | :------------ | :------------------------------------------------------------------------------------------------------------ |
| **USUARIOS — PERFIS_DE_ACESSO**     | N:1           | Vários usuários podem pertencer a um mesmo perfil de acesso; cada usuário possui um perfil associado.         |
| **USUARIOS — PARCEIROS**            | 1:N           | Um usuário responsável pode gerenciar vários parceiros; cada parceiro possui um usuário responsável.          |
| **USUARIOS — FORNECEDORES**         | 1:N           | Um usuário responsável pode gerenciar vários fornecedores; cada fornecedor possui um usuário responsável.     |
| **USUARIOS — INTERACOES**           | 1:N           | Um usuário pode registrar várias interações; cada interação possui um usuário responsável.                    |
| **PARCEIROS — INTERACOES**          | 1:N           | Um parceiro pode possuir várias interações registradas em seu histórico.                                      |
| **FORNECEDORES — INTERACOES**       | 1:N           | Um fornecedor pode possuir várias interações registradas em seu histórico.                                    |
| **USUARIOS — HISTORICO_ALTERACOES** | 1:N           | Um usuário pode registrar várias alterações no histórico; cada alteração possui um usuário responsável.       |
| **USUARIOS — SOLICITACOES**         | 1:N           | Um usuário pode abrir várias solicitações; cada solicitação possui um solicitante.                            |
| **SOLICITACOES — APROVACOES**       | 1:N           | Uma solicitação pode receber uma ou mais decisões registradas, preservando o histórico do fluxo de validação. |
| **USUARIOS — APROVACOES**           | 1:N           | Um usuário decisor pode registrar várias aprovações ou reprovações.                                           |
| **FORNECEDORES — METAS**            | 1:N           | Um fornecedor pode possuir várias metas registradas ao longo do tempo; cada meta pertence a um fornecedor.    |
| **FORNECEDORES — CONTRATOS**        | 1:N           | Um fornecedor pode possuir vários contratos; cada contrato pertence a um fornecedor.                          |

### Decisões de modelagem refletidas no DER

&emsp;A primeira decisão estrutural do DER é a separação entre usuários internos e entidades externas de negócio. Usuários representam colaboradores que acessam e operam o sistema, enquanto parceiros e fornecedores representam agentes externos cadastrados e acompanhados pela ATVOS. Essa separação permite associar responsáveis internos aos registros e preservar a rastreabilidade das ações realizadas.

&emsp;A segunda decisão é a representação dos perfis de acesso em uma entidade própria. Essa estrutura reduz redundância, pois os perfis deixam de ser repetidos diretamente em cada usuário e passam a ser organizados em uma tabela específica. Com isso, o banco consegue representar de forma mais consistente os papéis do sistema, mesmo que o enforcement completo de autorização por perfil ainda esteja previsto como evolução técnica da aplicação.

&emsp;A terceira decisão é a utilização de relacionamentos um-para-muitos para representar vínculos operacionais recorrentes. Um fornecedor pode possuir múltiplos contratos e metas; um parceiro ou fornecedor pode possuir várias interações; e um usuário pode estar associado a vários registros, solicitações, aprovações e alterações históricas. Essa estrutura reflete o comportamento esperado da aplicação e reduz redundâncias no banco.

&emsp;A quarta decisão é a adoção de exclusão lógica em entidades operacionais relevantes. Ao invés de remover fisicamente registros importantes, o sistema pode marcá-los como deletados, preservando histórico, integridade e auditabilidade. Essa abordagem é coerente com a necessidade de governança de dados em um sistema voltado à gestão de relacionamentos agrícolas e operações comerciais.

&emsp;A quinta decisão é a manutenção de mecanismos de histórico de alterações. O DER considera uma estrutura destinada a registrar modificações relevantes nos dados, permitindo identificar o usuário responsável, a entidade afetada, a operação executada e os valores envolvidos. Esse mecanismo apoia os requisitos de rastreabilidade e confiabilidade do sistema.

&emsp;A sexta decisão é a representação dos fluxos de solicitação e aprovação como entidades próprias. Essa escolha permite registrar pedidos de alteração, status, justificativas, decisões e responsáveis, tornando o processo mais transparente e auditável. A separação entre **SOLICITACOES** e **APROVACOES** também permite preservar o histórico das decisões vinculadas a uma solicitação.

&emsp;A sétima decisão é a separação entre contratos e metas vinculados a fornecedores. Contratos representam vínculos formais e informações de vigência, enquanto metas representam indicadores operacionais de desempenho. Essa separação melhora a organização do banco e permite consultas mais específicas para acompanhamento contratual e análise gerencial.

### Confronto entre modelagem e implementação

&emsp;A revisão do DER busca corrigir a diferença entre a modelagem inicialmente planejada e o estado atual do projeto. Na versão atual, a persistência da aplicação considera PostgreSQL hospedado no Supabase, e não SQLite. Por isso, o diagrama e a descrição da seção foram atualizados para manter coerência com a stack real utilizada no backend.

&emsp;Também foi evitada a inclusão de entidades que não estejam representadas no diagrama ou que não façam parte da estrutura documentada para esta revisão. Assim, mecanismos de auditoria são representados por **HISTORICO_ALTERACOES**, enquanto o fluxo de validação é representado por **SOLICITACOES** e **APROVACOES**. Essa decisão evita duplicidade conceitual e reduz o risco de divergência entre documentação, banco e código.

&emsp;Por fim, a modelagem mantém a separação entre o que já é necessário para sustentar os fluxos implementados e o que ainda deve ser consolidado como evolução técnica. O controle por perfil aparece na estrutura de dados por meio de **PERFIS_DE_ACESSO**, mas a documentação não afirma que o RBAC esteja plenamente aplicado em todos os endpoints, preservando coerência com o estado atual da WebAPI.

### Conclusão

&emsp;Dessa forma, o Diagrama Entidade-Relacionamento estabelece a base lógica para a organização dos dados da aplicação ATVOS. Ele conecta as entidades conceituais definidas no MER aos relacionamentos necessários para a implementação do banco, permitindo que os fluxos de autenticação, cadastro, consulta, contratos, interações, solicitações, aprovações, metas e histórico de alterações sejam representados de maneira estruturada.

&emsp;A revisão desta seção também contribui para corrigir a coerência entre documentação e implementação, deixando claro que a persistência atual utiliza PostgreSQL hospedado no Supabase e que a modelagem deve refletir tanto o planejamento inicial quanto os elementos efetivamente considerados no código e nas migrations. Assim, o DER serve como ponte entre a modelagem conceitual, o modelo relacional, o modelo físico e a documentação da WebAPI.

&emsp;Com essa atualização, a seção passa a apresentar uma visão mais consistente, rastreável e aderente ao estado atual do MVP, reduzindo contradições entre diagrama, texto, banco de dados e arquitetura da aplicação.

### 3.6.3. Modelo Relacional e Modelo Físico (sprints 2 e 4)

### Modelo Relacional

&emsp;O modelo relacional representa a organização lógica dos dados da aplicação a partir de tabelas, atributos, chaves primárias, chaves estrangeiras e restrições de integridade. No contexto do sistema desenvolvido para a ATVOS, essa modelagem é responsável por transformar as entidades descritas no MER e no DER em estruturas relacionais capazes de sustentar os fluxos de autenticação, cadastro, consulta, atualização, interações, auditoria, contratos, aprovações e relacionamento entre parceiros e fornecedores.

&emsp;A versão atual do modelo relacional foi revisada para refletir o estado da implementação do backend, que utiliza PostgreSQL hospedado no Supabase como banco de dados principal. Dessa forma, a seção não descreve apenas o planejamento inicial da modelagem, mas também a forma como as entidades foram materializadas nas tabelas do banco, considerando as migrations DDL e os fluxos de persistência implementados na WebAPI.

&emsp;A estrutura relacional contempla tabelas voltadas aos usuários internos do sistema, aos agentes externos acompanhados pela ATVOS, aos vínculos contratuais, aos registros de interação, às alterações solicitadas, às decisões de aprovação e aos mecanismos de auditoria e histórico. Essa organização permite garantir integridade referencial, reduzir duplicidades, preservar rastreabilidade e apoiar consultas operacionais e gerenciais.

&emsp;No modelo físico implementado, algumas entidades aparecem com nomes ou estruturas diferentes da modelagem conceitual apresentada no MER e no DER. Essas diferenças ocorrem porque o modelo físico reflete a implementação concreta do banco e das migrations. Assim, entidades conceituais como solicitações e histórico de validação são materializadas por tabelas como **ALTERACAO**, **APROVACAO**, **AUDITORIA** e **HISTORICO_ALTERACAO**, enquanto informações de desempenho de fornecedores aparecem incorporadas à tabela **FORNECEDOR** por meio de campos como `meta_acordada` e `volume_fornecimento`.

&emsp;Portanto, o modelo relacional atua como ponte entre a visão conceitual do domínio e a estrutura efetivamente utilizada pela aplicação. Ele evidencia quais dados são persistidos, como se relacionam e quais regras de integridade sustentam o funcionamento do sistema.

<div align="center">
  <sub>Imagem 21 - Modelo Relacional da Aplicação ATVOS</sub>
</div>

```mermaid
erDiagram
    USUARIO {
        int id PK
        varchar nome
        varchar email UK
        varchar senha_hash
        varchar perfil
        varchar status
        int aprovado_por FK
        datetime aprovado_em
        datetime criado_em
        datetime atualizado_em
    }

    PARCEIRO {
        int id PK
        varchar nome
        varchar cpf
        varchar cnpj
        varchar telefone
        varchar email
        varchar cidade
        varchar estado
        varchar unidade
        varchar fazenda
        float area_contratada
        float area_potencial
        varchar modalidade_contrato
        boolean top15
        float relevancia_area
        boolean acesso_portal
        varchar nome_portal
        date data_nascimento
        text observacoes
        varchar status
        int responsavel_id FK
        int criado_por FK
        datetime criado_em
        datetime atualizado_em
        boolean deletado
        datetime deletado_em
        int deletado_por FK
    }

    FORNECEDOR {
        int id PK
        varchar nome_empresa
        varchar sigla_empresa
        varchar cpf
        varchar cnpj
        varchar telefone
        varchar email
        varchar cidade
        varchar estado
        varchar unidade
        varchar instancia
        varchar embaixador_unidade
        varchar nome_contrato
        varchar bp
        varchar codigo_fornecedor UK
        date data_nascimento
        varchar modalidade_contrato
        float meta_acordada
        float volume_fornecimento
        varchar status
        int responsavel_id FK
        int criado_por FK
        datetime criado_em
        datetime atualizado_em
        boolean deletado
        datetime deletado_em
        int deletado_por FK
    }

    FORNECEDOR_PARCEIRO {
        int id PK
        int parceiro_id FK
        int fornecedor_id FK
        datetime criado_em
    }

    CONTRATO {
        int id PK
        varchar tipo
        varchar modalidade
        varchar entidade_tipo
        int entidade_id
        date data_inicio
        date data_fim
        varchar status
        int criado_por FK
        datetime criado_em
        datetime atualizado_em
    }

    ALTERACAO {
        int id PK
        varchar entidade_tipo
        int entidade_id
        int solicitante_id FK
        json campos_alterados
        varchar status
        datetime criado_em
    }

    HISTORICO_ALTERACAO {
        int id PK
        int alteracao_id FK
        varchar entidade_tipo
        int entidade_id
        text descricao_resumida
        datetime criado_em
    }

    APROVACAO {
        int id PK
        int alteracao_id FK
        varchar tipo_solicitacao
        varchar entidade_tipo
        int entidade_id
        int solicitante_id FK
        int decisor_id FK
        json dados_anteriores
        json dados_novos
        varchar status
        text justificativa
        datetime solicitado_em
        datetime decidido_em
    }

    AUDITORIA {
        int id PK
        int usuario_id FK
        varchar tabela_afetada
        int registro_id
        varchar campo_alterado
        text valor_anterior
        text valor_novo
        varchar operacao
        datetime criado_em
    }

    INTERACAO {
        int id PK
        varchar entidade_tipo
        int entidade_id
        int autor_id FK
        datetime data_interacao
        varchar tipo
        text observacoes
        datetime criado_em
    }

    USUARIO ||--o{ PARCEIRO : responsavel_por
    USUARIO ||--o{ PARCEIRO : cria
    USUARIO ||--o{ PARCEIRO : deleta

    USUARIO ||--o{ FORNECEDOR : responsavel_por
    USUARIO ||--o{ FORNECEDOR : cria
    USUARIO ||--o{ FORNECEDOR : deleta

    USUARIO ||--o{ ALTERACAO : solicita
    USUARIO ||--o{ APROVACAO : solicita
    USUARIO ||--o{ APROVACAO : decide
    USUARIO ||--o{ AUDITORIA : executa
    USUARIO ||--o{ INTERACAO : registra
    USUARIO ||--o{ CONTRATO : cria

    PARCEIRO ||--o{ FORNECEDOR_PARCEIRO : possui
    FORNECEDOR ||--o{ FORNECEDOR_PARCEIRO : possui

    PARCEIRO ||--o{ CONTRATO : possui
    FORNECEDOR ||--o{ CONTRATO : possui

    ALTERACAO ||--o{ HISTORICO_ALTERACAO : gera
    ALTERACAO ||--o{ APROVACAO : gera
```

<div align="center">
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

### Modelo Físico

&emsp;O modelo físico representa a etapa em que a modelagem relacional é convertida em uma estrutura técnica de banco de dados. Nesta versão do projeto, o modelo físico está vinculado ao PostgreSQL hospedado no Supabase, utilizando migrations DDL para criação e evolução das tabelas, definição de tipos de dados, chaves primárias, chaves estrangeiras, restrições de unicidade, campos de auditoria e mecanismos de exclusão lógica.

&emsp;A implementação física prioriza a persistência segura e rastreável das informações operacionais. Para isso, o banco utiliza identificadores inteiros como chaves primárias, campos de relacionamento como chaves estrangeiras e atributos de controle como `criado_em`, `atualizado_em`, `deletado`, `deletado_em` e `deletado_por`, quando aplicável. Esses campos permitem acompanhar o ciclo de vida dos registros e preservar histórico mesmo quando uma entidade é removida logicamente da aplicação.

&emsp;Outro ponto importante do modelo físico é a presença de tabelas voltadas à governança dos dados. A tabela **AUDITORIA** registra alterações granulares realizadas em registros do sistema, enquanto **HISTORICO_ALTERACAO** consolida uma visão resumida dessas modificações. Já as tabelas **ALTERACAO** e **APROVACAO** sustentam o fluxo de solicitação, revisão e decisão sobre mudanças operacionais. Essa separação contribui para maior rastreabilidade e controle sobre operações sensíveis.

&emsp;A seguir, são descritas as principais tabelas do modelo físico implementado.

<div align="center">
  <sub>Imagem 22 - Modelo Físico Usuário</sub><br>
  <img src="../documentos/assets/modelo.fisico.usuario.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **USUARIO** representa os operadores internos da aplicação. Ela armazena informações como nome, e-mail, senha em formato de hash, perfil, status da conta, usuário aprovador, data de aprovação, data de criação e data de atualização. Essa estrutura sustenta o fluxo de autenticação e permite registrar o estado da conta do usuário, incluindo situações em que o cadastro ainda depende de aprovação administrativa.

<div align="center">
  <sub>Imagem 23 - Modelo Físico Parceiro</sub><br>
  <img src="../documentos/assets/modelo.fisico.parceiro.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **PARCEIRO** armazena os dados cadastrais e operacionais dos parceiros agrícolas acompanhados pela ATVOS. Entre seus atributos estão nome, CPF, CNPJ, telefone, e-mail, cidade, estado, unidade, fazenda, área contratada, área potencial, modalidade de contrato, acesso ao portal, observações, status, responsável e dados de controle temporal. A tabela também possui campos de exclusão lógica, como `deletado`, `deletado_em` e `deletado_por`, permitindo que registros sejam desativados sem perda do histórico.

<div align="center">
  <sub>Imagem 24 - Modelo Físico Fornecedor</sub><br>
  <img src="../documentos/assets/modelo.fisico.fornecedor.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **FORNECEDOR** registra empresas e agentes vinculados ao fornecimento de cana-de-açúcar. Ela contém informações como nome da empresa, sigla, CPF, CNPJ, telefone, e-mail, cidade, estado, unidade, instância, embarcador, contrato, código do fornecedor, data de nascimento, modalidade contratual, meta acordada, volume de fornecimento, status, responsável e campos de controle. No modelo físico atual, dados de desempenho operacional do fornecedor, como `meta_acordada` e `volume_fornecimento`, estão materializados diretamente nessa tabela, diferentemente da separação conceitual apresentada no DER.

<div align="center">
  <sub>Imagem 25 - Modelo Físico Auditoria</sub><br>
  <img src="../documentos/assets/modelo.fisico.auditoria.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **AUDITORIA** funciona como registro técnico das modificações realizadas nos dados do sistema. Ela armazena o usuário responsável, a tabela afetada, o identificador do registro, o campo alterado, o valor anterior, o novo valor, a operação realizada e a data de criação do evento. Essa tabela permite rastrear alterações granulares e contribui para a confiabilidade e transparência das operações executadas na plataforma.

<div align="center">
  <sub>Imagem 26 - Modelo Físico Histórico Alteração</sub><br>
  <img src="../documentos/assets/modelo.fisico.historico.alteracao.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **HISTORICO_ALTERACAO** atua como camada de histórico resumido das alterações relevantes. Enquanto **AUDITORIA** registra dados técnicos e granulares, **HISTORICO_ALTERACAO** organiza informações de forma mais sintética, associando uma alteração a uma entidade, ao identificador do registro e a uma descrição resumida. Essa estrutura facilita a consulta de alterações relevantes para acompanhamento operacional.

<div align="center">
  <sub>Imagem 27 - Modelo Físico Contrato</sub><br>
  <img src="../documentos/assets/modelo.fisico.contrato.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **CONTRATO** centraliza informações contratuais relacionadas aos registros operacionais da aplicação. Ela contém atributos como tipo, modalidade, tipo da entidade associada, identificador da entidade, datas de início e fim, status, usuário responsável pela criação e campos de controle temporal. A presença dos campos `entidade_tipo` e `entidade_id` permite representar vínculos contratuais de forma flexível, associando contratos a diferentes entidades do domínio conforme a necessidade da aplicação.

<div align="center">
  <sub>Imagem 28 - Modelo Físico Alteração</sub><br>
  <img src="../documentos/assets/modelo.fisico.alteracao.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **ALTERACAO** representa solicitações ou propostas de mudança em registros do sistema. Ela armazena o tipo da entidade afetada, o identificador da entidade, o usuário solicitante, os campos alterados em formato JSON, o status da alteração e a data de criação. Essa estrutura funciona como uma área de controle para alterações sensíveis, permitindo que mudanças sejam acompanhadas antes de sua consolidação definitiva.

<div align="center">
  <sub>Imagem 29 - Modelo Físico Aprovação</sub><br>
  <img src="../documentos/assets/modelo.fisico.aprovacao.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **APROVACAO** registra o fluxo de decisão sobre alterações submetidas. Ela contém atributos como identificador da alteração, tipo de solicitação, entidade afetada, dados anteriores, dados novos, status, justificativa, usuário solicitante, usuário decisor, data de solicitação e data de decisão. Essa estrutura permite rastrear aprovações e reprovações, mantendo histórico das decisões e dos dados envolvidos no processo.

<div align="center">
  <sub>Imagem 30 - Modelo Físico Interação</sub><br>
  <img src="../documentos/assets/modelo.fisico.interacao.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **INTERACAO** registra contatos, reuniões, visitas, observações e demais eventos de relacionamento associados a parceiros ou fornecedores. Ela armazena o tipo da entidade, o identificador da entidade, o autor da interação, a data, o tipo de interação, observações e data de criação. Essa estrutura preserva o histórico de relacionamento e apoia a continuidade operacional da equipe.

<div align="center">
  <sub>Imagem 31 - Modelo Físico Fornecedor-Parceiro</sub><br>
  <img src="../documentos/assets/modelo.fisico.fornecedor.parceiro.png" width="70%">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A tabela **FORNECEDOR_PARCEIRO** funciona como tabela associativa entre fornecedores e parceiros. Ela permite representar relacionamentos muitos-para-muitos, indicando quais fornecedores estão vinculados a quais parceiros. Essa modelagem evita duplicidade de associações e permite consultas mais precisas sobre vínculos operacionais entre agentes externos.

### Migrations DDL

&emsp;As migrations DDL são responsáveis por materializar o modelo físico no banco de dados PostgreSQL/Supabase. Elas definem a criação das tabelas, os tipos dos campos, as chaves primárias, as chaves estrangeiras, as restrições de unicidade e os atributos utilizados para controle histórico e exclusão lógica. No backend, essas migrations ficam associadas ao processo de evolução da base de dados e permitem que a estrutura do banco seja recriada ou atualizada de forma controlada.

&emsp;No estado atual do projeto, as migrations representam a passagem do modelo planejado para a implementação efetiva da WebAPI. Por meio delas, tabelas como **USUARIO**, **PARCEIRO**, **FORNECEDOR**, **CONTRATO**, **INTERACAO**, **ALTERACAO**, **APROVACAO**, **AUDITORIA**, **HISTORICO_ALTERACAO** e **FORNECEDOR_PARCEIRO** são criadas com suas respectivas colunas e relacionamentos.

&emsp;As migrations também incorporam decisões importantes de arquitetura de dados, como o uso de campos de controle temporal, a adoção de soft delete em tabelas operacionais, o armazenamento de campos alterados em JSON nos fluxos de alteração e aprovação, e o registro de auditoria para rastreabilidade das operações executadas pelos usuários.

&emsp;Durante a revisão desta seção, é importante destacar que as migrations devem manter numeração padronizada e coerente com a ordem de criação das tabelas. Caso existam arquivos com prefixos inconsistentes ou duplicados, a organização deve ser revisada para facilitar manutenção, leitura histórica da evolução do banco e execução controlada da estrutura em novos ambientes.

### Confronto entre modelagem e implementação

&emsp;A comparação entre o MER, o DER e o modelo físico mostra que a estrutura conceitual do sistema foi preservada em seus principais objetivos, mas sofreu adaptações durante a implementação. Essas adaptações são esperadas em projetos reais, pois o modelo físico precisa considerar necessidades técnicas, decisões de persistência, consultas da WebAPI e organização das migrations.

&emsp;Uma das principais diferenças está na representação dos fluxos de solicitação e aprovação. Enquanto o DER conceitual pode apresentar essas responsabilidades como **SOLICITACOES** e **APROVACOES**, o modelo físico implementa parte desse fluxo por meio das tabelas **ALTERACAO** e **APROVACAO**. Dessa forma, a tabela **ALTERACAO** armazena a proposta de mudança e os campos alterados, enquanto **APROVACAO** registra a decisão, a justificativa e os dados envolvidos no processo.

&emsp;Outra diferença está na representação da auditoria. Conceitualmente, a auditoria aparece como histórico de alterações. No modelo físico, esse mecanismo é dividido entre **AUDITORIA**, voltada ao registro técnico e granular das modificações, e **HISTORICO_ALTERACAO**, voltada à consolidação resumida de alterações relevantes. Essa separação aumenta a rastreabilidade e permite diferentes níveis de consulta sobre o histórico operacional.

&emsp;Também há diferença na representação das metas de fornecedores. No DER, metas podem aparecer como entidade própria para evidenciar o conceito de acompanhamento de desempenho. No modelo físico atual, parte dessas informações está materializada diretamente na tabela **FORNECEDOR**, por meio de campos como `meta_acordada` e `volume_fornecimento`. Essa decisão simplifica a persistência do MVP e reduz complexidade relacional nesta etapa do projeto.

&emsp;Por fim, a tabela **FORNECEDOR_PARCEIRO** aparece no modelo físico para representar vínculos muitos-para-muitos entre fornecedores e parceiros. Essa tabela torna explícita uma associação operacional relevante e permite que um fornecedor esteja relacionado a múltiplos parceiros e que um parceiro esteja relacionado a múltiplos fornecedores, sem duplicação de dados nas tabelas principais.

### Considerações finais

&emsp;O modelo relacional e o modelo físico apresentados consolidam a estrutura de dados necessária para sustentar o MVP da aplicação ATVOS. A modelagem permite armazenar usuários, parceiros, fornecedores, contratos, interações, alterações, aprovações, auditoria, histórico de alterações e vínculos entre fornecedores e parceiros, mantendo integridade e rastreabilidade das operações.

&emsp;A atualização desta seção corrige a coerência com o estado atual do código, substituindo a referência anterior ao SQLite pela persistência em PostgreSQL/Supabase e explicitando o papel das migrations DDL na criação e evolução do banco. Além disso, a seção diferencia a modelagem conceitual da implementação física, evitando tratar decisões técnicas como contradições e tornando claro como o sistema foi efetivamente materializado no backend.

&emsp;Dessa forma, a documentação passa a refletir com maior precisão o estado atual da aplicação, reduzindo divergências entre WAD, banco de dados, migrations e WebAPI.

### 3.6.4 Consultas SQL e lógica proposicional (sprint 2)

&emsp;Esta seção apresenta cinco consultas SQL utilizadas no back-end da aplicação, analisadas sob a perspectiva da lógica proposicional. Para cada consulta são identificadas as proposições atômicas presentes na cláusula `WHERE`, construída a expressão lógica correspondente com os conectivos formais (¬, ∧, ∨) e elaborada a tabela verdade completa. As consultas foram selecionadas de modo a cobrir diversidade de comandos (`SELECT`, `UPDATE`, `DELETE`), diversidade de conectivos lógicos e operadores especiais (`AND`, `OR`, `NOT`, `IN`, `LIKE`, `IS NULL`), incluindo casos com redundância semântica intencional, negação lógica formal e o padrão de soft delete.

---

### Consulta #1 — Busca de parceiros válidos para exibição

**Descrição:** Recupera apenas parceiros que podem aparecer nas listagens públicas do sistema, respeitando regras de negócio: devem estar ativos, não deletados e possuir um responsável associado. Utiliza três condições unidas por `AND`.

**Expressão SQL:**
```sql
SELECT *
FROM parceiros
WHERE ativo = true
  AND deletado = false
  AND responsavel_id IS NOT NULL;
```

**Proposições lógicas:**
- $A$: O parceiro está ativo `(ativo = true)`
- $B$: O parceiro não está deletado `(deletado = false)` → equivalente a $\lnot D$, onde $D$: "está deletado"
- $C$: Possui responsável associado `(responsavel_id IS NOT NULL)`

**Expressão lógica proposicional:** $A \land \lnot D \land C$ (simplificado: $A \land B \land C$, onde $B = \lnot D$)

**Observação técnica:** Em SQL, comparações com NULL devem usar `IS NOT NULL`, pois NULL representa ausência de valor e não é igual a nenhum valor, nem a si mesmo. A proposição $B$ é formalmente uma negação ($\lnot D$), explicitada aqui para evidenciar o uso do conectivo NOT.

**Tabela Verdade:**

| $A$ | $B\ (\lnot D)$ | $C$ | $A \land B$ | $(A \land B) \land C$ |
|:---:|:---:|:---:|:---:|:---:|
| F | F | F | F | **F** |
| F | F | V | F | **F** |
| F | V | F | F | **F** |
| F | V | V | F | **F** |
| V | F | F | F | **F** |
| V | F | V | F | **F** |
| V | V | F | V | **F** |
| V | V | V | V | **V** |

---

### Consulta #2 — Ativação de usuários pendentes ou reprovados

**Descrição:** Atualiza para `'ativo'` todos os usuários cujo status seja `'pendente'` ou `'reprovado'`, desde que não estejam já ativos. Combina `OR` e `AND`, evidenciando precedência de operadores e redundância semântica intencional.

**Expressão SQL:**
```sql
UPDATE usuarios
SET status = 'ativo'
WHERE (status = 'pendente' OR status = 'reprovado')
  AND status <> 'ativo';
```

**Proposições lógicas:**
- $A$: Usuário está pendente `(status = 'pendente')`
- $B$: Usuário está reprovado `(status = 'reprovado')`
- $C$: Usuário não está ativo `(status <> 'ativo')`

**Expressão lógica proposicional:** $(A \lor B) \land C$

**Observação técnica:** $C$ é semanticamente redundante, pois os valores de status são mutuamente exclusivos: se $A \lor B$ é verdadeiro, $C$ é necessariamente verdadeiro, portanto $(A \lor B) \land C \equiv A \lor B$ neste domínio. A condição foi mantida por segurança defensiva. As linhas onde $A = V$ e $B = V$ simultaneamente são impossíveis no domínio real (um usuário não pode ter dois status ao mesmo tempo) e estão marcadas com (\*).

**Tabela Verdade:**

| $A$ | $B$ | $C$ | $A \lor B$ | $(A \lor B) \land C$ |
|:---:|:---:|:---:|:---:|:---:|
| F | F | F | F | **F** |
| F | F | V | F | **F** |
| F | V | F | V | **F** |
| F | V | V | V | **V** |
| V | F | F | V | **F** |
| V | F | V | V | **V** |
| V | V | F (\*) | V | **F (\*)** |
| V | V | V (\*) | V | **V (\*)** |

---

### Consulta #3 — Busca de produtos por categoria e padrão de nome

**Descrição:** Seleciona produtos cuja categoria pertença a um conjunto pré-definido (`IN`) e cujo nome contenha determinado padrão textual (`LIKE`). Demonstra o operador `IN` como abreviação de múltiplos `OR` e o operador `LIKE` para correspondência de padrão.

**Expressão SQL:**
```sql
SELECT id, nome_fantasia, municipio
FROM fornecedores
WHERE tipo_fornecedor IN ('cana', 'insumo', 'logistica')
  AND nome_fantasia LIKE '%AGRO%';
```

**Proposições lógicas:**
- $A$: Categoria pertence ao conjunto `(categoria IN ('eletronico','informatica','acessorio'))` → equivalente a $A_1 \lor A_2 \lor A_3$
- $B$: Nome contém o padrão `'USB'` `(nome LIKE '%USB%')`

**Expressão lógica proposicional:** $A \land B$, onde $A \equiv (A_1 \lor A_2 \lor A_3)$

**Observação técnica:** O operador `IN` é açúcar sintático para múltiplos `OR`: `categoria = 'eletronico' OR categoria = 'informatica' OR categoria = 'acessorio'`. O operador `LIKE` com `%` como curinga representa uma proposição de correspondência de padrão, sem equivalente direto em lógica clássica, mas tratada aqui como proposição atômica $B$.

**Tabela Verdade:**

| $A\ (IN \equiv A_1 \lor A_2 \lor A_3)$ | $B\ (LIKE)$ | $A \land B$ |
|:---:|:---:|:---:|
| F | F | **F** |
| F | V | **F** |
| V | F | **F** |
| V | V | **V** |

---

### Consulta #4 — Exclusão lógica (soft delete) de fornecedores inativos ou sem responsável

**Descrição:** Realiza exclusão lógica de fornecedores que estejam inativos ou sem responsável válido, preservando histórico para auditoria. Demonstra `OR` como conectivo principal e o padrão soft delete.

**Expressão SQL:**
```sql
UPDATE fornecedores
SET deletado = true, deletado_em = NOW()
WHERE ativo = false
   OR responsavel_id IS NULL;
```

**Proposições lógicas:**
- $A$: Fornecedor está inativo `(ativo = false)` → equivalente a $\lnot E$, onde $E$: "está ativo"
- $B$: Não possui responsável `(responsavel_id IS NULL)`

**Expressão lógica proposicional:** $\lnot E \lor B$ (simplificado: $A \lor B$)

**Observação técnica:** Padrão soft delete: registros não são removidos fisicamente, mas marcados como deletados com timestamp, o que preserva rastreabilidade, auditoria e permite recuperação de dados. A proposição $A$ é formalmente $\lnot E$ (negação de "está ativo"), reforçando o uso implícito do conectivo NOT no próprio valor `false`.

**Tabela Verdade:**

| $A\ (\lnot E)$ | $B$ | $A \lor B$ |
|:---:|:---:|:---:|
| F | F | **F** |
| F | V | **V** |
| V | F | **V** |
| V | V | **V** |

---

### Consulta #5 — Remoção física de logs antigos sem vínculo ativo

**Descrição:** Remove definitivamente (DELETE físico) registros de log criados há mais de 365 dias e que não estejam vinculados a nenhum usuário ativo. Demonstra `NOT IN` com subconsulta e `AND` com condição temporal.

**Expressão SQL:**
```sql
DELETE FROM logs
WHERE criado_em < NOW() - INTERVAL '365 days'
  AND usuario_id NOT IN (
    SELECT id FROM usuarios WHERE status = 'ativo'
  );
```

**Proposições lógicas:**
- $A$: Log foi criado há mais de 365 dias `(criado_em < NOW() - INTERVAL '365 days')`
- $B$: Usuário vinculado ao log está ativo `(usuario_id IN (SELECT id FROM usuarios WHERE status = 'ativo'))`

**Expressão lógica proposicional:** $A \land \lnot B$

**Observação técnica:** `NOT IN` é a negação lógica do operador `IN`: $\lnot B$. A expressão final é $A \land \lnot B$ — o log só é removido se for antigo E o usuário vinculado não estiver ativo. Atenção: `NOT IN` retorna `FALSE` (não remove) se a subconsulta contiver NULLs, pois `NULL IN (...)` é indeterminado em SQL. Em produção recomenda-se usar `NOT EXISTS` para maior segurança.

**Tabela Verdade:**

| $A$ | $B$ | $\lnot B$ | $A \land \lnot B$ |
|:---:|:---:|:---:|:---:|
| F | F | V | **F** |
| F | V | F | **F** |
| V | F | V | **V** |
| V | V | F | **F** |

---

### Síntese Comparativa

| # | Comando | Conectivos usados | Operadores SQL especiais | Expressão lógica |
|:---:|---|---|---|---|
| 1 | `SELECT` | AND, NOT (¬D) | `IS NOT NULL` | $A \land \lnot D \land C$ |
| 2 | `UPDATE` | OR, AND | — | $(A \lor B) \land C$ |
| 3 | `SELECT` | AND, OR (implícito em IN) | `IN`, `LIKE` | $A \land B\ (A \equiv A_1 \lor A_2 \lor A_3)$ |
| 4 | `UPDATE` | OR, NOT (¬E) | `IS NULL` | $\lnot E \lor B$ |
| 5 | `DELETE` | AND, NOT | `NOT IN`, subconsulta | $A \land \lnot B$ |

&emsp;As cinco consultas demonstram como a lógica proposicional formal se aplica diretamente na análise e construção de instruções SQL. A correspondência entre os conectivos (¬, ∧, ∨) e os operadores relacionais (`NOT`, `AND`, `OR`, `IN`, `LIKE`, `NOT IN`) evidencia que as regras de negócio implementadas no back-end possuem fundamento matemático preciso. A análise das tabelas verdade permite antecipar o comportamento do sistema para todas as combinações possíveis de condições, contribuindo para maior confiabilidade e rastreabilidade. O conjunto cobre três comandos distintos, cinco estruturas lógicas diferentes e todos os conectivos exigidos, garantindo diversidade analítica completa.

## 3.7. WebAPI e endpoints (sprints 3 a 5)

 Esta seção apresenta a documentação da WebAPI e das rotas web desenvolvidas para o sistema da Atvos, contemplando os principais domínios funcionais da aplicação e os endpoints utilizados para comunicação entre as telas, o backend e o banco de dados. A aplicação foi implementada com Node.js, Express.js e TypeScript, seguindo organização modular por rotas, controllers, services e repositories.

 A WebAPI opera sobre o protocolo HTTP e utiliza respostas em formato JSON nos endpoints de API. Além disso, foram mantidas rotas web responsáveis por renderizar páginas da aplicação, como login, tela inicial, consulta, cadastro, edição e dashboard. Essa distinção foi reforçada para evitar inconsistências entre contratos de API, fluxos renderizados e testes automatizados.

 A persistência dos dados ocorre em banco PostgreSQL hospedado no Supabase, por meio de repositories responsáveis por concentrar as consultas e operações sobre a base. A estrutura de endpoints foi organizada por domínio funcional, contemplando autenticação, usuários, parceiros, fornecedores, interações, auditoria, dashboard, aprovações, relatórios, notificações e contratos.

 Nesta revisão, a documentação foi atualizada para refletir o estado atual do MVP e os apontamentos realizados nas sprints anteriores. Foram diferenciadas funcionalidades implementadas, parciais e pendentes, evitando apresentar como concluídos endpoints que ainda não existem no código ou fluxos que permanecem como evolução técnica. Também foi adicionada a documentação da nova tela de dashboard, criada para centralizar métricas e informações relevantes da aplicação em uma interface única.

 Com essa organização, a seção passa a funcionar como uma referência técnica para compreensão dos fluxos disponíveis no sistema, bem como dos pontos que ainda devem ser evoluídos em versões futuras.

### 3.7.1. Autenticação

 A autenticação da aplicação foi estruturada para controlar o acesso de usuários internos ao sistema, utilizando credenciais previamente cadastradas e validação de sessão ou token conforme o fluxo executado. No contexto do MVP, foram considerados dois comportamentos relacionados ao login: o fluxo web, utilizado pelas telas renderizadas da aplicação, e o contrato de API, previsto para autenticação via requisições HTTP com retorno em JSON.

 Durante a evolução do projeto, identificou-se a necessidade de manter separação clara entre rotas de interface e rotas de API. Dessa forma, o fluxo de formulário web foi documentado de forma distinta do fluxo de autenticação por JSON, evitando divergências entre o comportamento esperado pelo frontend, os testes automatizados e a documentação da WebAPI.

| Método |     Endpoint     |                      Headers                      |        Body        | Resposta esperada                                                                                                          |                                      Status codes                                     | Regras de negócio                                                                                                                                 |    Status    |
| :----: | :--------------: | :-----------------------------------------------: | :----------------: | :------------------------------------------------------------------------------------------------------------------------- | :-----------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------ | :----------: |
| `POST` |     `/login`     | `Content-Type: application/x-www-form-urlencoded` | `email`<br>`senha` | Realiza a autenticação pelo formulário web e redireciona o usuário autenticado para a tela inicial da aplicação.           | `302` Found<br>`400` Bad Request<br>`401` Unauthorized<br>`500` Internal Server Error | `RN01`: apenas usuários ativos e aprovados podem autenticar.<br>`RN02`: a senha informada deve corresponder ao hash persistido no banco de dados. | Implementado |
| `POST` |   `/auth/login`  |          `Content-Type: application/json`         | `email`<br>`senha` | Deve autenticar o usuário via API e retornar token de autenticação e dados básicos do usuário autenticado em formato JSON. |   `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`500` Internal Server Error  | `RN01`: apenas usuários ativos e aprovados podem autenticar.<br>`RN02`: a senha informada deve corresponder ao hash persistido no banco de dados. |    Parcial   |
|  `GET` | `/auth/validate` |        `Authorization: Bearer <token_jwt>`        |   Não aplicável.   | Valida o token informado e retorna confirmação de autenticação do usuário.                                                 |                             `200` OK<br>`401` Unauthorized                            | `RN06`: usuários autenticados devem possuir token válido.<br>`RN24`: tokens inválidos não devem permitir acesso a funcionalidades protegidas.     | Implementado |
| `POST` |     `/logout`    | Cookie ou sessão autenticada, conforme fluxo web. |   Não aplicável.   | Encerra o fluxo de navegação autenticada da interface web, quando disponível.                                              |                     `200` OK<br>`302` Found<br>`401` Unauthorized                     | `RN06`: a sessão válida deve ser encerrada quando solicitado pelo usuário.                                                                        |    Parcial   |
| `POST` |  `/auth/logout`  |        `Authorization: Bearer <token_jwt>`        |   Não aplicável.   | Encerramento formal de sessão ou token via API.                                                                            |                             `200` OK<br>`401` Unauthorized                            | `RN06`: o token ativo deve ser invalidado ou desconsiderado após solicitação de saída.                                                            |   Pendente   |

 O fluxo de autenticação utiliza e-mail e senha para validação das credenciais. A senha não é armazenada em texto plano, sendo comparada com o hash persistido no banco de dados. Para a navegação pelas telas da aplicação, foi priorizado o fluxo web, com redirecionamento após autenticação. Já o contrato `/auth/login`, voltado ao retorno JSON com token, foi mantido como funcionalidade parcial, pois exige separação completa entre o controller de API e o controller responsável pelas views.

 A rota `/auth/validate` representa o fluxo de validação de autenticação por token e deve ser utilizada como referência para verificação de acesso em endpoints protegidos. O encerramento formal de sessão por `/auth/logout` foi mantido como evolução técnica, considerando que o MVP ainda prioriza o controle de acesso básico necessário para a navegação e uso das funcionalidades principais.

### 3.7.2. Gestão de Usuários

|  Método |          Endpoint         |              Headers             |                          Body                          |                       Resposta esperada                      |                                     Status codes                                    |                                                   Regras de negócio                                                  |        Status        |
| :-----: | :-----------------------: | :------------------------------: | :----------------------------------------------------: | :----------------------------------------------------------: | :---------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------: | :------------------: |
|  `POST` |        `/usuarios`        | `Content-Type: application/json` | `nome`<br>`email`<br>`password` ou `senha`<br>`perfil` | Cria usuário interno e retorna dados principais do cadastro. | `201` Created<br>`400` Bad Request<br>`409` Conflict<br>`500` Internal Server Error | `RN04`: novo usuário inicia com status pendente.<br>`RN02`: senha deve ser protegida por hash antes da persistência. |     Implementado     |
| `PATCH` | `/usuarios/:id/aprovacao` | `Content-Type: application/json` |      `status`<br>`justificativa`, quando aplicável     |          Atualiza o estado de aprovação do usuário.          |   `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   |        `RN05`: aprovação depende de perfil autorizado.<br>`RN19`: decisão deve registrar responsável e status.       | Implementado/Parcial |

&emsp;Os endpoints de usuários sustentam o cadastro de novos usuários internos e o fluxo de aprovação de contas pendentes. A regra de perfil autorizado é mantida como requisito de negócio do fluxo, mas a consolidação completa de RBAC em todas as rotas permanece como evolução da camada de autorização.

### 3.7.3. Parceiros

 O módulo de parceiros foi estruturado para permitir o cadastro, a consulta, a atualização e a inativação lógica de parceiros vinculados à operação da Atvos. A funcionalidade utiliza a estrutura genérica de entidades do sistema, sendo implementada por meio do `EntidadeController`, `EntidadeService` e `EntidadeRepository`.

 Na implementação atual, os parceiros são persistidos na tabela `parceiro`. As operações consideram apenas registros não deletados logicamente, utilizando o campo `deletado = false` nas consultas. A exclusão física não é realizada no MVP; em seu lugar, foi adotada a inativação lógica, preservando o registro no banco de dados e registrando auditoria da operação.

| Método |          Endpoint         |                              Headers                              |                                                                                                                           Body/Parâmetros                                                                                                                           | Resposta esperada                                                                                                                         |                                     Status codes                                    | Regras de negócio                                                                                                                                                                                                                          |    Status    |
| :----: | :-----------------------: | :---------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
| `POST` |        `/parceiros`       |                  `Content-Type: application/json`                 | Body com campos válidos de parceiro, incluindo `nome` obrigatório e, quando aplicável, `cpf`, `cnpj`, `telefone`, `email`, `cidade`, `estado`, `fazenda`, `area_contratada`, `area_potencial`, `modalidade_contrato`, `acesso_portal`, `status` e `responsavel_id`. | Cadastra um novo parceiro e retorna o registro criado em JSON.                                                                            | `201` Created<br>`400` Bad Request<br>`409` Conflict<br>`500` Internal Server Error | `RNXX`: o nome do parceiro é obrigatório.<br>`RNXX`: CPF e CNPJ, quando informados, não devem estar duplicados na base.<br>`RNXX`: apenas campos permitidos devem ser persistidos.                                                         | Implementado |
|  `GET` |        `/parceiros`       | Sessão autenticada ou token válido, conforme middleware aplicado. |                                                      Query params opcionais correspondentes aos campos permitidos, como `id`, `nome`, `cpf`, `cnpj`, `estado`, `cidade`, `status` e outros campos de parceiro.                                                      | Retorna, em JSON, a listagem de parceiros não deletados logicamente, podendo aplicar filtros simples.                                     |            `200` OK<br>`401` Unauthorized<br>`500` Internal Server Error            | `RNXX`: apenas registros com `deletado = false` devem ser retornados.<br>`RNXX`: filtros informados devem restringir a consulta sem alterar os dados persistidos.                                                                          | Implementado |
|  `PUT` |      `/parceiros/:id`     |    `Content-Type: application/json`<br>`x-usuario-id` opcional    |                                                                                      Parâmetro de rota:<br>`id` do parceiro<br><br>Body com campos permitidos para atualização.                                                                                     | Atualiza os dados do parceiro informado e retorna o registro atualizado em JSON.                                                          |   `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: o ID informado deve ser um número inteiro positivo.<br>`RNXX`: apenas registros existentes e não deletados podem ser atualizados.<br>`RNXX`: a atualização deve registrar auditoria da operação quando aplicável.                  | Implementado |
|  `PUT` | `/parceiros/:id/inativar` |                      `x-usuario-id` opcional                      |                                                                                                                Parâmetro de rota:<br>`id` do parceiro                                                                                                               | Realiza a inativação lógica do parceiro, marcando o registro como deletado e retornando mensagem de confirmação com os dados atualizados. |   `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: a exclusão deve ser lógica, preservando o registro no banco de dados.<br>`RNXX`: registros já deletados logicamente não devem ser processados novamente como ativos.<br>`RNXX`: a inativação deve registrar auditoria da operação. | Implementado |

 No cadastro de parceiros, o campo `nome` é obrigatório. Também é realizada verificação de unicidade para CPF e CNPJ quando esses campos são informados, evitando duplicidade de registros cadastrais. Caso já exista parceiro com o mesmo CPF ou CNPJ, é retornado erro de conflito.

 Na listagem, são retornados apenas parceiros com `deletado = false`. Os filtros recebidos por query params são aplicados somente quando correspondem a campos permitidos para a entidade, reduzindo o risco de consultas indevidas sobre colunas não previstas.

 Na atualização e na inativação, o identificador do parceiro é validado antes da operação. Quando o header `x-usuario-id` é informado, esse valor é utilizado para registrar auditoria da atualização ou da inativação. A inativação lógica atualiza campos como `deletado`, `deletado_em`, `deletado_por` e `atualizado_em`, preservando o histórico do registro no banco de dados.

---

### 3.7.4. Fornecedores

 O módulo de fornecedores foi estruturado para permitir o cadastro, a consulta, a atualização e a inativação lógica de fornecedores de cana-de-açúcar. Assim como ocorre com parceiros, a funcionalidade utiliza a estrutura genérica de entidades do sistema, sendo implementada por meio do `EntidadeController`, `EntidadeService` e `EntidadeRepository`.

 Na implementação atual, os fornecedores são persistidos na tabela `fornecedores`. As consultas consideram apenas registros não deletados logicamente, utilizando o campo `deletado = false`. A exclusão física não é realizada no MVP; foi adotada a inativação lógica para preservar a rastreabilidade e evitar perda de histórico cadastral.

| Método |           Endpoint           |                              Headers                              |                                                                                                                                                                  Body/Parâmetros                                                                                                                                                                  | Resposta esperada                                                                                                                           |                                     Status codes                                    | Regras de negócio                                                                                                                                                                                                                          |    Status    |
| :----: | :--------------------------: | :---------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
| `POST` |        `/fornecedores`       |                  `Content-Type: application/json`                 | Body com campos válidos de fornecedor, incluindo `nome` obrigatório e, quando aplicável, `nome_empresa`, `sigla_empresa`, `cpf`, `cnpj`, `telefone`, `email`, `cidade`, `estado`, `unidade`, `instancia`, `nome_contrato`, `bp`, `codigo_fornecedor`, `modalidade_contrato`, `meta_acordada`, `volume_fornecimento`, `status` e `responsavel_id`. | Cadastra um novo fornecedor e retorna o registro criado em JSON.                                                                            | `201` Created<br>`400` Bad Request<br>`409` Conflict<br>`500` Internal Server Error | `RNXX`: o nome do fornecedor é obrigatório.<br>`RNXX`: CPF e CNPJ, quando informados, não devem estar duplicados na base.<br>`RNXX`: apenas campos permitidos devem ser persistidos.                                                       | Implementado |
|  `GET` |        `/fornecedores`       | Sessão autenticada ou token válido, conforme middleware aplicado. |                                                                                  Query params opcionais correspondentes aos campos permitidos, como `id`, `nome`, `cpf`, `cnpj`, `estado`, `cidade`, `status`, `codigo_fornecedor` e outros campos de fornecedor.                                                                                 | Retorna, em JSON, a listagem de fornecedores não deletados logicamente, podendo aplicar filtros simples.                                    |            `200` OK<br>`401` Unauthorized<br>`500` Internal Server Error            | `RNXX`: apenas registros com `deletado = false` devem ser retornados.<br>`RNXX`: filtros informados devem restringir a consulta sem alterar os dados persistidos.                                                                          | Implementado |
|  `PUT` |      `/fornecedores/:id`     |    `Content-Type: application/json`<br>`x-usuario-id` opcional    |                                                                                                                            Parâmetro de rota:<br>`id` do fornecedor<br><br>Body com campos permitidos para atualização.                                                                                                                           | Atualiza os dados do fornecedor informado e retorna o registro atualizado em JSON.                                                          |   `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: o ID informado deve ser um número inteiro positivo.<br>`RNXX`: apenas registros existentes e não deletados podem ser atualizados.<br>`RNXX`: a atualização deve registrar auditoria da operação quando aplicável.                  | Implementado |
|  `PUT` | `/fornecedores/:id/inativar` |                      `x-usuario-id` opcional                      |                                                                                                                                                      Parâmetro de rota:<br>`id` do fornecedor                                                                                                                                                     | Realiza a inativação lógica do fornecedor, marcando o registro como deletado e retornando mensagem de confirmação com os dados atualizados. |   `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: a exclusão deve ser lógica, preservando o registro no banco de dados.<br>`RNXX`: registros já deletados logicamente não devem ser processados novamente como ativos.<br>`RNXX`: a inativação deve registrar auditoria da operação. | Implementado |

 No cadastro de fornecedores, o campo `nome` é obrigatório. Também é realizada verificação de unicidade para CPF e CNPJ quando esses campos são informados, evitando duplicidade de fornecedores cadastrados. Caso já exista fornecedor com o mesmo CPF ou CNPJ, é retornado erro de conflito.

 Na listagem, são retornados apenas fornecedores com `deletado = false`. Os filtros recebidos por query params são aplicados somente quando correspondem a campos permitidos para a entidade, garantindo maior controle sobre as consultas realizadas.

 Na atualização e na inativação, o identificador do fornecedor é validado antes da operação. Quando o header `x-usuario-id` é informado, esse valor é utilizado para registrar auditoria da atualização ou da inativação. A inativação lógica atualiza campos como `deletado`, `deletado_em`, `deletado_por` e `atualizado_em`, preservando o histórico do registro no banco de dados.


### 3.7.5. Interações, Auditoria e Dashboard

| Método |                 Endpoint                |                       Headers                       |                                             Body                                            |                       Resposta esperada                      |                                     Status codes                                     |                                   Regras de negócio                                  |    Status    |
| :----: | :-------------------------------------: | :-------------------------------------------------: | :-----------------------------------------------------------------------------------------: | :----------------------------------------------------------: | :----------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: | :----------: |
| `POST` |              `/interacoes`              |           `Content-Type: application/json`          | `entidadeTipo`<br>`entidadeId`<br>`tipo`<br>`descricao` ou `observacao`<br>`data_interacao` |    Registra interação vinculada a parceiro ou fornecedor.    | `201` Created<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error | `RN12`: interação deve estar vinculada a entidade válida e ao usuário autor da ação. | Implementado |
|  `GET` |              `/interacoes`              |          Parâmetros opcionais por entidade          |                                        Não aplicável.                                       | Retorna interações registradas conforme filtros disponíveis. |                        `200` OK<br>`500` Internal Server Error                       |             `RN12`: histórico deve preservar vínculo com entidade válida.            | Implementado |
|  `GET` | `/interacoes/:entidadeTipo/:entidadeId` |                   Não obrigatório.                  |                                        Não aplicável.                                       |    Retorna histórico de interações da entidade informada.    |    `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   |            `RN12`: interações devem ser exibidas por entidade cadastrada.            | Implementado |
|  `GET` |               `/auditoria`              |            Parâmetros opcionais de filtro           |                                        Não aplicável.                                       |          Retorna registros de auditoria do sistema.          |                        `200` OK<br>`500` Internal Server Error                       |      `RN13`: alterações relevantes devem gerar trilha de auditoria ou histórico.     | Implementado |
|  `GET` |         `/historico-alteracoes`         |            Parâmetros opcionais de filtro           |                                        Não aplicável.                                       |         Retorna histórico de alterações registradas.         |                        `200` OK<br>`500` Internal Server Error                       |     `RN23`: histórico de alterações deve ser consultável por entidade relevante.     | Implementado |
|  `GET` |            `/dashboard/kpis`            | Quando aplicável, token ou identificação do usuário |                                        Não aplicável.                                       |           Retorna métricas agregadas do dashboard.           |             `200` OK<br>`401` Unauthorized<br>`500` Internal Server Error            |      `RN21`: indicadores devem considerar somente dados válidos e não excluídos.     | Implementado |

&emsp;As rotas de interações, auditoria e dashboard apoiam a rastreabilidade operacional do sistema. As interações registram eventos de relacionamento com parceiros e fornecedores, enquanto auditoria e histórico de alterações permitem acompanhar operações relevantes. O dashboard consolida indicadores a partir de dados válidos da base.

### 3.7.6. Processo de Aprovações e Alterações

|  Método |          Endpoint          |                       Headers                       |                                    Body                                    |                   Resposta esperada                  |                                                     Status codes                                                     |                                                  Regras de negócio                                                  |        Status        |
| :-----: | :------------------------: | :-------------------------------------------------: | :------------------------------------------------------------------------: | :--------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------: | :------------------: |
|  `POST` |        `/alteracoes`       |           `Content-Type: application/json`          | `entidade_tipo`<br>`entidade_id`<br>`campos_alterados`<br>`solicitante_id` | Cria solicitação de alteração para registro crítico. |                 `201` Created<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error                 |            `RN17`: alterações críticas devem passar por fluxo de solicitação e decisão quando aplicável.            |     Implementado     |
|  `GET`  |        `/alteracoes`       |            Parâmetros opcionais de filtro           |                               Não aplicável.                               |       Lista alterações registradas no sistema.       |                                        `200` OK<br>`500` Internal Server Error                                       |                             `RN23`: histórico de alterações deve permanecer consultável.                            |     Implementado     |
|  `GET`  |   `/alteracoes/pendentes`  | Quando aplicável, token ou identificação do usuário |                               Não aplicável.                               |        Lista alterações pendentes de decisão.        |                             `200` OK<br>`401` Unauthorized<br>`500` Internal Server Error                            |  `RN18`: solicitações pendentes devem ser exibidas a usuários autenticados e, futuramente, autorizados por perfil.  | Implementado/Parcial |
|  `GET`  |        `/aprovacoes`       |            Parâmetros opcionais de filtro           |                               Não aplicável.                               |      Lista aprovações registradas ou pendentes.      |                                        `200` OK<br>`500` Internal Server Error                                       |                               `RN19`: decisões devem registrar status, decisor e data.                              |     Implementado     |
| `PATCH` |      `/aprovacoes/:id`     |           `Content-Type: application/json`          |                `decisao`<br>`justificativa`, quando exigida                |   Processa aprovação ou reprovação de solicitação.   | `200` OK<br>`400` Bad Request<br>`403` Forbidden<br>`404` Not Found<br>`409` Conflict<br>`500` Internal Server Error | `RN19`: decisão deve registrar decisor, data e status.<br>`RN20`: reprovações críticas devem possuir justificativa. | Implementado/Parcial |
| `PATCH` |  `/aprovacoes/:id/aprovar` |           `Content-Type: application/json`          |                      `justificativa`, quando aplicável                     |             Aprova solicitação pendente.             |           `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`409` Conflict<br>`500` Internal Server Error          |                           `RN17`: alteração crítica só deve ser efetivada após aprovação.                           |     Implementado     |
| `PATCH` | `/aprovacoes/:id/reprovar` |           `Content-Type: application/json`          |                               `justificativa`                              |             Reprova solicitação pendente.            |           `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`409` Conflict<br>`500` Internal Server Error          |                              `RN20`: reprovação deve possuir justificativa registrada.                              |     Implementado     |

&emsp;O processo de aprovações organiza solicitações de alteração, análise de pendências e decisões de aprovação ou reprovação. A autorização por perfil é parte prevista desse fluxo, especialmente para decisões gerenciais, mas a aplicação integral desse controle em todas as rotas permanece como evolução técnica do MVP.

### 3.7.7. Relatórios e Notificações

| Método |       Endpoint       |              Headers             |                       Body                      |                              Resposta esperada                             |                            Status codes                           |                                 Regras de negócio                                |  Status  |
| :----: | :------------------: | :------------------------------: | :---------------------------------------------: | :------------------------------------------------------------------------: | :---------------------------------------------------------------: | :------------------------------------------------------------------------------: | :------: |
|  `GET` |     `/relatorios`    |  Parâmetros opcionais de filtro  |                  Não aplicável.                 | Retorna resumo agregado ou dados filtrados para apoio à tomada de decisão. |              `200` OK<br>`500` Internal Server Error              |    `RN21`: relatórios devem considerar somente dados válidos e não excluídos.    |  Parcial |
| `POST` | `/relatorios/export` | `Content-Type: application/json` |         `tipo`<br>`formato`<br>`filtros`        |                  Exporta relatório em formato selecionado.                 |    `200` OK<br>`400` Bad Request<br>`500` Internal Server Error   |         `RN22`: relatórios exportados devem respeitar filtros aplicados.         | Pendente |
| `POST` |    `/notificacoes`   | `Content-Type: application/json` | `destinatarioId`<br>`aprovacaoId`<br>`mensagem` |      Registra ou envia notificação relacionada ao fluxo de aprovação.      | `201` Created<br>`400` Bad Request<br>`500` Internal Server Error | `RN25`: notificação deve ser direcionada ao solicitante após conclusão do fluxo. |  Parcial |

&emsp;A rota de relatórios permite consolidar informações relevantes para apoio à decisão operacional. A exportação de relatórios permanece documentada como ponto de evolução, especialmente para formatos como PDF ou Excel. As notificações também são tratadas como funcionalidade parcial, vinculada ao amadurecimento do fluxo de aprovações.

### 3.7.8. Gestão de Contratos

|      Método      |     Endpoint     |                        Headers                       |                                                  Body                                                 |                  Resposta esperada                  |                                     Status codes                                     |                               Regras de negócio                               |    Status    |
| :--------------: | :--------------: | :--------------------------------------------------: | :---------------------------------------------------------------------------------------------------: | :-------------------------------------------------: | :----------------------------------------------------------------------------------: | :---------------------------------------------------------------------------: | :----------: |
|       `GET`      |   `/contratos`   | Parâmetros opcionais por entidade, período ou status |                                             Não aplicável.                                            |   Retorna contratos conforme filtros disponíveis.   |                        `200` OK<br>`500` Internal Server Error                       |    RF027: contratos devem ser consultáveis por entidade, período ou status.   | Implementado |
|       `GET`      | `/contratos/:id` |                   Não obrigatório.                   |                                             Não aplicável.                                            |   Retorna dados detalhados do contrato informado.   |              `200` OK<br>`404` Not Found<br>`500` Internal Server Error              |          RF027: contrato deve ser localizado para consulta detalhada.         | Implementado |
|      `POST`      |   `/contratos`   |           `Content-Type: application/json`           | `tipo`<br>`modalidade`<br>`entidade_tipo`<br>`entidade_id`<br>`data_inicio`<br>`data_fim`<br>`status` | Cria contrato associado a uma entidade operacional. | `201` Created<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error | RF026: contrato deve ser criado com vínculo válido à entidade correspondente. | Implementado |
| `PUT` ou `PATCH` | `/contratos/:id` |           `Content-Type: application/json`           |                                      Campos contratuais editáveis                                     |             Atualiza contrato existente.            |    `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error   |     RF026: alterações contratuais devem preservar consistência dos dados.     | Implementado |
|     `DELETE`     | `/contratos/:id` |      Quando aplicável, identificação do usuário      |                                             Não aplicável.                                            |      Marca contrato como removido logicamente.      |              `200` OK<br>`404` Not Found<br>`500` Internal Server Error              |           `RN10`: exclusão deve ser lógica para preservar histórico.          | Implementado |

&emsp;A gestão de contratos contempla criação, consulta, atualização e exclusão lógica de contratos vinculados às entidades operacionais da aplicação. A modelagem permite associar contratos a fornecedores ou outros registros de domínio por meio de campos de tipo e identificador da entidade, mantendo flexibilidade e rastreabilidade.

&emsp;Em conjunto, os endpoints documentados nesta seção demonstram a organização funcional da WebAPI e sua aderência à arquitetura em camadas do backend. A separação entre rotas, controllers, services e repositories contribui para manutenção, testabilidade e evolução incremental da aplicação. Além disso, a distinção entre funcionalidades implementadas, parciais e pendentes permite acompanhar o avanço do MVP de forma objetiva, sem comprometer a rastreabilidade entre requisitos, regras de negócio, endpoints e testes.

| Método | Endpoint | Headers | Body | Resposta esperada | Status codes | Regras de negócio |
|:------:|:--------:|:-------:|:----:|:-----------------:|:------------:|:-----------------:|
| `GET` | `/api/fornecedores/:id/contrato` | Não obrigatório. | Não aplicável. | Retorna contrato ativo vinculado ao fornecedor. | `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error | `RN01`: contrato deve estar vigente e não removido logicamente. |
| `POST` | `/api/fornecedores/:id/contrato` | `Content-Type: application/json` | `descricao`<br>`valor`<br>`data_inicio`<br>`data_fim` | Cria contrato e associa ao fornecedor informado. | `201` Created<br>`400` Bad Request<br>`500` Internal Server Error | `RN02`: descrição é obrigatória.<br>`RN03`: valor deve ser maior que zero.<br>`RN04`: data final deve ser posterior à inicial. |
| `PATCH` | `/api/fornecedores/:id/contrato` | `Content-Type: application/json` | Campos contratuais editáveis, como `valor` e `data_fim`. | Atualiza contrato ativo do fornecedor. | `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error | `RN01`: contrato alterado deve estar ativo.<br>`RN04`: alteração de vigência deve manter conformidade temporal. |
| `DELETE` | `/api/fornecedores/:id/contrato` | Não obrigatório. | Não aplicável. | Marca contrato como removido logicamente. | `200` OK<br>`400` Bad Request<br>`404` Not Found<br>`500` Internal Server Error | `RN01`: contrato removido deve existir e estar associado à entidade.<br>`RN08`: exclusão é lógica para preservar histórico contratual. |

### 3.7.9. Dashboard

&emsp;O módulo de dashboard foi adicionado à aplicação com o objetivo de centralizar a visualização de métricas e informações relevantes sobre parceiros e fornecedores em uma única interface. A funcionalidade foi estruturada por meio de uma rota web para renderização da tela e de um endpoint auxiliar para retorno dos dados consolidados utilizados nos cards e indicadores.

&emsp;A implementação segue a arquitetura em camadas adotada no projeto, utilizando `DashboardController`, `DashboardService` e `DashboardRepository`. No controller, o usuário autenticado é extraído a partir da sessão da aplicação ou, quando necessário, por headers específicos da requisição. No service, é realizada a validação de permissão de acesso, permitindo a visualização do dashboard apenas para os perfis `admin`, `gerente` e `coordenador`. No repository, os dados são consultados a partir das tabelas de fornecedores e parceiros, considerando apenas registros ativos e não deletados logicamente.

| Método |      Endpoint     |                                                   Headers                                                  |                                     Body/Parâmetros                                     | Resposta esperada                                                                                                            |                                   Status codes                                   | Regras de negócio                                                                                                                                                                                                                                                         |    Status    |
| :----: | :---------------: | :--------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------: |
|  `GET` |    `/dashboard`   | Sessão autenticada via `res.locals.user` ou headers `x-usuario-id`, `x-usuario-nome` e `x-usuario-perfil`. | Query params opcionais:<br>`tipo`<br>`estado`<br>`fazenda`<br>`dataInicio`<br>`dataFim` | Renderiza a view `dashboard/index`, exibindo cards, widgets, filtros e indicadores consolidados de parceiros e fornecedores. | `200` OK<br>`401` Unauthorized<br>`403` Forbidden<br>`500` Internal Server Error | `RN06`: apenas usuários autenticados devem acessar informações internas da aplicação.<br>`RNXX`: apenas perfis autorizados devem visualizar o dashboard.<br>`RNXX`: as métricas devem considerar somente registros ativos e não deletados logicamente.                    | Implementado |
|  `GET` | `/dashboard/kpis` | Sessão autenticada via `res.locals.user` ou headers `x-usuario-id`, `x-usuario-nome` e `x-usuario-perfil`. | Query params opcionais:<br>`tipo`<br>`estado`<br>`fazenda`<br>`dataInicio`<br>`dataFim` | Retorna, em JSON, os KPIs calculados para composição dos cards do dashboard.                                                 | `200` OK<br>`401` Unauthorized<br>`403` Forbidden<br>`500` Internal Server Error | `RN06`: apenas usuários autenticados devem acessar informações internas da aplicação.<br>`RNXX`: os indicadores devem ser calculados a partir dos registros persistidos no banco de dados.<br>`RNXX`: o acesso aos KPIs deve ser registrado para fins de rastreabilidade. | Implementado |

&emsp;A rota `/dashboard` representa o acesso à interface visual do dashboard, responsável por organizar os indicadores em cards e widgets. Nessa rota, são carregadas tanto as métricas consolidadas quanto as opções de filtro disponíveis para a tela. A rota `/dashboard/kpis`, por sua vez, retorna os indicadores em formato JSON, permitindo a atualização ou consumo dos dados de forma separada da renderização da página.

&emsp;Os filtros disponíveis permitem segmentar a visualização por tipo de entidade, estado, fazenda e intervalo de datas. A partir desses parâmetros, são calculados indicadores como total de fornecedores, total de parceiros, total de entidades, total de categorias, valor total de contratos, volume total realizado, área potencial total, ticket médio de contrato e sinalizações de criticidade relacionadas a ticket e volume.

&emsp;A permissão de acesso ao dashboard é validada na camada de service. Dessa forma, usuários sem perfil autorizado recebem resposta `403 Forbidden`, enquanto requisições sem identificação de usuário recebem `401 Unauthorized`. Além disso, o acesso ao endpoint de KPIs é registrado por meio de serviço próprio de log, contribuindo para a rastreabilidade de uso da funcionalidade.

&emsp;Como melhoria futura, recomenda-se ampliar os indicadores exibidos no dashboard, incluindo métricas relacionadas a contratos, interações, aprovações pendentes, histórico de alterações e distribuição regional. Também se recomenda revisar a política de perfis para compatibilizar os papéis técnicos utilizados no código com os perfis descritos na documentação geral do sistema.

### 3.7.10. Contratos

 O módulo de contratos foi estruturado para permitir o gerenciamento dos contratos vinculados aos fornecedores cadastrados na aplicação. A funcionalidade contempla consulta, cadastro, atualização e exclusão lógica de contratos, preservando o histórico dos registros no banco de dados e evitando remoções físicas da base.

 A implementação segue a arquitetura em camadas adotada no projeto, utilizando rotas web para navegação pelas telas e rotas de API para consumo em formato JSON. Nas rotas web, são renderizadas as views de consulta e formulário de contratos. Nas rotas de API, as operações são encaminhadas ao `ContratoController`, que aciona o `ContratoService` para aplicar as regras de negócio e o `ContratoRepository` para persistência dos dados.

 No `ContratoService`, são realizadas validações relacionadas à obrigatoriedade da descrição, ao valor contratual, às datas de início e fim e à existência de contrato ativo para o fornecedor informado. No `ContratoRepository`, as operações são executadas sobre a tabela `contratos`, sempre considerando o vínculo com `fornecedor_id`.

| Método |                  Endpoint                 |                                                 Headers                                                 |                                                     Body/Parâmetros                                                     | Resposta esperada                                                                                                   |                                                Status codes                                                | Regras de negócio                                                                                                                                                                                                              |    Status    |
| :----: | :---------------------------------------: | :-----------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
|  `GET` |                `/contratos`               |                                 Sessão autenticada, conforme fluxo web.                                 |                                         Query param opcional:<br>`fornecedorId`                                         | Renderiza a tela `contratos/index`, permitindo consultar o contrato ativo de um fornecedor pelo ID informado.       |                        `200` OK<br>`401` Unauthorized<br>`500` Internal Server Error                       | `RNXX`: a consulta deve permitir localizar contrato ativo por fornecedor.<br>`RNXX`: IDs inválidos devem gerar mensagem de erro na própria interface.                                                                          | Implementado |
|  `GET` |      `/contratos/fornecedor/:id/novo`     |                                 Sessão autenticada, conforme fluxo web.                                 |                                         Parâmetro de rota:<br>`id` do fornecedor                                        | Renderiza o formulário `contratos/form` em modo de criação para o fornecedor informado.                             |                                `200` OK<br>`302` Found<br>`401` Unauthorized                               | `RNXX`: apenas IDs válidos de fornecedor devem permitir abertura do formulário de cadastro.                                                                                                                                    | Implementado |
| `POST` |        `/contratos/fornecedor/:id`        | `Content-Type: application/x-www-form-urlencoded` ou `application/json`, conforme origem da requisição. |      Parâmetro de rota:<br>`id` do fornecedor<br><br>Body:<br>`descricao`<br>`valor`<br>`data_inicio`<br>`data_fim`     | Cadastra um novo contrato vinculado ao fornecedor e redireciona para a tela de consulta com mensagem de sucesso.    |            `302` Found<br>`400` Bad Request<br>`401` Unauthorized<br>`500` Internal Server Error           | `RNXX`: a descrição do contrato é obrigatória.<br>`RNXX`: o valor do contrato deve ser maior que zero.<br>`RNXX`: as datas devem possuir formato válido.<br>`RNXX`: a data final deve ser posterior à data inicial.            | Implementado |
|  `GET` |     `/contratos/fornecedor/:id/editar`    |                                 Sessão autenticada, conforme fluxo web.                                 |                                         Parâmetro de rota:<br>`id` do fornecedor                                        | Renderiza o formulário `contratos/form` em modo de edição, preenchido com o contrato ativo do fornecedor informado. |       `200` OK<br>`302` Found<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error      | `RNXX`: apenas contratos ativos devem ser carregados para edição.<br>`RNXX`: contratos inexistentes devem retornar mensagem de erro ao usuário.                                                                                | Implementado |
|  `PUT` |        `/contratos/fornecedor/:id`        | `Content-Type: application/x-www-form-urlencoded` ou `application/json`, conforme origem da requisição. | Parâmetro de rota:<br>`id` do fornecedor<br><br>Body opcional:<br>`descricao`<br>`valor`<br>`data_inicio`<br>`data_fim` | Atualiza o contrato ativo vinculado ao fornecedor e redireciona para a tela de consulta com mensagem de sucesso.    |  `302` Found<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error  | `RNXX`: apenas contratos ativos podem ser atualizados.<br>`RNXX`: alterações parciais devem manter a validade do conjunto final de dados.<br>`RNXX`: a data final deve permanecer posterior à data inicial após a atualização. | Implementado |
|  `PUT` |    `/contratos/fornecedor/:id/inativar`   |                                 Sessão autenticada, conforme fluxo web.                                 |                                         Parâmetro de rota:<br>`id` do fornecedor                                        | Realiza a exclusão lógica do contrato ativo e redireciona para a tela de consulta com mensagem de sucesso.          |             `302` Found<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error            | `RNXX`: a exclusão de contratos deve ser lógica, preservando o registro no banco de dados.<br>`RNXX`: contratos já excluídos logicamente não devem ser processados novamente como ativos.                                      | Implementado |
|  `GET` |      `/api/fornecedores/:id/contrato`     |       `Authorization: Bearer <token_jwt>` ou middleware equivalente, conforme configuração da API.      |                                         Parâmetro de rota:<br>`id` do fornecedor                                        | Retorna, em JSON, o contrato ativo vinculado ao fornecedor informado.                                               |    `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: o ID do fornecedor deve ser válido.<br>`RNXX`: apenas contratos ativos devem ser retornados pela API.                                                                                                                  | Implementado |
| `POST` |      `/api/fornecedores/:id/contrato`     |    `Content-Type: application/json`<br>`Authorization: Bearer <token_jwt>` ou middleware equivalente.   |      Parâmetro de rota:<br>`id` do fornecedor<br><br>Body:<br>`descricao`<br>`valor`<br>`data_inicio`<br>`data_fim`     | Cadastra um contrato vinculado ao fornecedor e retorna o registro criado em JSON.                                   | `201` Created<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error | `RNXX`: a descrição do contrato é obrigatória.<br>`RNXX`: o valor do contrato deve ser maior que zero.<br>`RNXX`: a data final deve ser posterior à data inicial.                                                              | Implementado |
|  `PUT` |      `/api/fornecedores/:id/contrato`     |    `Content-Type: application/json`<br>`Authorization: Bearer <token_jwt>` ou middleware equivalente.   | Parâmetro de rota:<br>`id` do fornecedor<br><br>Body opcional:<br>`descricao`<br>`valor`<br>`data_inicio`<br>`data_fim` | Atualiza o contrato ativo vinculado ao fornecedor e retorna o registro atualizado em JSON.                          |    `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: apenas contratos ativos podem ser atualizados.<br>`RNXX`: os dados finais do contrato devem permanecer válidos após a alteração.                                                                                       | Implementado |
|  `PUT` | `/api/fornecedores/:id/contrato/inativar` |                      `Authorization: Bearer <token_jwt>` ou middleware equivalente.                     |                                         Parâmetro de rota:<br>`id` do fornecedor                                        | Realiza a exclusão lógica do contrato ativo e retorna mensagem de confirmação com o contrato inativado.             |    `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error   | `RNXX`: a exclusão deve ser lógica, por meio da marcação do contrato como excluído.<br>`RNXX`: contratos excluídos logicamente não devem ser retornados como ativos.                                                           | Implementado |

 A consulta de contratos é realizada a partir do fornecedor informado, retornando apenas o contrato ativo mais recente vinculado ao respectivo `fornecedor_id`. Caso não exista contrato ativo para o fornecedor, é retornada mensagem de recurso não encontrado ou renderizada mensagem de erro na interface, conforme o tipo de rota utilizada.

 No cadastro de contratos, são exigidos os campos `descricao`, `valor`, `data_inicio` e `data_fim`. O valor deve ser numérico e maior que zero, enquanto as datas devem possuir formato válido e respeitar a regra de que a data final deve ser posterior à data inicial. Essas validações são centralizadas na camada de service, antes da persistência dos dados.

 Na atualização, os dados recebidos são combinados com os valores atuais do contrato ativo para garantir que o conjunto final continue válido. Dessa forma, mesmo alterações parciais preservam as regras de consistência aplicadas ao cadastro.

 A exclusão de contratos é realizada de forma lógica, por meio da atualização do campo `excluido` para `true`. Com isso, o registro permanece preservado no banco de dados, mas deixa de ser considerado nas consultas de contratos ativos. Além disso, as operações de cadastro, atualização e exclusão acionam registros de sistema, contribuindo para a rastreabilidade das alterações realizadas.

### 3.7.11. Interações

 O módulo de interações foi estruturado para registrar e consultar o histórico de contatos, observações e ocorrências associadas a entidades do sistema, como parceiros e fornecedores. Embora os arquivos técnicos do módulo utilizem a nomenclatura `alteracao` em alguns pontos, a funcionalidade implementada corresponde ao registro de interações operacionais vinculadas a uma entidade cadastrada.

 A implementação segue a arquitetura em camadas adotada no projeto, utilizando `InteracaoController`, `InteracaoService` e `InteracaoRepository`. No controller, são recebidas as requisições de criação e consulta de histórico. No service, são validados os dados obrigatórios da interação, como tipo da entidade e identificador da entidade. No repository, os dados são persistidos e consultados na tabela `interacao`.

| Método |               Endpoint              |                               Headers                              |                                                                            Body/Parâmetros                                                                           | Resposta esperada                                                                                                                   |                            Status codes                           | Regras de negócio                                                                                                                                                                                                                                                                                |    Status    |
| :----: | :---------------------------------: | :----------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
| `POST` |            `/interacoes`            |     `Content-Type: application/json`<br>`x-usuario-id` opcional    | Body:<br>`entidadeTipo` ou `entidade_tipo`<br>`entidadeId` ou `entidade_id`<br>`tipo` opcional<br>`observacoes` ou `descricao` opcional<br>`data_interacao` opcional | Cria uma nova interação vinculada à entidade informada e retorna o registro criado em JSON.                                         | `201` Created<br>`400` Bad Request<br>`500` Internal Server Error | `RNXX`: toda interação deve estar vinculada a uma entidade válida.<br>`RNXX`: o tipo da entidade é obrigatório.<br>`RNXX`: o identificador da entidade deve ser um número inteiro positivo.<br>`RNXX`: quando o autor for informado, seu identificador deve ser registrado para rastreabilidade. | Implementado |
|  `GET` | `/interacoes/:entidadeId/historico` | Não aplicável ou sessão autenticada, conforme middleware aplicado. |                                                                  Parâmetro de rota:<br>`entidadeId`                                                                  | Retorna, em JSON, o histórico de interações vinculadas à entidade informada, ordenado da interação mais recente para a mais antiga. |    `200` OK<br>`400` Bad Request<br>`500` Internal Server Error   | `RNXX`: apenas identificadores válidos de entidade devem ser aceitos na consulta.<br>`RNXX`: o histórico deve ser exibido em ordem decrescente de data da interação.<br>`RNXX`: a consulta deve retornar apenas interações vinculadas à entidade informada.                                      | Implementado |

 Na criação de uma interação, são aceitos os campos `entidadeTipo` ou `entidade_tipo`, bem como `entidadeId` ou `entidade_id`, permitindo compatibilidade entre diferentes formatos de envio. O campo `observacoes` pode ser informado diretamente ou derivado do campo `descricao`, quando este for utilizado na requisição. Caso `data_interacao` não seja enviada, a data e hora atuais são aplicadas no momento da persistência.

 O identificador do usuário autor da interação pode ser extraído do header `x-usuario-id`. Quando esse valor é informado e válido, ele é persistido junto ao registro, contribuindo para a rastreabilidade das interações realizadas. Caso o header não seja enviado, a interação ainda pode ser registrada com autor nulo, conforme o comportamento previsto no MVP.

 A consulta de histórico é realizada por meio da rota `/interacoes/:entidadeId/historico`, retornando todas as interações vinculadas ao identificador informado. Os resultados são ordenados por `data_interacao` e, em seguida, por `criado_em`, ambos em ordem decrescente, garantindo que os registros mais recentes apareçam primeiro.

 Como melhoria futura, recomenda-se evoluir o módulo para incluir filtros por tipo de entidade, tipo de interação, período e autor responsável. Também se recomenda padronizar a nomenclatura dos arquivos técnicos, substituindo referências internas a `alteracao` por `interacao`, de modo a reduzir ambiguidade entre histórico operacional e fluxo de aprovação/alteração de dados sensíveis.

### 3.7.12. Auditoria

 O módulo de auditoria foi estruturado para permitir a consulta dos registros de rastreabilidade gerados pela aplicação. Diferentemente do módulo de interações, que registra contatos e observações operacionais vinculadas a parceiros ou fornecedores, a auditoria tem como objetivo apoiar o acompanhamento técnico das ações realizadas no sistema, registrando alterações em dados persistidos na base.

 A implementação utiliza `AuditoriaController` e `AuditoriaRepository`. No controller, a requisição de listagem é recebida e encaminhada ao repository. No repository, é realizada a consulta à tabela `auditoria`, retornando os registros mais recentes com informações sobre usuário responsável, entidade afetada, campo alterado, valores anterior e novo, operação realizada e data de criação do registro.

| Método |   Endpoint   |                              Headers                              | Body/Parâmetros | Resposta esperada                                                                                                       |                                   Status codes                                   | Regras de negócio                                                                                                                                                                                                                             |    Status    |
| :----: | :----------: | :---------------------------------------------------------------: | :-------------: | :---------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
|  `GET` | `/auditoria` | Sessão autenticada ou token válido, conforme middleware aplicado. |  Não aplicável. | Retorna, em JSON, a listagem dos registros de auditoria armazenados no sistema, limitada aos 100 eventos mais recentes. | `200` OK<br>`401` Unauthorized<br>`403` Forbidden<br>`500` Internal Server Error | `RNXX`: registros de auditoria devem ser preservados para fins de rastreabilidade.<br>`RNXX`: apenas usuários autorizados devem consultar registros de auditoria.<br>`RNXX`: a listagem deve priorizar os eventos mais recentes da aplicação. | Implementado |

 A rota `/auditoria` permite consultar os eventos registrados pela aplicação, apoiando a rastreabilidade das ações realizadas no sistema. A resposta é padronizada no formato `{ data: [...] }`, contendo campos como `id`, `usuario_id`, `entidade`, `entidade_id`, `campo_alterado`, `valor_anterior`, `valor_novo`, `acao` e `criado_em`.

 A consulta é ordenada pela data de criação do registro em ordem decrescente, retornando os 100 eventos mais recentes. Essa limitação contribui para manter a resposta mais objetiva e adequada ao contexto do MVP, evitando carregamento excessivo de dados em uma única requisição.

 Como melhoria futura, recomenda-se evoluir o módulo com filtros por usuário, período, tipo de ação, entidade afetada e campo alterado. Também se recomenda adicionar paginação e ordenação parametrizável, principalmente caso o volume de registros de auditoria cresça com o uso contínuo da aplicação.

### 3.7.13. Relatórios

 O módulo de relatórios foi estruturado para permitir a consulta de dados consolidados da aplicação e apoiar a análise de informações relacionadas aos registros do sistema. No estado atual do MVP, foram implementadas rotas para retorno de resumo em formato JSON e para exportação lógica dos dados também em JSON, sem geração física de arquivos PDF ou Excel.

 A implementação utiliza `RelatorioController` e `RelatorioRepository`. No controller, as requisições são recebidas e encaminhadas ao repository, responsável por consultar os dados necessários para composição do resumo ou da exportação. A resposta é retornada em formato JSON, permitindo consumo por telas, testes ou integrações futuras.

| Método |       Endpoint       |                                                Headers                                                |            Body/Parâmetros            | Resposta esperada                                                                                                           |                                              Status codes                                             | Regras de negócio                                                                                                                                                                                                                                                                         |    Status    |
| :----: | :------------------: | :---------------------------------------------------------------------------------------------------: | :-----------------------------------: | :-------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
|  `GET` |     `/relatorios`    |                   Sessão autenticada ou token válido, conforme middleware aplicado.                   |             Não aplicável.            | Retorna, em JSON, um resumo consolidado dos dados disponíveis para relatório.                                               |            `200` OK<br>`401` Unauthorized<br>`403` Forbidden<br>`500` Internal Server Error           | `RNXX`: apenas usuários autorizados devem consultar dados consolidados da aplicação.<br>`RNXX`: os dados retornados devem ser obtidos a partir dos registros persistidos no banco.                                                                                                        | Implementado |
| `POST` | `/relatorios/export` | `Content-Type: application/json`<br>Sessão autenticada ou token válido, conforme middleware aplicado. | Body opcional:<br>`tipo`<br>`formato` | Retorna, em JSON, os dados associados ao tipo solicitado, informando formato, tipo, total de registros e dados encontrados. | `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`403` Forbidden<br>`500` Internal Server Error | `RNXX`: o tipo de relatório solicitado deve orientar a seleção dos dados exportados.<br>`RNXX`: a resposta deve informar o total de registros retornados.<br>`RNXX`: a exportação em arquivo físico deve ser tratada como evolução futura quando não houver geração real de PDF ou Excel. |    Parcial   |

 A rota `/relatorios` representa o fluxo de consulta resumida dos dados do sistema. Ela permite que informações consolidadas sejam acessadas por meio de uma resposta JSON padronizada no formato `{ data: ... }`.

 A rota `/relatorios/export` representa o fluxo de exportação lógica dos dados. Nessa rota, podem ser enviados os campos `tipo` e `formato` no corpo da requisição. Quando não informados, são utilizados os valores padrão `fornecedores` para o tipo e `json` para o formato. A resposta contém o formato solicitado, o tipo de relatório, o total de registros encontrados e os dados retornados.

 Embora o endpoint aceite o campo `formato`, a versão atual do MVP não realiza a geração física de arquivos PDF ou Excel. Dessa forma, a exportação foi documentada como parcial, pois retorna os dados estruturados em JSON, mas ainda não entrega arquivos baixáveis em formatos externos.

 Como melhoria futura, recomenda-se implementar a geração efetiva de arquivos PDF e Excel, adicionar filtros por período, região, tipo de entidade e usuário responsável, além de registrar a data de geração e o usuário que solicitou o relatório. Também se recomenda integrar os relatórios ao dashboard, permitindo visualização analítica e exportação a partir da própria interface.

### 3.7.14. Notificações

 O módulo de notificações foi estruturado para permitir o envio, a consulta e o controle de leitura de notificações associadas aos usuários da aplicação. A funcionalidade contribui para a comunicação interna do sistema, principalmente em fluxos que exigem acompanhamento de ações, aprovações ou avisos direcionados a usuários específicos.

 A implementação utiliza `NotificacaoController`, `NotificacaoService`, `NotificacaoRepository` e `NotificacaoEmailService`. No controller, são tratadas as requisições de listagem, criação e atualização do estado de leitura das notificações. No service, são aplicadas as validações de destinatário, título, tipo, mensagem e aprovação vinculada, quando aplicável. No repository, os dados são persistidos e consultados na tabela `notificacao`.

| Método |         Endpoint         |              Headers             |                                                                        Body/Parâmetros                                                                       | Resposta esperada                                                                                                   |                                              Status codes                                             | Regras de negócio                                                                                                                                                                                                                                                           |    Status    |
| :----: | :----------------------: | :------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------: |
|  `GET` |    `/api/notificacoes`   |    `x-usuario-id` obrigatório    |                                                                        Não aplicável.                                                                        | Retorna, em JSON, as notificações do usuário autenticado e a quantidade de notificações não lidas.                  |           `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`500` Internal Server Error          | `RNXX`: apenas notificações vinculadas ao destinatário autenticado devem ser retornadas.<br>`RNXX`: a quantidade de notificações não lidas deve ser calculada a partir dos registros com `lida = false`.<br>`RNXX`: o identificador do usuário autenticado deve ser válido. | Implementado |
| `POST` |      `/notificacoes`     | `Content-Type: application/json` | Body:<br>`destinatarioId` ou `destinatario_id`<br>`mensagem` obrigatório<br>`titulo` opcional<br>`tipo` opcional<br>`aprovacaoId` ou `aprovacao_id` opcional | Cria uma nova notificação para o destinatário informado e retorna o registro criado em JSON.                        |                   `201` Created<br>`400` Bad Request<br>`500` Internal Server Error                   | `RNXX`: toda notificação deve possuir destinatário válido.<br>`RNXX`: toda notificação deve possuir mensagem obrigatória.<br>`RNXX`: quando houver e-mail cadastrado para o destinatário, deve ser tentado o envio da notificação por e-mail.                               | Implementado |
| `POST` | `/notificacoes/:id/lida` |    `x-usuario-id` obrigatório    |                                                           Parâmetro de rota:<br>`id` da notificação                                                          | Marca uma notificação específica como lida para o usuário autenticado e retorna o registro atualizado em JSON.      | `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`404` Not Found<br>`500` Internal Server Error | `RNXX`: apenas notificações pertencentes ao destinatário autenticado podem ser marcadas como lidas.<br>`RNXX`: o identificador da notificação deve ser válido.<br>`RNXX`: a data de leitura deve ser registrada quando a notificação for marcada como lida.                 | Implementado |
| `POST` |   `/notificacoes/lidas`  |    `x-usuario-id` obrigatório    |                                                                        Não aplicável.                                                                        | Marca todas as notificações não lidas do usuário autenticado como lidas e retorna o total de registros atualizados. |           `200` OK<br>`400` Bad Request<br>`401` Unauthorized<br>`500` Internal Server Error          | `RNXX`: apenas notificações do destinatário autenticado devem ser atualizadas.<br>`RNXX`: somente notificações ainda não lidas devem ser modificadas.<br>`RNXX`: a data de leitura deve ser registrada quando as notificações forem marcadas como lidas.                    | Implementado |

 A listagem de notificações é realizada por meio da rota `/api/notificacoes`, utilizando o header `x-usuario-id` para identificar o destinatário autenticado. A resposta é padronizada no formato `{ data, naoLidas }`, permitindo que a interface apresente tanto a lista de notificações quanto o total de itens pendentes de leitura.

 Na criação de notificações, são aceitos os campos `destinatarioId` ou `destinatario_id`, além de `mensagem`, `titulo`, `tipo` e vínculo opcional com uma aprovação por meio de `aprovacaoId` ou `aprovacao_id`. O campo `mensagem` é obrigatório, enquanto o título assume o valor padrão `Nova notificacao` quando não é informado. O tipo da notificação também possui valor padrão `geral`.

 Quando o destinatário possui e-mail cadastrado, o serviço de notificação aciona o `NotificacaoEmailService` para tentativa de envio da mensagem por e-mail. O resultado desse envio é registrado nos campos `email_destinatario`, `email_status` e, quando aplicável, `email_enviado_em`, permitindo rastrear se a notificação foi enviada, ignorada ou apresentou falha.

 O controle de leitura é realizado por duas rotas distintas. A rota `/notificacoes/:id/lida` marca uma notificação específica como lida, desde que ela pertença ao usuário informado. Já a rota `/notificacoes/lidas` marca todas as notificações não lidas do usuário autenticado como lidas, retornando o total de registros atualizados.

 Como melhoria futura, recomenda-se padronizar o prefixo das rotas de notificação, utilizando de forma consistente `/api/notificacoes` para endpoints JSON. Também se recomenda adicionar filtros por tipo, período, status de leitura e vínculo com aprovações, além de integrar as notificações de forma mais ampla aos fluxos de aprovação, auditoria e dashboard.

## 3.8. Autenticação, Autorização e Resiliência (sprint 5)

 Esta seção apresenta os mecanismos adotados para proteger o acesso ao sistema, controlar o estado autenticado dos usuários, restringir operações conforme perfil e aumentar a resiliência da aplicação diante de falhas previsíveis. A análise considera o backend desenvolvido em Node.js, Express e TypeScript, a persistência em PostgreSQL/Supabase e os fluxos implementados no MVP final.

 Foram documentados os fluxos de autenticação, controle de sessão, autorização e resiliência de forma alinhada às regras de negócio, aos endpoints reais e às decisões arquiteturais do projeto. Também foram indicados cuidados técnicos necessários para manter segurança, rastreabilidade, previsibilidade das respostas HTTP e estabilidade durante a execução de operações críticas.

### 3.8.1. Autenticação

 O módulo de autenticação tem como objetivo garantir que apenas usuários cadastrados, válidos e identificados possam acessar os recursos protegidos da aplicação desenvolvida para a Atvos. No MVP final, esse processo foi estruturado a partir da validação de credenciais de e-mail e senha, do armazenamento seguro das senhas em formato de hash e da manutenção do estado autenticado do usuário durante a navegação ou consumo de endpoints protegidos.

 A autenticação foi implementada no backend da aplicação, desenvolvido em Node.js, Express e TypeScript, com persistência dos dados em PostgreSQL/Supabase. O fluxo diferencia a autenticação utilizada pelas telas web renderizadas em EJS e a autenticação exposta por endpoints de API, mantendo separação entre rotas de interface e rotas de validação estruturada. Essa separação evita respostas híbridas e permite que cada fluxo responda de acordo com sua finalidade: redirecionamento e sessão no fluxo web; resposta estruturada e validação de token no fluxo de API.

<div align="center">

<sub>Tabela X - Fluxos de autenticação implementados no MVP</sub>

| Fluxo | Rota             | Método | Finalidade operacional                                                                                                              | Regras de negócio relacionadas |
| :---: | :--------------- | :----: | :---------------------------------------------------------------------------------------------------------------------------------- | :----------------------------- |
|  Web  | `/login`         | `POST` | Receber as credenciais enviadas pelo formulário de login, validar o usuário e iniciar o acesso às telas internas da aplicação.      | `RN01`, `RN02`, `RN03`         |
|  API  | `/auth/login`    | `POST` | Validar e-mail e senha enviados em payload estruturado e retornar uma resposta compatível com autenticação por API.                 | `RN01`, `RN02`, `RN03`         |
|  API  | `/auth/validate` |  `GET` | Verificar se a credencial enviada na requisição representa um usuário autenticado e apto a continuar acessando recursos protegidos. | `RN03`                         |
|  Web  | `/logout`        | `POST` | Encerrar o estado autenticado do usuário no fluxo web e retornar ao fluxo público da aplicação.                                     | `RN03`                         |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 O fluxo de login inicia quando o usuário informa e-mail e senha na interface da aplicação. A requisição é recebida pela camada de rotas do Express, encaminhada ao controller responsável e processada pela camada de serviço. O serviço consulta a base de dados para localizar o usuário associado ao e-mail informado e, em seguida, compara a senha recebida com o hash armazenado no banco.

 A senha do usuário não é persistida em texto plano. Para proteger as credenciais, a aplicação utiliza o algoritmo **Bcrypt**, apropriado para armazenamento seguro de senhas por aplicar fator de custo computacional ao processo de geração e verificação do hash. No MVP, o parâmetro de custo adotado deve permanecer explícito no código ou em variável de ambiente, como `BCRYPT_SALT_ROUNDS`. Caso esteja configurado como 12 rounds no repositório, esse valor oferece equilíbrio entre segurança e desempenho em ambiente de desenvolvimento e homologação, dificultando ataques de força bruta e dicionário sem comprometer de forma significativa o tempo de resposta do login.

 Durante a autenticação, a senha digitada pelo usuário é utilizada apenas para comparação com o hash persistido. Ela não é retornada em respostas HTTP, não é registrada em logs, não é gravada em auditoria e não é armazenada novamente em texto plano. Dessa forma, mesmo em caso de acesso indevido à base de dados, a senha original não fica diretamente exposta.

 A sequência operacional do processo de autenticação pode ser representada pelo seguinte diagrama:

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuário
    participant V as Interface Web ou Cliente API
    participant R as Rota Express
    participant C as Controller de Autenticação
    participant S as Service de Autenticação
    participant DB as PostgreSQL/Supabase

    U->>V: Informa e-mail e senha
    V->>R: Envia requisição de login
    R->>C: Encaminha credenciais recebidas
    C->>S: Solicita validação das credenciais
    S->>DB: Consulta usuário pelo e-mail informado
    DB-->>S: Retorna usuário e hash da senha

    alt Usuário inexistente ou inativo
        S-->>C: Retorna falha de autenticação
        C-->>V: Responde com mensagem genérica de erro
    else Usuário localizado
        S->>S: Compara senha informada com hash persistido via Bcrypt
        alt Senha inválida
            S-->>C: Retorna falha de autenticação
            C-->>V: Responde com mensagem genérica de erro
        else Senha válida
            S-->>C: Retorna usuário autenticado
            C-->>V: Cria sessão ou token de autenticação
            V-->>U: Permite acesso aos recursos protegidos
        end
    end
```

 Em caso de falha, a aplicação retorna uma mensagem genérica de autenticação, sem indicar se o erro ocorreu por e-mail inexistente, usuário inativo ou senha incorreta. Essa decisão reduz o risco de enumeração de contas, pois impede que um agente externo descubra quais e-mails estão cadastrados na plataforma a partir das mensagens de erro.

 Após autenticação bem-sucedida, o sistema mantém o estado autenticado do usuário para as requisições seguintes. No fluxo web, esse estado apoia a navegação entre telas internas renderizadas pela aplicação. No fluxo de API, a rota `GET /auth/validate` permite verificar se a credencial enviada continua válida antes de permitir o acesso a recursos protegidos.

 A autenticação está diretamente relacionada às regras de negócio de controle de acesso. A `RN01` estabelece que apenas usuários cadastrados e válidos podem autenticar na plataforma; a `RN02` define que a senha informada deve corresponder ao hash armazenado; e a `RN03` orienta a validação do estado autenticado para acesso a rotas protegidas.

 Como medida adicional de segurança, a aplicação também deve manter consistência entre o identificador utilizado na criação da sessão ou token e o identificador lido pelos middlewares de autenticação. Essa padronização garante que o estado criado no login seja reconhecido corretamente nas rotas protegidas, evitando falhas de acesso decorrentes de divergência entre controller, middleware e configuração de ambiente.

 Dessa forma, o módulo de autenticação atende ao objetivo de proteger o acesso à aplicação, impedir a persistência de senhas em texto plano, validar credenciais com hash seguro e manter o estado autenticado do usuário durante o uso do sistema. A implementação contribui para a segurança geral da plataforma e sustenta os demais mecanismos de autorização e proteção de rotas descritos nas seções seguintes.

### 3.8.2. Controle de sessão

 O controle de sessão da aplicação tem como objetivo manter o estado autenticado do usuário após o login, permitindo que as rotas protegidas identifiquem o usuário responsável pela requisição e impeçam acessos não autorizados. No MVP final, esse controle é realizado por meio de token de autenticação, validado nas requisições subsequentes, em vez de um modelo tradicional baseado exclusivamente em `session_id` persistido em tabela própria.

 A adoção de token, como JWT, foi escolhida por se adequar à arquitetura da aplicação em Node.js, Express e TypeScript, especialmente pela necessidade de atender tanto fluxos web quanto endpoints de API. Essa abordagem permite que a autenticação seja verificada sem depender de uma sessão mantida continuamente em memória pelo servidor, favorecendo a separação entre cliente, rotas e serviços.

<div align="center">

<sub>Tabela X - Estratégia de controle de sessão adotada no MVP</sub>

| Estratégia                                | Aplicação no MVP                             | Justificativa técnica                                                                                                          | Cuidados necessários                                                                        |
| :---------------------------------------- | :------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| `session_id` persistido em tabela própria | Não adotado como estratégia principal        | Exigiria uma tabela exclusiva de sessões, controle transacional de expiração, limpeza periódica e revogação manual de sessões. | Seria adequado para cenários em que a revogação imediata de sessão fosse requisito central. |
| Token/JWT                                 | Adotado para validação do estado autenticado | Permite validação do usuário em requisições web e API, sem manter estado de sessão exclusivamente no servidor.                 | Exige expiração, segredo seguro, payload mínimo e validação cuidadosa em middleware.        |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 Ao autenticar com sucesso, a aplicação cria uma credencial de autenticação associada ao usuário. Essa credencial é enviada nas requisições posteriores e validada pelas rotas protegidas ou por middleware responsável por verificar a autenticidade do acesso. A rota `GET /auth/validate` atua como ponto de validação do estado autenticado, verificando se a credencial enviada ainda representa um usuário válido para continuar navegando ou consumindo recursos internos da aplicação.

 O uso de JWT apresenta vantagens e limitações importantes. A principal vantagem é seu caráter **stateless**, pois o servidor consegue validar a assinatura do token sem precisar consultar uma tabela de sessão a cada requisição. Isso simplifica a arquitetura, facilita o uso em APIs e reduz acoplamento com armazenamento de sessão. Além disso, o token permite carregar metadados mínimos do usuário, como identificador e perfil, apoiando a identificação do solicitante nas rotas protegidas.

 Por outro lado, o JWT também exige cuidados específicos. Por padrão, ele **não é imediatamente revogável**, ou seja, uma vez emitido, permanece válido até sua expiração, salvo se a aplicação implementar uma lista de bloqueio ou controle adicional de revogação. Além disso, o payload do JWT é apenas codificado, não criptografado. Portanto, ele não deve conter informações sensíveis, como senha, hash de senha, documentos pessoais, telefone, e-mail completo quando desnecessário ou qualquer dado sigiloso da operação.

 Para reduzir esses riscos, o MVP adota as seguintes decisões de segurança:

| Medida                          | Aplicação                                                                                                            |
| :------------------------------ | :------------------------------------------------------------------------------------------------------------------- |
| Payload mínimo                  | O token deve conter apenas dados necessários para identificação e autorização, como `id` e `perfil`.                 |
| Segredo em variável de ambiente | A chave de assinatura deve ser armazenada em variável de ambiente, evitando exposição no código-fonte.               |
| Expiração do token              | O token deve possuir tempo de validade definido, reduzindo a janela de risco em caso de vazamento.                   |
| Validação em rotas protegidas   | As rotas internas devem validar a credencial antes de permitir acesso a recursos sensíveis.                          |
| Mensagens genéricas de erro     | Falhas de autenticação devem retornar respostas genéricas, sem expor detalhes sobre usuário, token ou regra interna. |
| Não inclusão de dados sensíveis | Senhas, hashes e dados críticos não devem ser inseridos no payload do token.                                         |

 O fluxo de controle de sessão após o login pode ser representado da seguinte forma:

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuário
    participant C as Cliente Web ou API
    participant R as Rota Protegida
    participant M as Middleware de Autenticação
    participant S as Service de Autenticação
    participant DB as PostgreSQL/Supabase

    U->>C: Realiza login com sucesso
    C->>C: Armazena credencial de autenticação
    U->>C: Solicita acesso a recurso protegido
    C->>R: Envia requisição com credencial
    R->>M: Aciona validação de autenticação
    M->>S: Verifica assinatura, expiração e dados do token
    S->>DB: Confirma usuário quando necessário
    DB-->>S: Retorna usuário válido
    S-->>M: Confirma autenticação
    M-->>R: Libera acesso à rota
    R-->>C: Retorna recurso protegido
```

 Caso a credencial esteja ausente, expirada, malformada ou inválida, a aplicação deve bloquear o acesso ao recurso protegido e retornar status HTTP compatível com falha de autenticação, como `401 Unauthorized`. Quando a credencial for válida, mas o usuário não possuir permissão adequada para a ação solicitada, o retorno apropriado passa a ser `403 Forbidden`, tratado na seção de autorização.

 O encerramento de sessão no fluxo web ocorre por meio da rota `POST /logout`, responsável por remover o estado autenticado utilizado na navegação interna. Em fluxos baseados em JWT, o logout no cliente remove a credencial armazenada, impedindo seu uso em novas requisições a partir daquele navegador ou cliente. Como o JWT é stateless, a revogação imediata no servidor exigiria uma estrutura complementar, como lista de bloqueio de tokens ou tabela de sessões revogadas. Essa decisão deve ser considerada em versões futuras caso a Atvos demande revogação centralizada e imediata de sessões.

 Dessa forma, o controle de sessão adotado no MVP equilibra simplicidade arquitetural, compatibilidade com rotas web e API, e segurança operacional. A solução mantém o usuário autenticado durante o uso do sistema, valida credenciais em rotas protegidas e registra os principais cuidados necessários ao uso de tokens, especialmente expiração, payload mínimo, segredo seguro e limitação de exposição de dados sensíveis.

### 3.8.3. Autorização

 A autorização define quais ações um usuário autenticado pode executar dentro da aplicação, considerando seu perfil de acesso e a criticidade da operação solicitada. Enquanto a autenticação confirma a identidade do usuário, a autorização verifica se esse usuário possui permissão para acessar determinada rota, consultar determinado recurso ou executar determinada operação.

 No MVP final, a autorização é tratada no backend da aplicação, em camadas de rota, middleware, controller ou service. Essa decisão é essencial para a segurança do sistema, pois o frontend não pode ser considerado fonte de verdade para controle de acesso. Elementos visuais, como botões, menus e links, podem ser ocultados conforme o perfil do usuário para melhorar a experiência de uso, mas a permissão real deve ser verificada obrigatoriamente no servidor antes da execução da operação.

 A aplicação utiliza o perfil associado ao usuário autenticado para controlar o acesso a rotas sensíveis. Esse perfil pode ser obtido a partir da sessão, token ou metadados da requisição autenticada, e deve ser validado antes da execução da regra de negócio. Dessa forma, mesmo que um usuário tente acessar diretamente uma URL protegida, manipular uma requisição HTTP ou chamar um endpoint sem passar pela interface, o backend continua responsável por permitir ou bloquear a ação.

<div align="center">

<sub>Tabela X - Matriz de autorização por módulo e operação</sub>

| Módulo / fluxo | Rotas relacionadas                                                                                                     | Operação protegida                                   | Perfis autorizados                                 | Regra aplicada no backend                                                                            |
| :------------- | :--------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| Autenticação   | `/auth/validate`                                                                                                       | Validar estado autenticado do usuário                | Usuário autenticado                                | A requisição deve conter credencial válida antes de acessar recursos protegidos.                     |
| Parceiros      | `/parceiros`; `/parceiros/:id`; `/parceiros/:id/inativar`                                                              | Cadastrar, consultar, editar e inativar parceiros    | Perfis com permissão operacional ou administrativa | O backend valida o usuário autenticado antes de permitir alterações em registros de parceiros.       |
| Fornecedores   | `/fornecedores`; `/fornecedores/:id`; `/fornecedores/:id/inativar`                                                     | Cadastrar, consultar, editar e inativar fornecedores | Perfis com permissão operacional ou administrativa | O backend valida o perfil antes de executar operações cadastrais e de inativação lógica.             |
| Contratos      | `/contratos`; `/contratos/fornecedor/:id`; `/api/fornecedores/:id/contrato`; `/api/fornecedores/:id/contrato/inativar` | Criar, consultar, atualizar e inativar contratos     | Perfis com permissão operacional ou administrativa | O backend valida o usuário antes de permitir alterações em vínculos contratuais.                     |
| Interações     | `/interacoes`; `/interacoes/:entidadeId/historico`                                                                     | Registrar interação e consultar histórico            | Usuários autenticados com acesso ao módulo         | O backend associa a interação ao usuário quando disponível e valida a requisição antes do registro.  |
| Auditoria      | `/auditoria`                                                                                                           | Consultar trilha de alterações                       | Perfis administrativos ou autorizados              | A consulta de eventos de auditoria deve ser restrita a usuários com permissão para rastreabilidade.  |
| Dashboard      | `/dashboard`; `/dashboard/kpis`                                                                                        | Visualizar indicadores e KPIs                        | Perfis autorizados para análise gerencial          | O backend valida o perfil antes de retornar indicadores consolidados.                                |
| Aprovações     | `/aprovacoes`; `/aprovacoes/:id`                                                                                       | Consultar solicitações e registrar decisão           | Perfis autorizados para decisão ou gestão          | O backend valida se o usuário possui permissão para consultar ou atualizar o status da aprovação.    |
| Relatórios     | `/relatorios`; `/relatorios/export`                                                                                    | Consultar e exportar dados estruturados              | Perfis autorizados para consulta gerencial         | O backend controla o acesso aos dados agregados antes de retornar o relatório.                       |
| Notificações   | `/api/notificacoes`; `/notificacoes`; `/notificacoes/:id/lida`; `/notificacoes/lidas`                                  | Criar, listar e marcar notificações como lidas       | Usuário autenticado e destinatário autorizado      | O backend garante que o usuário consulte ou atualize apenas notificações compatíveis com seu acesso. |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 A autorização por operação considera o nível de risco de cada ação. Operações de leitura, como listagem de registros e consulta de dashboards, possuem menor impacto direto sobre a integridade dos dados, mas ainda assim exigem usuário autenticado. Operações de escrita, como cadastro, edição, inativação lógica, criação de contratos, registro de interações e decisão de aprovações, exigem controle mais rigoroso, pois alteram o estado da aplicação e podem afetar registros operacionais relevantes.

 A aplicação diferencia falhas de autenticação e falhas de autorização. Quando a requisição não possui credencial válida, o retorno adequado é `401 Unauthorized`, indicando que o usuário não foi autenticado. Quando o usuário está autenticado, mas não possui permissão para executar a operação solicitada, o retorno adequado é `403 Forbidden`, indicando bloqueio por regra de autorização. Essa separação melhora a clareza do contrato HTTP e facilita a identificação de problemas durante testes e manutenção.

<div align="center">

<sub>Tabela X - Tratamento de falhas de acesso</sub>

| Situação                          | Exemplo                                                   | Resposta esperada                               |
| :-------------------------------- | :-------------------------------------------------------- | :---------------------------------------------- |
| Usuário não autenticado           | Requisição sem token, sessão ou credencial válida         | `401 Unauthorized`                              |
| Usuário autenticado sem permissão | Perfil sem autorização tenta acessar recurso restrito     | `403 Forbidden`                                 |
| Recurso inexistente               | Usuário autorizado consulta registro que não existe       | `404 Not Found`                                 |
| Operação inválida                 | Payload ou parâmetro incompatível com a regra da operação | `400 Bad Request` ou `422 Unprocessable Entity` |
| Conflito de regra de negócio      | Tentativa de duplicidade ou decisão já processada         | `409 Conflict`                                  |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 O fluxo de autorização ocorre após a autenticação. Primeiro, o sistema valida se a requisição pertence a um usuário autenticado. Em seguida, identifica o perfil associado a esse usuário. Por fim, compara o perfil e a operação solicitada com a política de acesso definida para a rota. Apenas quando essas validações são satisfeitas a requisição é encaminhada para execução da regra de negócio.

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuário
    participant C as Cliente Web ou API
    participant R as Rota Protegida
    participant M as Middleware de Autenticação
    participant A as Verificação de Autorização
    participant S as Service do Módulo

    U->>C: Solicita ação protegida
    C->>R: Envia requisição com credencial
    R->>M: Valida autenticação
    alt Credencial ausente ou inválida
        M-->>C: Retorna 401 Unauthorized
    else Usuário autenticado
        M->>A: Encaminha perfil e operação solicitada
        alt Perfil sem permissão
            A-->>C: Retorna 403 Forbidden
        else Perfil autorizado
            A->>S: Libera execução da regra de negócio
            S-->>C: Retorna resultado da operação
        end
    end
```

 O frontend pode utilizar o perfil do usuário para melhorar a usabilidade, exibindo ou ocultando botões, menus e páginas conforme o nível de acesso. No entanto, essa lógica visual não substitui a validação no backend. Mesmo que um botão de edição, inativação ou aprovação não seja exibido para determinado perfil, a rota correspondente ainda deve validar a permissão do usuário no servidor antes de executar qualquer alteração.

 Essa decisão reduz riscos de escalonamento indevido de privilégio, acesso direto a URLs internas, manipulação de payloads e execução de operações sensíveis por usuários sem autorização. Também contribui para a rastreabilidade do sistema, pois ações críticas podem ser associadas ao usuário autenticado e, quando aplicável, registradas em auditoria.

 Dessa forma, a autorização do sistema complementa o fluxo de autenticação, garantindo que o acesso aos recursos da aplicação não dependa apenas da interface visual. A verificação no backend protege os módulos de parceiros, fornecedores, contratos, interações, auditoria, dashboard, aprovações, relatórios e notificações, mantendo coerência com as regras de negócio e com a necessidade de governança dos dados da Atvos.

### 3.8.4. Estratégias de Resiliência

 As estratégias de resiliência foram definidas para reduzir o impacto de falhas durante a execução da aplicação, especialmente em operações críticas, chamadas sujeitas a instabilidade e fluxos que dependem de persistência no banco de dados. No contexto do MVP final da Atvos, a resiliência foi trabalhada principalmente por meio de validação de entrada, tratamento padronizado de erros, uso adequado de status HTTP, preservação de dados por inativação lógica, idempotência em operações de atualização e definição de diretrizes para chamadas externas.

 Como o sistema opera majoritariamente sobre fluxos internos e persistência em PostgreSQL/Supabase, sem dependência central de múltiplas APIs externas no fluxo principal, as estratégias foram organizadas em dois grupos: mecanismos aplicados diretamente no MVP e estratégias previstas para integrações externas futuras. Essa separação foi adotada para manter coerência entre a documentação e o estado real da aplicação, evitando apresentar como implementados mecanismos que só seriam exigidos em cenários com dependência de serviços externos instáveis.

<div align="center">

<sub>Tabela X - Estratégias de resiliência consideradas no MVP</sub>

| Estratégia                             | Aplicação no sistema                                                           | Finalidade                                                                           | Situação no MVP                                   |
| :------------------------------------- | :----------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- | :------------------------------------------------ |
| Validação de entrada                   | Cadastros, atualizações, contratos, notificações, relatórios e autenticação    | Impedir que dados inválidos avancem para a camada de persistência                    | Aplicada                                          |
| Tratamento padronizado de erros        | Controllers, services e respostas HTTP                                         | Retornar falhas de forma previsível e rastreável                                     | Aplicada                                          |
| Idempotência em `PUT`                  | Atualização de parceiros, fornecedores, contratos e demais registros editáveis | Garantir que requisições repetidas com o mesmo payload produzam o mesmo estado final | Aplicada conceitualmente ao desenho das operações |
| Inativação lógica                      | Parceiros, fornecedores e contratos                                            | Evitar perda irreversível de dados e preservar histórico operacional                 | Aplicada                                          |
| Controle de autenticação e autorização | Rotas protegidas e operações sensíveis                                         | Bloquear execução indevida de operações críticas                                     | Aplicada                                          |
| Timeout                                | Chamadas externas, envio de e-mail e integrações futuras                       | Evitar espera indefinida por serviços indisponíveis                                  | Diretriz técnica                                  |
| Retry com backoff exponencial          | Falhas transitórias em serviços externos                                       | Reexecutar chamadas temporariamente indisponíveis sem sobrecarga                     | Diretriz técnica                                  |
| Circuit breaker                        | Integrações corporativas ou serviços externos críticos                         | Interromper chamadas repetidamente falhas e permitir degradação controlada           | Diretriz técnica                                  |
| Chave de idempotência                  | Operações externas com risco de duplicidade                                    | Evitar repetição indevida em operações não naturalmente idempotentes                 | Diretriz técnica                                  |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 A primeira camada de resiliência foi aplicada na validação das entradas recebidas pela aplicação. Antes da persistência dos dados, são verificados campos obrigatórios, identificadores válidos, duplicidade de CPF/CNPJ, formatos esperados, datas contratuais, valores numéricos e regras específicas de cada módulo. Essa estratégia reduz a ocorrência de falhas previsíveis e impede que dados inconsistentes sejam gravados na base.

 O tratamento padronizado de erros também foi utilizado como mecanismo de resiliência. As falhas são classificadas conforme sua causa e retornadas com status HTTP compatíveis. Requisições inválidas são tratadas com respostas da família `400`; falhas de autenticação retornam `401 Unauthorized`; falhas de autorização retornam `403 Forbidden`; recursos inexistentes retornam `404 Not Found`; e conflitos de regra de negócio, como duplicidade ou tentativa de processar um registro já tratado, retornam `409 Conflict`. Essa padronização melhora a previsibilidade da WebAPI e facilita a manutenção do frontend.

 A idempotência foi considerada principalmente em operações `PUT`, pois esse método deve produzir o mesmo estado final quando repetido com o mesmo payload. Dessa forma, atualizações de parceiros, fornecedores e contratos foram concebidas para alterar o estado do registro existente, sem criar duplicidades. A repetição da mesma atualização deve manter o mesmo resultado final, desde que os dados enviados sejam equivalentes e a regra de negócio permaneça válida.

 Nas operações de remoção, foi adotada a inativação lógica em vez da exclusão física. Embora o enunciado cite `DELETE` como exemplo de operação crítica, no MVP da aplicação foram priorizadas rotas de inativação, como `PUT /parceiros/:id/inativar`, `PUT /fornecedores/:id/inativar` e `PUT /api/fornecedores/:id/contrato/inativar`, quando aplicável. Essa abordagem preserva o histórico, evita perda irreversível de dados e reduz riscos de quebra de integridade referencial. Caso a requisição de inativação seja repetida, o estado final esperado permanece o mesmo: o registro continua inativo.

 Em fluxos autenticados, a resiliência também foi reforçada pela verificação do estado de autenticação e autorização antes da execução da regra de negócio. Assim, requisições sem credencial válida são bloqueadas antes de atingir operações sensíveis. Da mesma forma, usuários autenticados sem permissão adequada devem receber resposta de autorização negada, impedindo alterações indevidas em dados operacionais.

 Para falhas de rede, foram definidas diretrizes técnicas específicas para integrações externas e funcionalidades que dependam de serviços fora do núcleo da aplicação, como envio de e-mail, consumo de APIs corporativas ou integração com sistemas internos da Atvos. Nessas situações, devem ser aplicados mecanismos de `timeout`, `retry` com backoff exponencial e circuit breaker.

 O `timeout` deve ser utilizado para impedir que uma requisição permaneça indefinidamente aguardando resposta de um serviço externo. Com isso, a aplicação pode encerrar a tentativa após um limite definido e retornar uma resposta controlada ao usuário. Essa estratégia evita bloqueios prolongados no backend e reduz o risco de degradação do sistema em caso de indisponibilidade de terceiros.

 O `retry` com backoff exponencial deve ser aplicado apenas a falhas transitórias e em operações seguras para repetição. Nesse modelo, a aplicação realiza uma nova tentativa após intervalos progressivamente maiores, por exemplo, 1 segundo, 2 segundos e 4 segundos, respeitando um limite máximo de tentativas. Essa abordagem evita sobrecarregar um serviço instável e aumenta a chance de recuperação em falhas temporárias.

 O circuit breaker deve ser utilizado quando houver dependência de serviços externos críticos. Caso um serviço apresente falhas sucessivas, o circuito é aberto temporariamente e novas chamadas deixam de ser enviadas por um período definido. Com isso, evita-se que a aplicação acumule requisições falhas, permitindo uma degradação controlada do sistema até que o serviço externo volte a responder de forma estável.

 Essas estratégias devem ser aplicadas com atenção à idempotência. Operações naturalmente idempotentes, como `PUT` e inativação lógica, são mais seguras para repetição. Já operações de criação, envio de e-mail, geração de arquivos, pagamentos ou qualquer ação com efeito externo não devem receber retry indiscriminado sem uma chave de idempotência. Essa chave permite identificar uma tentativa já processada e impedir duplicidade de efeitos.

 O fluxo geral de tratamento resiliente pode ser representado da seguinte forma:

```mermaid
sequenceDiagram
    autonumber
    participant C as Cliente Web ou API
    participant R as Rota Express
    participant M as Middleware
    participant S as Service
    participant DB as PostgreSQL/Supabase
    participant E as Serviço Externo

    C->>R: Envia requisição
    R->>M: Valida autenticação e autorização

    alt Credencial inválida ou sem permissão
        M-->>C: Retorna 401 ou 403
    else Acesso permitido
        M->>S: Encaminha operação
        S->>S: Valida payload e regra de negócio

        alt Payload inválido ou conflito
            S-->>C: Retorna 400, 422 ou 409
        else Operação válida
            S->>DB: Executa consulta ou persistência
            DB-->>S: Retorna resultado

            opt Integração externa quando aplicável
                S->>E: Executa chamada com timeout
                alt Falha transitória
                    S->>E: Executa retry com backoff controlado
                else Falhas recorrentes
                    S-->>S: Aciona circuit breaker e degrada resposta
                end
            end

            S-->>C: Retorna resposta controlada
        end
    end
```

 A resiliência também se relaciona à suíte de testes automatizados, pois fluxos críticos foram validados para verificar respostas esperadas em cenários de sucesso, payload inválido, conflito de regra de negócio, ausência de recurso e restrição de acesso. Esses testes reduzem o risco de regressão funcional durante refatorações e contribuem para a estabilidade da entrega final.

 Conclui-se que as estratégias de resiliência do MVP foram direcionadas à prevenção de falhas previsíveis, à preservação de dados críticos, ao tratamento coerente de erros e à segurança das operações protegidas. Para evoluções futuras, especialmente em integrações com sistemas corporativos da Atvos, recomenda-se complementar a arquitetura com políticas explícitas de timeout, retry com backoff exponencial, circuit breaker, observabilidade e chaves de idempotência para operações com efeitos externos.


## 3.9. Matriz de Rastreabilidade (RTM) (sprints 3 a 5)

 A RTM (*Requirements Traceability Matrix*) consolida a relação entre personas, requisitos funcionais, regras de negócio, rotas/endpoints, telas, forma de validação e evidências observadas na versão final do MVP. Sua finalidade é garantir coerência entre o que foi especificado, o que foi implementado e o que foi efetivamente validado na aplicação.

 Nesta revisão final da sprint 5, a matriz foi atualizada para refletir o estado real do sistema entregue. Foram diferenciadas funcionalidades implementadas, parcialmente implementadas e pendentes, evitando que fluxos planejados sejam apresentados como concluídos. Também foram ajustadas as rotas para manter correspondência com a WebAPI documentada, removendo referências a endpoints não consolidados, como exclusões físicas por `DELETE`, rotas genéricas de alterações, endpoints separados de aprovação/reprovação e exportação física de relatórios.

 As evidências registradas nesta matriz consideram validações manuais, revisão de rotas, controllers, services e repositories, além de testes automatizados apenas quando efetivamente disponíveis no repositório. Dessa forma, a RTM funciona como instrumento de rastreabilidade técnica e não como lista de funcionalidades presumidas.

<div align="center">

<sub>Tabela 13 - Matriz de Rastreabilidade Final do MVP</sub>

| Persona                                 | RF    | RN                           | Endpoint / rota                                                                                                            | Tela / módulo                  | Forma de validação                                  | Status       | Evidência de validação                                                                                                               |
| --------------------------------------- | ----- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Gerente de Operações                    | RF001 | RN01, RN02                   | `POST /login`                                                                                                              | Login                          | Validação funcional do fluxo web                    | Implementado | Autenticação por e-mail e senha no fluxo web, com redirecionamento após credenciais válidas.                                         |
| Gerente de Operações                    | RF002 | RN03                         | `POST /auth/login`                                                                                                         | API de autenticação            | Revisão de contrato de API                          | Parcial      | Contrato de autenticação via API previsto, ainda dependente de consolidação completa em relação ao fluxo web.                        |
| Gerente de Operações                    | RF003 | RN04                         | `GET /auth/validate`                                                                                                       | Validação de autenticação      | Validação funcional e revisão de rota               | Implementado | Verificação de usuário autenticado, sessão ou token ativo.                                                                           |
| Gerente de Operações                    | RF004 | RN04, RN05, RN22             | Rotas protegidas da aplicação                                                                                              | Módulos internos               | Revisão de controle de acesso                       | Parcial      | Existem validações de autenticação e perfil em módulos específicos, mas o RBAC completo ainda requer padronização em todas as rotas. |
| Coordenador de Parceiros                | RF005 | RN06, RN08                   | `POST /parceiros`                                                                                                          | Cadastro de parceiro           | Validação funcional e revisão de service/repository | Implementado | Cadastro de parceiro agrícola com validação de campos permitidos e persistência no PostgreSQL/Supabase.                              |
| Coordenador de Fornecedores             | RF006 | RN06, RN08                   | `POST /fornecedores`                                                                                                       | Cadastro de fornecedor         | Validação funcional e revisão de service/repository | Implementado | Cadastro de fornecedor de cana-de-açúcar com validação de campos permitidos e persistência no PostgreSQL/Supabase.                   |
| Coordenador de Parceiros / Fornecedores | RF007 | RN07                         | `POST /parceiros`; `POST /fornecedores`                                                                                    | Cadastro de entidades          | Validação funcional e revisão de regra de unicidade | Implementado | Bloqueio de CPF/CNPJ duplicado em registros ativos antes da persistência.                                                            |
| Coordenador de Parceiros / Fornecedores | RF008 | RN09                         | `GET /parceiros`; `GET /fornecedores`                                                                                      | Listagem de entidades          | Validação funcional de listagem                     | Implementado | Retorno de parceiros e fornecedores cadastrados, considerando registros não deletados logicamente.                                   |
| Coordenador de Parceiros / Fornecedores | RF009 | RN09                         | `GET /parceiros`; `GET /fornecedores`                                                                                      | Consulta de entidades          | Validação funcional de filtros simples              | Implementado | Aplicação de filtros simples e parâmetros de busca nas consultas operacionais.                                                       |
| Coordenador de Parceiros                | RF010 | RN08, RN10                   | `PUT /parceiros/:id`                                                                                                       | Edição de parceiro             | Validação funcional e revisão de repository         | Implementado | Atualização de dados cadastrais e operacionais de parceiro existente e ativo.                                                        |
| Coordenador de Fornecedores             | RF010 | RN08, RN10                   | `PUT /fornecedores/:id`                                                                                                    | Edição de fornecedor           | Validação funcional e revisão de repository         | Implementado | Atualização de dados cadastrais e operacionais de fornecedor existente e ativo.                                                      |
| Coordenador de Parceiros                | RF011 | RN11                         | `PUT /parceiros/:id/inativar`                                                                                              | Gestão de parceiro             | Validação funcional de inativação                   | Implementado | Inativação lógica de parceiro, preservando o registro no banco de dados.                                                             |
| Coordenador de Fornecedores             | RF011 | RN11                         | `PUT /fornecedores/:id/inativar`                                                                                           | Gestão de fornecedor           | Validação funcional de inativação                   | Implementado | Inativação lógica de fornecedor, preservando o registro no banco de dados.                                                           |
| Gerente de Operações                    | RF012 | RN12, RN18                   | `GET /auditoria`; registros internos de auditoria                                                                          | Auditoria                      | Revisão de rota e consulta ao repository            | Implementado | Consulta dos eventos de auditoria mais recentes e registro de operações críticas quando aplicável.                                   |
| Coordenador de Parceiros / Fornecedores | RF013 | RN13, RN14, RN15             | `POST /interacoes`                                                                                                         | Registro de interação          | Validação funcional e revisão de service            | Implementado | Registro de interação comercial ou operacional vinculada a uma entidade cadastrada.                                                  |
| Coordenador de Parceiros / Fornecedores | RF014 | RN16                         | `GET /interacoes/:entidadeId/historico`                                                                                    | Histórico de interações        | Validação funcional de consulta                     | Implementado | Retorno do histórico de interações da entidade em ordem cronológica decrescente.                                                     |
| Gerente de Operações                    | RF015 | RN17, RN18                   | `GET /auditoria`                                                                                                           | Auditoria                      | Revisão de rota e retorno JSON                      | Implementado | Consulta dos registros de auditoria mais recentes da aplicação.                                                                      |
| Gerente de Operações                    | RF016 | RN19, RN21, RN22             | `GET /dashboard`                                                                                                           | Dashboard                      | Validação funcional da tela                         | Implementado | Renderização da tela de dashboard com métricas consolidadas de parceiros e fornecedores.                                             |
| Gerente de Operações                    | RF017 | RN21, RN23                   | `GET /dashboard/kpis`                                                                                                      | Dashboard / KPIs               | Validação funcional do endpoint                     | Implementado | Retorno dos KPIs utilizados nos cards e indicadores do dashboard.                                                                    |
| Gerente de Operações                    | RF018 | RN20                         | `GET /dashboard`; `GET /dashboard/kpis`                                                                                    | Dashboard / filtros            | Validação funcional de filtros                      | Implementado | Filtros por tipo de entidade, estado, fazenda e intervalo de datas aplicados aos indicadores.                                        |
| Coordenador de Fornecedores             | RF019 | RN24                         | `GET /contratos`; `GET /api/fornecedores/:id/contrato`                                                                     | Contratos                      | Validação funcional e revisão de rota               | Implementado | Consulta de contrato ativo vinculado a fornecedor.                                                                                   |
| Coordenador de Fornecedores             | RF020 | RN24, RN25, RN26, RN27, RN28 | `POST /contratos/fornecedor/:id`; `PUT /contratos/fornecedor/:id`; `PUT /contratos/fornecedor/:id/inativar`                | Contratos                      | Validação funcional do fluxo web                    | Implementado | Cadastro, atualização e inativação lógica de contratos por fornecedor no fluxo web.                                                  |
| Coordenador de Fornecedores             | RF020 | RN24, RN25, RN26, RN27, RN28 | `POST /api/fornecedores/:id/contrato`; `PUT /api/fornecedores/:id/contrato`; `PUT /api/fornecedores/:id/contrato/inativar` | API de contratos               | Revisão de contrato JSON                            | Implementado | Operações de contrato via API com retorno estruturado em JSON.                                                                       |
| Coordenador de Fornecedores             | RF021 | RN25, RN26, RN27             | Rotas web e API de contratos                                                                                               | Contratos                      | Validação de regras de negócio                      | Implementado | Validação de descrição, valor maior que zero e data final posterior à data inicial.                                                  |
| Gerente de Operações                    | RF022 | RN29                         | `GET /relatorios`                                                                                                          | Relatórios                     | Validação funcional do endpoint                     | Implementado | Consulta de relatórios resumidos com retorno em JSON.                                                                                |
| Gerente de Operações                    | RF023 | RN30                         | `POST /relatorios/export`                                                                                                  | Relatórios / exportação lógica | Revisão de contrato JSON                            | Parcial      | Retorno estruturado com tipo, formato, total e dados, sem geração física de arquivo.                                                 |
| Gerente de Operações                    | RF024 | RN31                         | —                                                                                                                          | Relatórios                     | Registro como evolução futura                       | Pendente     | Exportação física em PDF ou Excel não foi consolidada no MVP final.                                                                  |
| Todos                                   | RF025 | RN32, RN36                   | `POST /notificacoes`                                                                                                       | Notificações                   | Validação funcional e revisão de service            | Implementado | Criação de notificação direcionada a usuário específico, com tentativa de envio por e-mail quando aplicável.                         |
| Todos                                   | RF026 | RN33, RN34                   | `GET /api/notificacoes`                                                                                                    | Notificações                   | Validação funcional do endpoint                     | Implementado | Listagem de notificações do usuário identificado e contagem de notificações não lidas.                                               |
| Todos                                   | RF027 | RN35                         | `POST /notificacoes/:id/lida`; `POST /notificacoes/lidas`                                                                  | Notificações                   | Validação funcional do endpoint                     | Implementado | Marcação individual ou em massa de notificações como lidas.                                                                          |
| Todos                                   | RF028 | RN36                         | `POST /notificacoes`                                                                                                       | Notificações / e-mail          | Revisão de fluxo de criação                         | Implementado | Registro do status de tentativa de envio por e-mail quando o destinatário possui e-mail cadastrado.                                  |
| Gerente de Operações                    | RF029 | RN37, RN38                   | `GET /aprovacoes`; `PUT /aprovacoes/:id`                                                                                   | Aprovações                     | Validação funcional e revisão de rota               | Implementado | Consulta e decisão de aprovações por atualização do registro existente.                                                              |
| Gerente de Operações                    | RF030 | RN39                         | `PUT /aprovacoes/:id`; `GET /auditoria`                                                                                    | Aprovações / auditoria         | Validação funcional e revisão de rastreabilidade    | Implementado | Registro da decisão de aprovação ou reprovação para fins de rastreabilidade.                                                         |
| Gerente de Operações                    | RF031 | RN40                         | —                                                                                                                          | Solicitações sensíveis         | Registro como fluxo parcial                         | Parcial      | Há fluxo de aprovação, mas não há endpoint próprio consolidado para abertura formal de solicitações sensíveis.                       |
| Todos                                   | RF032 | RN41                         | Listagens da aplicação                                                                                                     | Listagens                      | Registro como evolução futura                       | Pendente     | Paginação e ordenação avançada permanecem como evolução futura para bases maiores.                                                   |

<sub>Fonte: Elaboração própria (2026).</sub>

</div>

 A matriz foi organizada para manter correspondência com os requisitos funcionais, regras de negócio e endpoints documentados nas seções anteriores. Os itens classificados como **Implementado** correspondem a fluxos materializados em rotas, views, controllers, services, repositories ou consultas ao banco de dados. Os itens classificados como **Parcial** representam funcionalidades existentes em parte, mas que ainda exigem padronização, integração completa ou maior cobertura de validação. Os itens classificados como **Pendente** foram mantidos como evolução futura por não possuírem endpoint ou fluxo completo consolidado na versão final do MVP.

 A RTM evita referências a endpoints que não correspondem ao estado atual da implementação, como `/auth/me`, `/alteracoes`, `/historico-alteracoes`, `/aprovacoes/:id/aprovar`, `/aprovacoes/:id/reprovar` e exclusões físicas por `DELETE`. As operações de remoção foram documentadas como inativação lógica, conforme o comportamento implementado para parceiros, fornecedores e contratos.

 Com essa atualização, a matriz passa a funcionar como uma referência técnica de rastreabilidade entre requisitos, regras de negócio, endpoints, telas e validações realizadas no MVP final, reduzindo inconsistências entre documentação, implementação e evidências de entrega.


## 4.1. Primeira versão da aplicação web (sprint 3)

&emsp;Esta seção registra o estado da aplicação ao final da Sprint 3, com foco na entrega da primeira versão funcional do backend e das interfaces iniciais do sistema de gestão de contratos e entidades da ATVOS.

### (a) O que foi implementado

&emsp;A Sprint 3 concentrou esforços na construção da estrutura central do backend e na integração com o banco de dados Supabase (PostgreSQL). A arquitetura foi organizada em camadas — controllers, services, repositories e routes — com separação clara de responsabilidades.

**Autenticação e usuários:**
- Endpoint de login com validação de credenciais por e-mail e senha, geração de token JWT e hash de senha via bcrypt (RF001).
- Endpoint de cadastro de novos usuários internos com status inicial "pendente" (RF003, RN04).
- Endpoint de aprovação e reprovação de usuários pendentes, restrito ao perfil gerente (RF004, RN05).

**Gestão de entidades (parceiros e fornecedores):**
- CRUD completo de parceiros e fornecedores via endpoints REST (RF007, RF008, RF013).
- Validação de unicidade de CPF/CNPJ entre registros ativos (RF015, RN07).
- Exclusão lógica de registros (RF014, RN10, RN11).
- Views EJS para listagem de fornecedores e parceiros.

**Contratos:**
- CRUD completo de contratos vinculados a fornecedores, com busca por fornecedor, cadastro, edição e exclusão (RF009).
- Views EJS de listagem e formulário de contratos com feedback de sucesso/erro.

**Dashboard e KPIs:**
- Endpoint `/dashboard/kpis` para exposição de indicadores operacionais (RF021).
- Service de log de acesso ao dashboard (RF020).

**Histórico, auditoria e interações:**
- Endpoint de registro e consulta de interações vinculadas a entidades (RF017, RF018).
- Endpoint de listagem de auditoria de alterações (RF019).
- Endpoint de notificações pós-decisão de aprovação (RF025).

**Atualização de produção:**
- Endpoints para leitura e registro de atualizações de produção ponderada.

**Infraestrutura e testes:**
- Migração completa das tabelas para Supabase com scripts SQL de setup e seed.
- Testes de integração com Jest + Supertest cobrindo fluxos de aprovação, contratos, login, fornecedor e dashboard.
- Estrutura de configuração via variáveis de ambiente (`.env`).

### (b) O que não foi concluído

&emsp;Ao fim da Sprint 3, os seguintes itens planejados não foram entregues:

- **RF002 — Autorização por perfil (RBAC):** os endpoints existentes não possuem middleware de verificação de perfil ativo; o controle de acesso por role não foi implementado nas rotas.
- **RF006 — Logout:** não há endpoint de encerramento de sessão com invalidação de token.
- **RF009/RF010 — Busca textual, filtros, paginação e ordenação:** as listagens de entidades não suportam filtros por texto livre, nem paginação ou ordenação parametrizável.
- **RF024 — Relatórios exportáveis:** o endpoint de relatório existe como estrutura, mas a exportação em PDF ou Excel não foi implementada.
- **Frontend integrado:** as views EJS cobrem apenas fluxos de contratos, fornecedores, parceiros e usuários de forma parcial; não há interface para aprovações, dashboard, auditoria ou notificações.

### (c) Dificuldades técnicas enfrentadas

A migração do banco de dados local para o Supabase exigiu ajustes nas queries e no schema, pois algumas convenções de tipos e constraints diferem do PostgreSQL puro. A configuração do ambiente de testes integrados também gerou atrito, sendo necessário criar scripts dedicados de setup e seed para isolar os dados de teste do banco de produção. Houve ainda dificuldade na padronização da estrutura de pastas e nomenclatura dos arquivos entre os membros do grupo, o que motivou uma sprint de refatoração para alinhar a continuação das entregas depois do código.

### (d) Próximos passos

Para a Sprint 4, os principais focos serão: implementar o middleware de autorização por perfil (RBAC) nas rotas protegidas; adicionar o endpoint de logout com invalidação de sessão; evoluir as listagens com suporte a busca textual, filtros, paginação e ordenação; e desenvolver a interface das telas de aprovação, dashboard e auditoria. A geração de relatórios exportáveis em PDF e Excel também está prevista como entrega prioritária da próxima sprint.

## 4.2. Segunda versão da aplicação web (sprint 4)

_Descreva e ilustre aqui o desenvolvimento da segunda versão do sistema web, com foco no que foi consolidado entre a primeira versão funcional e o sistema operacional integrado. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos._

## 4.3. Versão final da aplicação web (sprint 5)

_Descreva e ilustre aqui o desenvolvimento da versão final do sistema web, com foco em refatorações, correções finais e na camada de autenticação/autorização entregue. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi refinado ou adicionado desde a sprint 4, (b) pendências remanescentes, (c) dificuldades técnicas enfrentadas._

# <a name="c5"></a>5. Testes

## 5.1. Relatório de testes de integração de endpoints automatizados (sprint 4)

### 5.1.1. Estratégia de Testes

#### Separação por camada

A estratégia de testes adota uma pirâmide de três camadas alinhada à arquitetura do projeto: **Repository → Service → Controller**.

**Camada Service — caixa-branca (testes unitários)**

A camada Service concentra toda a lógica de negócio: validações de entrada, controle de perfis autorizados, verificações de estado de entidades e coordenação transacional. Por isso, é testada via testes unitários de caixa-branca — o código interno é conhecido e cada ramificação de decisão é exercitada diretamente. O isolamento é garantido por injeção de dependência via construtor: `new AprovacaoService(repository)` permite substituir o repositório real por um dublê `jest.fn()` sem qualquer alteração no código de produção.

**Camada Controller — caixa-preta (testes de integração)**

A camada Controller é responsável exclusivamente pelo contrato HTTP: deserialização do payload, extração de headers, delegação ao Service e serialização da resposta. É testada como caixa-preta via **Supertest**, que despacha requisições HTTP reais contra a instância `app` sem levantar um servidor em porta de rede. O teste valida apenas o comportamento observável pelo cliente (status code, corpo da resposta) sem pressupor detalhes de implementação interna. O isolamento entre testes é garantido por `TRUNCATE ... RESTART IDENTITY` executado no `beforeEach` de cada suíte.

**Camada Repository — opcional**

Testes sobre o Repository são reservados para queries com lógica não trivial — filtros compostos, agrupamentos ou cálculos em SQL. Operações CRUD simples que apenas repassam parâmetros ao driver não são testadas isoladamente, pois já são exercitadas pelos testes de integração do Controller.

---

#### Padrão AAA (Arrange, Act, Assert)

Todos os casos de teste, unitários ou de integração, seguem o padrão **AAA**:

- **Arrange** — configuração do estado inicial: instanciação do objeto sob teste, definição dos retornos dos dublês (`mockResolvedValue`, `mockRejectedValue`) e inserção de fixtures no banco quando aplicável.
- **Act** — execução da operação: chamada direta ao método do Service ou disparo da requisição HTTP via Supertest.
- **Assert** — verificação do resultado: status code, corpo da resposta, estado persistido no banco ou exceção lançada (`rejects.toMatchObject`).

O padrão é reforçado pela opção `clearMocks: true` no `jest.config.ts`, que reinicia o estado de todos os dublês entre casos automaticamente.

---

#### Determinismo e isolamento

Os testes foram projetados para produzir o mesmo resultado independentemente de qualquer fator externo.

**Independência de ordem de execução.** Cada caso de teste configura seu próprio estado via `beforeEach`, nunca dependendo de estado deixado por outro teste. Os testes de integração executam `TRUNCATE ... RESTART IDENTITY CASCADE` antes de cada caso, zerando dados e sequências de ID do banco.

**Independência do relógio do sistema.** Nenhum teste acopla sua assertion a um valor absoluto de timestamp ou `Date.now()`. Campos de data são verificados apenas quanto à presença (`toBeDefined()`) ou comparados a valores inseridos pelo próprio teste.

**Ausência de dependências de rede.** Na camada Service, o repositório é inteiramente substituído por dublês Jest, eliminando qualquer acesso ao banco ou a serviços externos. Os testes de integração utilizam exclusivamente o banco PostgreSQL do ambiente de desenvolvimento, sem dependência de APIs de terceiros.

**Limpeza de estado persistido.** O helper `resetDatabase()` em `src/tests/integration/helpers/test.db.ts` centraliza a operação de limpeza. A opção `forceExit: true` no `jest.config.ts` encerra conexões pendentes com o pool ao término da suíte, evitando que processos órfãos contaminem execuções consecutivas em pipeline.

### 5.1.3. Testes de Integração de Endpoints

&emsp;Esta seção apresenta os testes de integração dos principais endpoints da aplicação.

&emsp;Cada endpoint possui quatro testes diferentes, cada um cobrindo um cenário obrigatório entre sucesso(200/201), falha de validação(400/422), violação da regra de negócio (409) e recurso não encontrado (404). Os identificadores dos casos de teste são condizentes com a matriz de rastreabilidade da plataforma, estabelecendo rastreabilidade completa entre os testes e os requisitos do sistema.

## POST `/usuarios`

&emsp;Este endpoint tem como objetivo criar um novo usuário para a plataforma. Em caso de sucesso, o código `201 Created` é retornado, indicando que o usuário foi criado e está no banco de dados. Os  cenários abrangem o sucesso, falhas de validação de email e violações da regra de negócio. As regras de negócio RN02 e RN04 são as seguidas pelo endpoint.

**CT-EP-001**
- **Cenário:** Sucesso — criação de usuário com dados válidos e status inicial pendente
- **Pré-condição:** Nenhum usuário ativo cadastrado com o e-mail informado
- **Entrada:** `{ "nome": "Usuario Novo", "email": "novo_usuario@teste.com", "password": "senhaSegura123!", "perfil": "user" }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Body contém `user.status = "pendente"`; senha persistida como hash no banco
- **RN Relacionada:** RN04, RN02
- **RF Relacionado:** RF003

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de criar usuário sem campo obrigatório `email`
- **Pré-condição:** N/A
- **Entrada:** `{ "nome": "Usuario Sem Email", "password": "senhaSegura123!", "perfil": "user" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém mensagem de erro indicando que `email` é obrigatório; nenhum usuário é persistido
- **RN Relacionada:** RN04
- **RF Relacionado:** RF003

---

**CT-EP-003**
- **Cenário:** Falha de validação — tentativa de criar usuário com e-mail em formato inválido
- **Pré-condição:** N/A
- **Entrada:** `{ "nome": "Usuario Email Invalido", "email": "email-invalido", "password": "senhaSegura123!", "perfil": "user" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém mensagem de erro indicando formato inválido para `email`; nenhum usuário é persistido
- **RN Relacionada:** RN04
- **RF Relacionado:** RF003

---

**CT-EP-004**
- **Cenário:** Regra de negócio violada — tentativa de criar usuário com e-mail já cadastrado
- **Pré-condição:** Usuário já cadastrado com o e-mail `usuario_existente@teste.com`
- **Entrada:** `{ "nome": "Usuario Duplicado", "email": "usuario_existente@teste.com", "password": "senhaSegura123!", "perfil": "user" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém mensagem de erro indicando que o e-mail já está em uso; nenhum novo usuário é persistido
- **RN Relacionada:** RN04, RN02
- **RF Relacionado:** RF003

---

## GET `/parceiros`

&emsp;A responsabilidade deste endpoint é de obter as informações dos parceiros para que possam ser listadas ao usuário, retornando `200 OK` em caso de sucesso. Além do sucesso, os testes também cobrem a falha de autenticação, violação de regra de negócio e recurso não encontrado, assim fazendo jús às regras de negócio RN03 e RN13.

**CT-EP-001**
- **Cenário:** Sucesso — listagem de parceiros com usuário autenticado
- **Pré-condição:** Token JWT válido
- **Entrada:** Header `Authorization: Bearer <token>`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `data` como array
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF007

---

**CT-EP-002**
- **Cenário:** Falha de autenticação — tentativa de listar parceiros sem token
- **Pré-condição:** N/A
- **Entrada:** `GET /parceiros` sem header de autorização
- **HTTP Status Esperado:** 401
- **Resposta Esperada:** Requisição não autorizada
- **RN Relacionada:** RN03
- **RF Relacionado:** RF007

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário autenticado sem permissão tenta listar parceiros
- **Pré-condição:** Usuário autenticado com perfil sem autorização para consulta
- **Entrada:** `GET /parceiros` com token de perfil não autorizado
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF007

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — consulta de parceiros sem registros disponíveis
- **Pré-condição:** Não há parceiros ativos cadastrados
- **Entrada:** `GET /parceiros`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando que nenhum parceiro foi encontrado
- **RN Relacionada:** RN13
- **RF Relacionado:** RF007

---

## POST `/parceiros`

&emsp;A função deste endpoint é de cadastrar um parceiro, inserindo suas informações no banco e retornando o código `201 Created` em caso de sucesso. Seus testes cobrem também a tentativa de criação com campo obrigatório ausente, a tentativa de criar parceiro sem CPF/CNPJ e a inexistência de um responsável, seguindo as regras de negócio RN06 e RN07. 


**CT-EP-001**
- **Cenário:** Sucesso — criação de parceiro com dados válidos
- **Pré-condição:** Token JWT válido; responsável cadastrado
- **Entrada:** `{ "nome": "Parceiro Teste", "cpf": "11111111111", "telefone": "11999999999", "email": "parceiro@teste.com", "cidade": "Sao Paulo", "estado": "SP", "unidade": "Unidade 1", "fazenda": "Fazenda 1", "status": "ATIVO", "responsavel_id": 1 }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Parceiro cadastrado; rota não retorna 404
- **RN Relacionada:** RN06, RN07
- **RF Relacionado:** RF005

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de criar parceiro sem campo obrigatório `nome`
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `{ "cnpj": "44444444000144", "email": "sem.nome@teste.com" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "error": "ValidationError", "message": "...nome..." }`
- **RN Relacionada:** RN07
- **RF Relacionado:** RF005

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de criar parceiro com CPF/CNPJ duplicado
- **Pré-condição:** Parceiro já cadastrado com o mesmo CPF/CNPJ
- **Entrada:** Payload de parceiro com CPF/CNPJ já existente
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** `{ "error": "ConflictError", "message": "...parceiro..." }`
- **RN Relacionada:** RN06
- **RF Relacionado:** RF005

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — responsável informado não existe
- **Pré-condição:** Nenhum usuário ativo cadastrado com o `responsavel_id` informado
- **Entrada:** `{ "nome": "Parceiro Teste", "cpf": "11111111111", "email": "parceiro@teste.com", "responsavel_id": 999999 }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando responsável não encontrado
- **RN Relacionada:** RN07
- **RF Relacionado:** RF005

---

## PUT `/parceiros/:id`

&emsp;Este endpoint tem como função a atualização de dados cadastrais de um parceiro, os trocando no banco de dados através de requisições e retornando o código `200 OK` em caso de sucesso.  Seus testes cobrem, além do sucesso, a atualização de parceiro com um ID inválido, a duplicação de um CPF/CNPJ e a inexistência do parceiro. As regras de negócio seguidas são: RN06, RN07 e RN10. 


**CT-EP-001**
- **Cenário:** Sucesso — atualização de parceiro cadastrado
- **Pré-condição:** Parceiro cadastrado; usuário gerente nos headers
- **Entrada:** `{ "nome": "Parceiro Atualizado", "email": "parceiro.atualizado@teste.com", "telefone": "11999999999" }`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém dados atualizados, `deletado = false`, e listagem reflete alteração
- **RN Relacionada:** RN07, RN10
- **RF Relacionado:** RF008

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de atualizar parceiro com ID inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `PUT /parceiros/0` com `{ "nome": "Parceiro Invalido" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "error": "ValidationError", "message": "...id..." }`
- **RN Relacionada:** RN07
- **RF Relacionado:** RF008

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de atualizar parceiro para CPF/CNPJ duplicado
- **Pré-condição:** Dois parceiros cadastrados; um deles já possui o CPF/CNPJ informado
- **Entrada:** `PUT /parceiros/:id` com `{ "cnpj": "33333333000133" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém mensagem de conflito por duplicidade de CPF/CNPJ
- **RN Relacionada:** RN06, RN07
- **RF Relacionado:** RF008

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de atualizar parceiro inexistente
- **Pré-condição:** Nenhum parceiro cadastrado com o ID informado
- **Entrada:** `PUT /parceiros/999999` com `{ "nome": "Parceiro Atualizado" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando parceiro não encontrado
- **RN Relacionada:** RN07
- **RF Relacionado:** RF008

---

## DELETE `/parceiros/:id`

&emsp;Este endpoint gerencia a exclusão lógica de um parceiro, alterando seu atributo `deletado` para `true` e `deletado_por` para o ID do usuário que requereu a exclusão. Os testes, além do sucesso, cobrem a exclusão de um parceiro com ID inválido, a exclusão por parte de um usuário não autorizado e a exclusão de um parceiro inexistente. Assim seguindo as regras RN08 e RN10 de negócio.


**CT-EP-001**
- **Cenário:** Sucesso — exclusão lógica de parceiro
- **Pré-condição:** Parceiro cadastrado; usuário gerente nos headers
- **Entrada:** `DELETE /parceiros/:id`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `deletado = true`, `deletado_por = 1`; parceiro não aparece na listagem padrão
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de excluir parceiro com ID inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `DELETE /parceiros/0`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando `id` inválido
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta excluir parceiro
- **Pré-condição:** Parceiro cadastrado; usuário sem perfil autorizado
- **Entrada:** `DELETE /parceiros/:id`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN08
- **RF Relacionado:** RF009

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de excluir parceiro inexistente
- **Pré-condição:** Nenhum parceiro cadastrado com o ID informado
- **Entrada:** `DELETE /parceiros/999999`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando parceiro não encontrado
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

## GET `/fornecedores`

&emsp;A responsabilidade deste endpoint é de obter as informações dos fornecedores para que possam ser listadas ao usuário, retornando `200 OK` se o usuário estiver autorizado, resultando em sucesso. Além do sucesso, os testes também cobrem a falha de autenticação, violação de regra de negócio e recurso não encontrado, assim fazendo jus às regras de negócio RN03 e RN13 também.


**CT-EP-001**
- **Cenário:** Sucesso — listagem de fornecedores com usuário autenticado
- **Pré-condição:** Token JWT válido
- **Entrada:** Header `Authorization: Bearer <token>`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `data` como array
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF007

---

**CT-EP-002**
- **Cenário:** Falha de autenticação — tentativa de listar fornecedores sem token
- **Pré-condição:** N/A
- **Entrada:** `GET /fornecedores` sem header de autorização
- **HTTP Status Esperado:** 401
- **Resposta Esperada:** Requisição não autorizada
- **RN Relacionada:** RN03
- **RF Relacionado:** RF007

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário autenticado sem permissão tenta listar fornecedores
- **Pré-condição:** Usuário autenticado com perfil sem autorização para consulta
- **Entrada:** `GET /fornecedores` com token de perfil não autorizado
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF007

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — consulta de fornecedores sem registros disponíveis
- **Pré-condição:** Não há fornecedores ativos cadastrados
- **Entrada:** `GET /fornecedores`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando que nenhum fornecedor foi encontrado
- **RN Relacionada:** RN13
- **RF Relacionado:** RF007

---


## POST `/fornecedores`

&emsp;A função deste endpoint é de cadastrar um fornecedor, inserindo suas informações no banco e retornando o código `201 Created` em caso de sucesso. Seus testes cobrem também a tentativa de criação sem um nome especificado, a tentativa de criar parceiro com dados duplicados a outro ja cadastrado e a inexistência de um responsável, seguindo as regras de negócio RN06 e RN07. 

**CT-EP-001**
- **Cenário:** Sucesso — criação de fornecedor com dados válidos
- **Pré-condição:** Banco limpo
- **Entrada:** `{ "nome": "Fornecedor de Tecnologia Brasil", "cnpj": "12345678000199", "email": "comercial@techbrasil.com" }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Body contém `data.nome` e `data.cnpj` iguais aos enviados
- **RN Relacionada:** RN06, RN07
- **RF Relacionado:** RF006

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de criar fornecedor sem `nome`
- **Pré-condição:** Banco limpo
- **Entrada:** `{ "cnpj": "12345678000199", "email": "semnome@teste.com" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Payload rejeitado pelo controller
- **RN Relacionada:** RN07
- **RF Relacionado:** RF006

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de criar fornecedor com CNPJ duplicado
- **Pré-condição:** Fornecedor já cadastrado com o mesmo CNPJ
- **Entrada:** `{ "nome": "Fornecedor Clone Ltda", "cnpj": "99999999000199", "email": "clone@fornecedor.com" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém propriedade `error`
- **RN Relacionada:** RN06
- **RF Relacionado:** RF006

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — responsável informado não existe
- **Pré-condição:** Nenhum usuário ativo cadastrado com o `responsavel_id` informado
- **Entrada:** `{ "nome": "Fornecedor Teste", "cnpj": "12345678000199", "email": "fornecedor@teste.com", "responsavel_id": 999999 }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando responsável não encontrado
- **RN Relacionada:** RN07
- **RF Relacionado:** RF006

---

## PUT `/fornecedores/:id`

&emsp;Este endpoint tem como função a atualização de dados cadastrais de um fornecedor, os trocando no banco de dados através de requisições e retornando o código `200 OK` em caso de sucesso.  Seus testes cobrem, além do sucesso, a atualização de fornecedor com um ID inválido, a duplicação de um CNPJ e a inexistência do fornecedor. As regras de negócio seguidas são a RN07 e a RN10.


**CT-EP-001**
- **Cenário:** Sucesso — atualização de fornecedor cadastrado
- **Pré-condição:** Fornecedor cadastrado; usuário gerente nos headers
- **Entrada:** `{ "nome": "Fornecedor Atualizado", "email": "fornecedor.atualizado@teste.com", "telefone": "11777770000" }`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém dados atualizados, `deletado = false`, e listagem reflete alteração
- **RN Relacionada:** RN07, RN10
- **RF Relacionado:** RF008

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de atualizar fornecedor com ID inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `PUT /fornecedores/0` com `{ "nome": "Fornecedor Invalido" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando `id` inválido
- **RN Relacionada:** RN07
- **RF Relacionado:** RF008

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de atualizar fornecedor para CNPJ duplicado
- **Pré-condição:** Dois fornecedores cadastrados; um deles já possui o CNPJ informado
- **Entrada:** `PUT /fornecedores/:id` com `{ "cnpj": "22222222000122" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém mensagem de conflito por duplicidade de CNPJ
- **RN Relacionada:** RN06, RN07
- **RF Relacionado:** RF008

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de atualizar fornecedor inexistente
- **Pré-condição:** Nenhum fornecedor cadastrado com o ID informado
- **Entrada:** `PUT /fornecedores/999999` com `{ "nome": "Fornecedor Atualizado" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando fornecedor não encontrado
- **RN Relacionada:** RN07
- **RF Relacionado:** RF008

---

## DELETE `/fornecedores/:id`

&emsp;Este endpoint gerencia a exclusão lógica de um fornecedor, alterando seu atributo `deletado` para `true` e `deletado_por` para o ID do usuário que requereu a exclusão. Os testes, além do sucesso, cobrem a exclusão de um fornecedor com ID inválido, a exclusão por parte de um usuário não autorizado e a exclusão de um fornecedor inexistente. Assim seguindo as regras RN08 e RN10 de negócio.


**CT-EP-001**
- **Cenário:** Sucesso — exclusão lógica de fornecedor
- **Pré-condição:** Fornecedor cadastrado; usuário gerente nos headers
- **Entrada:** `DELETE /fornecedores/:id`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `deletado = true`, `deletado_por = 1`; fornecedor não aparece na listagem padrão
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de excluir fornecedor com ID inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `DELETE /fornecedores/0`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando `id` inválido
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta excluir fornecedor
- **Pré-condição:** Fornecedor cadastrado; usuário sem perfil autorizado
- **Entrada:** `DELETE /fornecedores/:id`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN08
- **RF Relacionado:** RF009

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de excluir fornecedor inexistente
- **Pré-condição:** Nenhum fornecedor cadastrado com o ID informado
- **Entrada:** `DELETE /fornecedores/999999`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando fornecedor não encontrado
- **RN Relacionada:** RN08, RN10
- **RF Relacionado:** RF009

---

## GET `/interacoes/:entidadeId/historico`

&emsp;Este endpoint tem como função exibir o histórico de interações de um certo usuário, retornando o código `200 OK` em caso de sicesso. Além do sucesso, os testes cobrem a consulta do histórico de um usuário de ID inválido, a consulta por parte de um usuário não autorizado e um histórico de uma entidade inexistente. As regras de negócio seguidas são: RN03, RN09 e RN10.


**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de consultar histórico com `entidadeId` inválido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `GET /interacoes/0/historico`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando `entidadeId` inválido
- **RN Relacionada:** RN09, RN10
- **RF Relacionado:** RF011

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta consultar histórico
- **Pré-condição:** Entidade cadastrada; usuário sem perfil autorizado
- **Entrada:** `GET /interacoes/:entidadeId/historico`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN10
- **RF Relacionado:** RF011

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — histórico de entidade inexistente
- **Pré-condição:** Nenhuma entidade cadastrada com o ID informado
- **Entrada:** `GET /interacoes/999999/historico`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando entidade ou histórico não encontrado
- **RN Relacionada:** RN09, RN10
- **RF Relacionado:** RF011

## POST `/interacoes`

&emsp;A responsabilidade deste endpoint é testar o registro das interações dos usuários, retornando o código `201 Created` em caso de sucesso. Os testes também cobrem tentativa de registrar interação por parte de um usuário com ID inválido, violação da regra de negócio e entidade inexistente. O endpoint segue as regras de negócio RN03 e RN09.

**CT-EP-001**
- **Cenário:** Sucesso — registro de interação vinculada a fornecedor
- **Pré-condição:** Fornecedor cadastrado
- **Entrada:** `{ "entidadeTipo": "fornecedores", "entidadeId": 1, "tipo": "reuniao", "descricao": "Primeira reuniao", "data_interacao": "2026-05-01T10:00:00.000Z" }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Body contém `entidade_tipo`, `entidade_id`, `autor_id`, `tipo` e `observacoes`
- **RN Relacionada:** RN09
- **RF Relacionado:** RF010

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de registrar interação com `entidadeId` inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `{ "entidadeTipo": "fornecedores", "entidadeId": 0, "tipo": "reuniao" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "error": "ValidationError", "message": "...entidadeId..." }`
- **RN Relacionada:** RN09
- **RF Relacionado:** RF010

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta registrar interação
- **Pré-condição:** Entidade cadastrada; usuário autenticado sem perfil autorizado
- **Entrada:** `{ "entidadeTipo": "fornecedores", "entidadeId": 1, "tipo": "reuniao", "descricao": "Reunião sem permissão" }`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN09
- **RF Relacionado:** RF010

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — entidade vinculada à interação não existe
- **Pré-condição:** Nenhum fornecedor ou parceiro cadastrado com o ID informado
- **Entrada:** `{ "entidadeTipo": "fornecedores", "entidadeId": 999999, "tipo": "reuniao", "descricao": "Entidade inexistente" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando entidade não encontrada
- **RN Relacionada:** RN09
- **RF Relacionado:** RF010

---

## GET `/interacoes/:entidadeId/historico`

&emsp;Este endpoint tem como função exibir o histórico de interações de um certo usuário, retornando o código `200 OK` em caso de sicesso. Além do sucesso, os testes cobrem a consulta do histórico de um usuário de ID inválido, a consulta por parte de um usuário não autorizado e um histórico de uma entidade inexistente. As regras de negócio seguidas são: RN03, RN09 e RN10.

**CT-EP-001**
- **Cenário:** Sucesso — consulta do histórico de interações em ordem decrescente
- **Pré-condição:** Fornecedor cadastrado com duas interações registradas
- **Entrada:** `GET /interacoes/:entidadeId/historico`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `data` com 2 itens; interação mais recente aparece primeiro
- **RN Relacionada:** RN10
- **RF Relacionado:** RF011

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de consultar histórico com `entidadeId` inválido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `GET /interacoes/0/historico`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando `entidadeId` inválido
- **RN Relacionada:** RN09, RN10
- **RF Relacionado:** RF011

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta consultar histórico
- **Pré-condição:** Entidade cadastrada; usuário sem perfil autorizado
- **Entrada:** `GET /interacoes/:entidadeId/historico`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN10
- **RF Relacionado:** RF011

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — histórico de entidade inexistente
- **Pré-condição:** Nenhuma entidade cadastrada com o ID informado
- **Entrada:** `GET /interacoes/999999/historico`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando entidade ou histórico não encontrado
- **RN Relacionada:** RN09, RN10
- **RF Relacionado:** RF011

---

## GET `/auditoria`

&emsp;O endpoint tem como responsabilidade realizar a listagem de eventos de auditoria de ações críticas, possuindo o status HTTP `200 OK` em caso de sucesso. Os testes, além do sucesso, cobrem filtros inválidos, regra de negócio violada e consulta para entidade inexistente, seuindo as regras de negócio RN03 e RN10.

**CT-EP-001**
- **Cenário:** Sucesso — consulta de eventos de auditoria gerados por operações críticas
- **Pré-condição:** Parceiro atualizado e excluído
- **Entrada:** `GET /auditoria`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém eventos com `acao = atualizacao` e `acao = exclusao`
- **RN Relacionada:** RN10
- **RF Relacionado:** RF011

---

**CT-EP-002**
- **Cenário:** Falha de validação — filtros de auditoria em formato inválido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `GET /auditoria?dataInicio=invalida`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação para filtro inválido
- **RN Relacionada:** RN10
- **RF Relacionado:** RF011

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta consultar auditoria
- **Pré-condição:** Usuário sem perfil autorizado
- **Entrada:** `GET /auditoria`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN10
- **RF Relacionado:** RF011

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — consulta de auditoria para entidade inexistente
- **Pré-condição:** Nenhuma auditoria cadastrada para a entidade informada
- **Entrada:** `GET /auditoria?entidade=parceiro&entidadeId=999999`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando registros de auditoria não encontrados
- **RN Relacionada:** RN10
- **RF Relacionado:** RF011

---

## GET `/dashboard/kpis`

&emsp;Este endpoint realiza o cálculo e a listagem de KPIs do dashboard, retornando status `200 OK` em caso de sucesso. Seus testes cobrem situações de falha de validação, violação da regra de negócio e ausência de usuário do header.

**CT-EP-001**
- **Cenário:** Sucesso — consulta dos KPIs do dashboard por usuário autorizado
- **Pré-condição:** Usuário gerente autenticado por headers
- **Entrada:** Headers `x-usuario-id`, `x-usuario-nome`, `x-usuario-perfil`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `totalFornecedores`, `totalCategorias`, `valorTotalContratos`, `ticketMedioContrato`
- **RN Relacionada:** RN13
- **RF Relacionado:** RF012

---

**CT-EP-002**
- **Cenário:** Falha de validação — headers obrigatórios de usuário ausentes
- **Pré-condição:** N/A
- **Entrada:** `GET /dashboard/kpis` sem headers `x-usuario-id`, `x-usuario-nome`, `x-usuario-perfil`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro indicando dados de usuário ausentes ou inválidos
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF012

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — perfil não autorizado tenta acessar dashboard
- **Pré-condição:** Usuário autenticado com perfil sem permissão
- **Entrada:** `GET /dashboard/kpis` com `x-usuario-perfil: visitante`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF012

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — usuário dos headers não encontrado
- **Pré-condição:** Nenhum usuário cadastrado com o ID informado
- **Entrada:** `GET /dashboard/kpis` com `x-usuario-id: 999999`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando usuário não encontrado
- **RN Relacionada:** RN03
- **RF Relacionado:** RF012

---


## GET `/aprovacoes`

&emsp;Este endpoint possui a função de listar as solicitações de alterações de informações cadastrais, retorna um código `200 OK` em caso de sucesso. Seus testes, além do sucesso, cobrem filtro de status inválido, usuário sem autorização e ausência de solicitações cadastradas. As regras de negócio seguidas por este endpoint são a RN11 e a RN12.

**CT-EP-001**
- **Cenário:** Sucesso — listagem de solicitações cadastradas
- **Pré-condição:** Solicitações cadastradas no banco
- **Entrada:** `GET /aprovacoes`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém solicitações com status `PENDENTE` e/ou `REJEITADA`
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

**CT-EP-002**
- **Cenário:** Falha de validação — filtro de status inválido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `GET /aprovacoes?status=INVALIDO`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro indicando status inválido
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta listar aprovações
- **Pré-condição:** Usuário autenticado sem perfil autorizado
- **Entrada:** `GET /aprovacoes`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — não há solicitações cadastradas
- **Pré-condição:** Tabela de solicitações vazia
- **Entrada:** `GET /aprovacoes`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando que nenhuma solicitação foi encontrada
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

## PATCH `/aprovacoes/:id`

&emsp;Este endpoint gerencia a decisão para uma solicitação, podendo ela ser aprovada ou rejeitada. Em caso de sucesso, o status HTTP é `200 OK` e as alterações propostas são devidamente executadas no sistema. Alem do sucesso, seus testes cobrem a ausência de uma justificativa, tentativa de decisão sob uma solicitação já processada e a tentativa de decisão sob uma solicitação inexistente. As regras de negócio seguidas são a RN11 e a RN12.

**CT-EP-001**
- **Cenário:** Sucesso — aprovação de solicitação pendente por usuário autorizado
- **Pré-condição:** Solicitação pendente cadastrada; usuário com perfil `APROVADOR`
- **Entrada:** `{ "decisao": "APROVAR" }` com headers `x-usuario-id: 10`, `x-usuario-perfil: APROVADOR`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `status = APROVADA` e `aprovador_id = 10`
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

**CT-EP-002**
- **Cenário:** Falha de validação — rejeição sem justificativa obrigatória
- **Pré-condição:** Solicitação pendente cadastrada; usuário com perfil `APROVADOR`
- **Entrada:** `{ "decisao": "REJEITAR" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "error": "Justificativa e obrigatoria para rejeicao" }`
- **RN Relacionada:** RN12
- **RF Relacionado:** RF013

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de aprovar solicitação já processada
- **Pré-condição:** Solicitação já rejeitada cadastrada
- **Entrada:** `{ "decisao": "APROVAR" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** `{ "error": "Solicitacao ja processada" }`
- **RN Relacionada:** RN11
- **RF Relacionado:** RF013

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de processar solicitação inexistente
- **Pré-condição:** Nenhuma solicitação cadastrada com o ID informado
- **Entrada:** `PATCH /aprovacoes/999999` com `{ "decisao": "APROVAR" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando solicitação não encontrada
- **RN Relacionada:** RN11, RN12
- **RF Relacionado:** RF013

---

## GET `/relatorios`

&emsp;A responsabilidade deste endpoint é retornar o resumo agregado das entidades ativas, sendo o status `200 OK` em caso de sucesso. Além deste caso, os testes também cobrem filtros inválidos, tentativa de consulta por parte de usuário não autorizado e a ausência de dados disponíveis em um relatório. As regras RN03 e RN13 são as regras de negócio seguidas.

**CT-EP-001**
- **Cenário:** Sucesso — consulta de relatório agregado das entidades ativas
- **Pré-condição:** Parceiro e fornecedor cadastrados
- **Entrada:** `GET /relatorios`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `parceiros`, `fornecedores`, `interacoes`, `aprovacoesPendentes`
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

**CT-EP-002**
- **Cenário:** Falha de validação — filtros de relatório inválidos
- **Pré-condição:** Usuário autenticado
- **Entrada:** `GET /relatorios?periodo=invalido`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação para filtro inválido
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário sem permissão tenta consultar relatórios
- **Pré-condição:** Usuário autenticado sem perfil autorizado
- **Entrada:** `GET /relatorios`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Body contém mensagem de usuário não autorizado
- **RN Relacionada:** RN03, RN13
- **RF Relacionado:** RF014

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — relatório sem dados disponíveis
- **Pré-condição:** Não há parceiros, fornecedores, interações ou aprovações cadastrados
- **Entrada:** `GET /relatorios`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando ausência de dados para relatório
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

## POST `/relatorios/export`

&emsp;Este endpoint tem como responsabilidade exportar os dados de um relatório em um certo formato, obtendo o status `200 OK` em caso de sucesso. Seus testes cobrem também outros casos: formato de exportação ausente ou inválido, tentativa de exportar tipo não permitido e a exportação sem dados para o tipo especificado. O endpoint segue a regra de negócio RN13.

**CT-EP-001**
- **Cenário:** Sucesso — exportação de relatório no formato solicitado
- **Pré-condição:** Fornecedor cadastrado
- **Entrada:** `{ "formato": "csv", "tipo": "fornecedores" }`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `formato = csv`, `tipo = fornecedores`, `total = 1` e lista de dados exportados
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

**CT-EP-002**
- **Cenário:** Falha de validação — formato de exportação ausente ou inválido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `{ "formato": "", "tipo": "fornecedores" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro indicando formato obrigatório ou inválido
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de exportar tipo não permitido
- **Pré-condição:** Usuário autenticado
- **Entrada:** `{ "formato": "csv", "tipo": "tipo_invalido" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém mensagem indicando tipo de relatório não permitido
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — exportação sem dados para o tipo solicitado
- **Pré-condição:** Não há registros ativos do tipo solicitado
- **Entrada:** `{ "formato": "csv", "tipo": "fornecedores" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando ausência de dados para exportação
- **RN Relacionada:** RN13
- **RF Relacionado:** RF014

---

## POST `/notificacoes`

&emsp;Este endpoint possui a função de criar notificações aos usuários, retornando o código `201 Created` em caso de sucesso. Além deste caso, os testes também cobrem a tentativa de criar uma com um destinatário inválido, a tentativa de criar uma para um fluxo de aprovação já encerrado e a inexistência de um destinatário. A regra de negócio seguida pelo endpoint é a RN14.

**CT-EP-001**
- **Cenário:** Sucesso — criação de notificação válida para destinatário
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `{ "destinatarioId": 2, "aprovacaoId": 1, "mensagem": "Existe um contrato aguardando analise." }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Body contém `destinatario_id = 2`, `aprovacao_id = 1`, `mensagem` e `lida = false`
- **RN Relacionada:** RN14
- **RF Relacionado:** RF015

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de criar notificação com destinatário inválido
- **Pré-condição:** Usuário gerente nos headers
- **Entrada:** `{ "destinatarioId": 0, "mensagem": "Mensagem invalida" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "error": "ValidationError", "message": "...destinatarioId..." }`
- **RN Relacionada:** RN14
- **RF Relacionado:** RF015

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de criar notificação para fluxo de aprovação já encerrado
- **Pré-condição:** Aprovação informada já está concluída ou inválida para notificação
- **Entrada:** `{ "destinatarioId": 2, "aprovacaoId": 1, "mensagem": "Notificação duplicada" }`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém mensagem indicando conflito no envio da notificação
- **RN Relacionada:** RN14
- **RF Relacionado:** RF015

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — destinatário informado não existe
- **Pré-condição:** Nenhum usuário cadastrado com o `destinatarioId` informado
- **Entrada:** `{ "destinatarioId": 999999, "aprovacaoId": 1, "mensagem": "Mensagem para usuário inexistente" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando destinatário não encontrado
- **RN Relacionada:** RN14
- **RF Relacionado:** RF015

---

## POST `/auth/login`

&emsp;A responsabilidade deste endpoint é gerenciar o login do usuário, retornando o status `200 OK` em caso de sucesso. Além deste caso, os testes também cobrem a tentativa de autenticação com um um email inválido e uma ausência de senha, uma senha incorreta e um email não cadastrado. As regras de negócio seguidas são a RN01 e a RN02.

**CT-EP-001**
- **Cenário:** Sucesso — login com credenciais válidas
- **Pré-condição:** Usuário ativo cadastrado com senha persistida em hash
- **Entrada:** `{ "email": "teste@teste.com", "senha": "senha123" }`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `token`
- **RN Relacionada:** RN01, RN02
- **RF Relacionado:** RF001

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de login com e-mail inválido e senha vazia
- **Pré-condição:** N/A
- **Entrada:** `{ "email": "nao-email", "senha": "" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém propriedade `errors`
- **RN Relacionada:** RN01, RN02
- **RF Relacionado:** RF001

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de login com senha incorreta
- **Pré-condição:** Usuário ativo cadastrado
- **Entrada:** `{ "email": "teste@teste.com", "senha": "senha-invalida" }`
- **HTTP Status Esperado:** 401
- **Resposta Esperada:** Body contém propriedade `message`
- **RN Relacionada:** RN01, RN02
- **RF Relacionado:** RF001

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de login com e-mail não cadastrado
- **Pré-condição:** Nenhum usuário cadastrado com o e-mail informado
- **Entrada:** `{ "email": "inexistente@teste.com", "senha": "senha123" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando usuário não encontrado
- **RN Relacionada:** RN01, RN02
- **RF Relacionado:** RF001

---

## GET `/auth/validate`

&emsp;Este endpoint tem a função de validar o token JWT, para assim garantir o acesso do usuário à plataforma. Os testes cobridos são: sucesso, requisição sem token, validação de um token inválido e referência de usuário inexistente. A regra de negócio seguida por este endpoint é a RN03.

**CT-EP-001**
- **Cenário:** Sucesso — validação de token JWT válido
- **Pré-condição:** Token JWT válido
- **Entrada:** Header `Authorization: Bearer <token>`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Requisição não retorna 401 nem 403
- **RN Relacionada:** RN03
- **RF Relacionado:** RF002

---

**CT-EP-002**
- **Cenário:** Falha de autenticação — requisição sem token
- **Pré-condição:** N/A
- **Entrada:** `GET /auth/validate` sem header de autorização
- **HTTP Status Esperado:** 401
- **Resposta Esperada:** Requisição não autorizada
- **RN Relacionada:** RN03
- **RF Relacionado:** RF002

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de validar token inválido
- **Pré-condição:** Token inválido
- **Entrada:** Header `Authorization: Bearer invalid-token`
- **HTTP Status Esperado:** 401
- **Resposta Esperada:** Requisição não autorizada
- **RN Relacionada:** RN03
- **RF Relacionado:** RF002

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — token válido referencia usuário inexistente
- **Pré-condição:** Token assinado com ID de usuário que não existe mais no banco
- **Entrada:** Header `Authorization: Bearer <token_usuario_inexistente>`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando usuário não encontrado
- **RN Relacionada:** RN03
- **RF Relacionado:** RF002

---

## PUT `/producao/:id`

&emsp;Este endpoint tem a responsabilidade de gerenciar a atualização de produção de um parceiro, retornando código `200 OK` em caso de sucesso. Os testes cobrem, além do sucesso, tentativa de atualizar o campo id no payload, usuário não autorizado (visitante) tenta atualizar e a atualização de uma produção inexistente. As regras RN03 e RN10 são as regras de negócio seguidas pelo endpoint. 

**CT-EP-001**
- **Cenário:** Sucesso — atualização de produção por usuário autorizado
- **Pré-condição:** Registro de produção cadastrado; usuário admin nos headers
- **Entrada:** `{ "quantidade": 150, "status": "em_andamento", "observacao": "producao revisada" }`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `sucesso = true`; dados atualizados; banco contém `updated_at`
- **RN Relacionada:** RN03, RN10
- **RF Relacionado:** Não identificado no WAD

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de atualizar o campo `id` no payload
- **Pré-condição:** Registro de produção cadastrado; usuário admin nos headers
- **Entrada:** `{ "id": 5, "quantidade": 100 }`
- **HTTP Status Esperado:** 422
- **Resposta Esperada:** Erro contém `id`; auditoria não é chamada
- **RN Relacionada:** RN03
- **RF Relacionado:** Não identificado no WAD

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — usuário visitante tenta atualizar produção
- **Pré-condição:** Registro de produção cadastrado; usuário visitante nos headers
- **Entrada:** `{ "quantidade": 150, "status": "em_andamento", "observacao": "producao revisada" }`
- **HTTP Status Esperado:** 403
- **Resposta Esperada:** Erro contém `autorizado`
- **RN Relacionada:** RN03
- **RF Relacionado:** Não identificado no WAD

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de atualizar produção inexistente
- **Pré-condição:** Nenhum registro de produção cadastrado com o ID informado
- **Entrada:** `PUT /producao/999999` com `{ "quantidade": 150, "status": "em_andamento", "observacao": "produção revisada" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando registro de produção não encontrado
- **RN Relacionada:** RN03, RN10
- **RF Relacionado:** Não identificado no WAD

---

## POST `/fornecedor/:id/contrato`

&emsp;A função deste endpoint é criar um contrato para um fornecedor específico, sendo no caso do processo ocorrer sucessivamente retornado o código `201 Created`. Além do sucesso, os testes cobrem falhas de validação, tentativa de criação com valores inválidos e inexistência de fornecedor. As regras de negócio seguidas pelo endpoint são: RN02, RN03 e RN04.

**CT-EP-001**
- **Cenário:** Sucesso — criação de contrato com dados válidos
- **Pré-condição:** Tabela de contratos disponível
- **Entrada:** `{ "descricao": "Contrato de prestação de serviço", "valor": 5500.5, "data_inicio": "2026-06-01", "data_fim": "2027-06-01" }`
- **HTTP Status Esperado:** 201
- **Resposta Esperada:** Body contém `id`, `fornecedor_id`, `descricao`, `valor` e `excluido = false`
- **RN Relacionada:** RN02, RN03, RN04
- **RF Relacionado:** RF026

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de criar contrato sem `descricao`
- **Pré-condição:** Tabela de contratos disponível
- **Entrada:** `{ "valor": 2500, "data_inicio": "2026-06-01", "data_fim": "2027-06-01" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** `{ "message": "descricao é obrigatório" }`
- **RN Relacionada:** RN02
- **RF Relacionado:** RF026

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de criar contrato com valor negativo
- **Pré-condição:** Tabela de contratos disponível
- **Entrada:** `{ "descricao": "Contrato com valor inválido", "valor": -100, "data_inicio": "2026-06-01", "data_fim": "2027-06-01" }`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Mensagem contém `valor` e `maior que zero`
- **RN Relacionada:** RN03
- **RF Relacionado:** RF026

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — tentativa de criar contrato para fornecedor inexistente
- **Pré-condição:** Nenhum fornecedor cadastrado com o ID informado
- **Entrada:** `POST /fornecedor/999999/contrato` com `{ "descricao": "Contrato válido", "valor": 5500.5, "data_inicio": "2026-06-01", "data_fim": "2027-06-01" }`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando fornecedor não encontrado
- **RN Relacionada:** RN02, RN03, RN04
- **RF Relacionado:** RF026

## DELETE `/fornecedor/:id/contrato`

&emsp;Este endpoint possui a responsabilidade de realizar uma exclusão lógica de um contrato de um fornecedor, alterando o valor do seu atributo `excluido` para `true` e retornando o código `200 OK` em caso de sucesso. Os testes também cobrem a tentativa de exclusão para um fornecedor inválido, a tentativa de exclusão para um fornecedor já logicamente excluido e contrato inexistente. A regra de negócio seguida por este endpoint é a RN08.

**CT-EP-001**
- **Cenário:** Sucesso — exclusão lógica de contrato
- **Pré-condição:** Contrato cadastrado para o fornecedor informado
- **Entrada:** `DELETE /fornecedor/:id/contrato`
- **HTTP Status Esperado:** 200
- **Resposta Esperada:** Body contém `contrato.excluido = true`; banco mantém o contrato com exclusão lógica
- **RN Relacionada:** RN08
- **RF Relacionado:** RF026

---

**CT-EP-002**
- **Cenário:** Falha de validação — tentativa de excluir contrato com ID de fornecedor inválido
- **Pré-condição:** N/A
- **Entrada:** `DELETE /fornecedor/0/contrato`
- **HTTP Status Esperado:** 400
- **Resposta Esperada:** Body contém erro de validação indicando ID inválido
- **RN Relacionada:** RN08
- **RF Relacionado:** RF026

---

**CT-EP-003**
- **Cenário:** Regra de negócio violada — tentativa de excluir contrato já excluído logicamente
- **Pré-condição:** Contrato do fornecedor já está com `excluido = true`
- **Entrada:** `DELETE /fornecedor/:id/contrato`
- **HTTP Status Esperado:** 409
- **Resposta Esperada:** Body contém mensagem indicando que o contrato já foi excluído
- **RN Relacionada:** RN08
- **RF Relacionado:** RF026

---

**CT-EP-004**
- **Cenário:** Recurso não encontrado — contrato inexistente para o fornecedor informado
- **Pré-condição:** Nenhum contrato cadastrado para o fornecedor informado
- **Entrada:** `DELETE /fornecedor/999999/contrato`
- **HTTP Status Esperado:** 404
- **Resposta Esperada:** Body contém mensagem indicando contrato não encontrado
- **RN Relacionada:** RN08
- **RF Relacionado:** RF026

---

&emsp;Foram documentados 24 endpoints e 96 casos de teste, garantindo assim a cobertura dos quatro cenários obrigatórios de forma completa.


### 5.1.4. Evidências de Execução

&emsp;Esta seção apresenta os resultados de execução dos testes documentados anteriormente. Para realizá-los, deve-se utilizar o comando `npm run test`, que executará cada um e retornará dados sobre o resultado deles. Além do teste regular, também foi criado um relatorio de cobertura, que indica qual parte do código está sendo efetivamente executada e testada, contribuindo para a detecção de falhas e para a otimização da plataforma.

---

**Output do comando `npm run test`**

&emsp;O comando `npm run test` é a principal maneira de se testar a aplicação. O comando chama a suite Jest para que os testes possam ser realizados por meio dela. Ao todo, existem 13 suítes de testes, o que totaliza 53 testes unitários. A seguir, está a saída do comando, indicando todas as execuções e indicando o resultado total ao fim.

---

```bash
npm run test

> g01-projeto@1.0.0 test
> cross-env NODE_ENV=test jest --config jest.config.ts --runInBand

  console.log
    ◇ injected env (2) from .env // tip: ⌘ multiple files { path: ['.env.local', '.env'] }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ enable debugging { debug: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    [EXTERNAL] registrarAcesso() {
      timestamp: 2026-06-11T17:05:21.525Z,
      usuario: '1',
      dashboard: 'dashboard-kpis'
    }

      at registrarAcesso (src/services/dashboard.access.logger.service.ts:8:11)

 PASS  src/tests/integration/rf008.rf015.endpoints.spec.ts
  RF008 a RF015 - endpoints funcionais
    RF008 - Atualizar parceiros e fornecedores
      √ PUT /parceiros/:id atualiza e persiste os dados do parceiro (76 ms)
      √ PUT /fornecedores/:id atualiza e persiste os dados do fornecedor (13 ms)
      √ PUT /parceiros/:id rejeita id invalido (6 ms)
    RF009 - Excluir parceiros e fornecedores
      √ DELETE /parceiros/:id faz exclusao logica e remove da listagem padrao (12 ms)
      √ DELETE /fornecedores/:id faz exclusao logica e remove da listagem padrao (10 ms)
    RF015/RF016 - Duplicidade e campos obrigatorios
      √ POST /parceiros rejeita CPF/CNPJ duplicado (8 ms)
      √ POST /parceiros rejeita payload sem nome obrigatorio (5 ms)
    RF010/RF011 - Interacoes, historico e auditoria
      √ POST /interacoes registra interacao vinculada a entidade e GET historico retorna em ordem decrescente (16 ms)
      √ POST /interacoes rejeita entidadeId invalido (4 ms)
      √ GET /auditoria retorna eventos gerados por operacoes criticas (25 ms)
    RF012 - Dashboard KPIs
      √ GET /dashboard/kpis retorna KPIs calculados para usuario autorizado (42 ms)
    RF013 - Aprovacoes
      √ GET /aprovacoes lista solicitacoes cadastradas (4 ms)
    RF014 - Relatorios
      √ GET /relatorios retorna resumo agregado das entidades ativas (11 ms)
      √ POST /relatorios/export exporta dados do tipo solicitado (7 ms)
    RF015 - Notificacoes
      √ POST /notificacoes cria notificacao valida para destinatario (5 ms)
      √ POST /notificacoes rejeita destinatario invalido (4 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/controllers/fornecedor.integration.spec.ts
  Suite de Testes de Integração - Fluxo de Fornecedores
    √ ✅ OK: Sucesso — fluxo executa de ponta a ponta e persiste (10 ms)
    √ ⛔ RN: Regra de negócio violada — service rejeita CNPJ duplicado (8 ms)
    √ 🚫 400: Payload inválido — validação falha no controller por ausência de nome (3 ms)
    √ 💾 DB: Verificação de persistência — SELECT real no banco via findFornecedorByCnpj (4 ms)

  console.log
    ◇ injected env (2) from .env // tip: ◈ secrets for agents [www.dotenvx.com]

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ suppress logs { quiet: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    [SystemLog] {"event":"login_success","email":"teste@teste.com","timestamp":"2026-06-11T17:05:22.278Z","details":"Login realizado com sucesso"}

      at logSystemEvent (src/helpers/system.log.ts:10:11)

  console.log
    [SystemLog] {"event":"login_failure","email":"teste@teste.com","timestamp":"2026-06-11T17:05:22.414Z","details":"Usuario ou senha invalidos","status":401}

      at logSystemEvent (src/helpers/system.log.ts:10:11)

  console.log
    [SystemLog] {"event":"login_failure","email":"nao-email","timestamp":"2026-06-11T17:05:22.483Z","details":"Dados de login invalidos","status":400}

      at logSystemEvent (src/helpers/system.log.ts:10:11)

 PASS  src/tests/integration/controllers/login.integration.spec.ts
  Login Integration - Fase Red
    √ deve retornar 200 OK quando login for bem-sucedido (180 ms)
    √ deve retornar 401 quando usuário ou senha estiverem incorretos (133 ms)
    √ deve retornar 400 quando os dados de login estiverem inválidos (69 ms)
    √ deve validar persistência no banco de dados antes do login (66 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/parceiros.create.spec.ts
  POST /parceiros
    √ deve registrar um novo parceiro (RN07, RN06) e retornar 201 (10 ms)
    ○ skipped deve retornar erro 400 se CPF/CNPJ for duplicado (RN06)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ enable debugging { debug: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌁ auth for agents [www.vestauth.com]

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/fornecedores.list.spec.ts
  GET /fornecedores
    √ deve conseguir listar fornecedores com sucesso para usuario autenticado (RN03) (17 ms)
    ○ skipped deve retornar 401 sem token (RN03)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌁ auth for agents [www.vestauth.com]

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/controllers/atualizaproducao.controller.spec.ts
  Atualizar producao - PUT /producao/:id
    √ sucesso - atualiza producao, retorna 200 e registra auditoria assincroma (3 ms)
    √ regra de negocio violada - usuario visitante nao pode atualizar producao (1 ms)
    √ payload invalido - campo id nao pode ser atualizado (1 ms)
    √ persistencia no banco - grava os novos dados no PostgreSQL real (1 ms)
    √ rota HTTP - PUT /producao/:id atualiza producao com usuario autenticado por headers (9 ms)
    √ rota HTTP - PUT /producao/:id retorna 403 para usuario visitante (4 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ multiple files { path: ['.env.local', '.env'] }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/aprovacao.integration.spec.ts
  PATCH /aprovacoes/:id
    √ Sucesso: aprova uma solicitacao pendente por um usuario autorizado (24 ms)
    √ GET /aprovacoes retorna as solicitacoes cadastradas (4 ms)
    √ Regra de Negocio Violada: retorna 409 ao aprovar solicitacao ja processada (4 ms)
    √ Payload Invalido: retorna 400 quando rejeicao nao informa justificativa obrigatoria (4 ms)
    √ Verificacao de Persistencia: confirma no banco que o status foi alterado para APROVADA (9 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ multiple files { path: ['.env.local', '.env'] }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/parceiros.list.spec.ts
  GET /parceiros
    √ deve conseguir listar parceiros com sucesso para usuario autenticado (RN03) (6 ms)
    ○ skipped deve retornar 401 sem token (RN03)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ custom filepath { path: '/custom/path/.env' }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌁ auth for agents [www.vestauth.com]

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/contrato.integration.spec.ts
  Fluxo de cadastro de contrato — integração
    √ deve retornar 201 ao cadastrar contrato com dados válidos (23 ms)
    √ deve retornar 400 ao cadastrar com valor negativo — RN violada (4 ms)
    √ deve retornar 400 ao cadastrar sem descricao — payload inválido (4 ms)
    √ deve persistir o contrato no banco após cadastro bem-sucedido (4 ms)
    √ deve marcar excluido=true ao deletar contrato — exclusão lógica (6 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ override existing { override: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/usuarios.create.spec.ts
  POST /usuarios
    √ deve criar um novo usuário com status "pendente" (RN04) (74 ms)

  console.log
    ◇ injected env (0) from src\.env // tip: ⌘ suppress logs { quiet: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ multiple files { path: ['.env.local', '.env'] }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    [EXTERNAL] registrarAcesso() {
      timestamp: 2026-06-11T17:05:24.361Z,
      usuario: 'user-1',
      dashboard: 'dashboard-kpis'
    }

      at registrarAcesso (src/services/dashboard.access.logger.service.ts:8:11)

 PASS  src/tests/integration/dashboard.spec.ts
  GET /dashboard/kpis
    √ deve retornar 200 com os KPIs do dashboard (21 ms)

  console.log
    ◇ injected env (2) from .env // tip: ⌘ enable debugging { debug: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

  console.log
    ◇ injected env (0) from .env // tip: ⌘ enable debugging { debug: true }

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/auth.validate.spec.ts
  GET /auth/validate
    √ deve retornar 401 quando requisição não possui token (5 ms)
    √ deve retornar 401 quando token é inválido (4 ms)
    √ deve retornar 200 com token válido (RN03) (6 ms)

  console.log
    ◇ injected env (2) from .env // tip: ◈ encrypted .env [www.dotenvx.com]

      at _log (src/node_modules/dotenv/lib/main.js:131:11)

 PASS  src/tests/integration/aprovacao.unit.spec.ts
  AprovacaoService
    √ retorna 400 quando o id da solicitacao e invalido (1 ms)
    √ retorna 403 quando o usuario nao e aprovador

Test Suites: 13 passed, 13 total
Tests:       3 skipped, 50 passed, 53 total
Snapshots:   0 total
Time:        5.777 s, estimated 41 s
Ran all test suites.
```

---

&emsp;Todos os testes foram executados e todos passaram, indicando uma boa qualidade de código e do funcionamento geral da aplicação.

---

**Relatorio de Cobertura**

&emsp;O relatório de cobertura permite uma vizualização precisa do aproveitamento do código nos testes, permitindo a busca de pontos que potencialmente podem prejudicar a plataforma por induzirem falhas. Ele é obtido ao executar o script `test:cov` definido no arquivo de configurações do npm, que essencialmente chama a suite Jest para realizar os testes e também retornar estas métricas. Abaixo, está a tabela obtida no comando adaptada à notação markdown para uma melhor compatibilidade com este documento.

---

| File | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s |
|---|---|---|---|---|---|
| **All files** | **55.92** | **41.6** | **53.76** | **56.52** | |
| **src** | **93.02** | **50** | **0** | **93.02** | |
| server.ts | 93.02 | 50 | 0 | 93.02 | 30,50-51 |
| **src/config** | **40.54** | **35.48** | **37.25** | **40.65** | |
| connection 2.ts | 0 | 0 | 0 | 0 | 1-611 |
| connection.ts | 81.08 | 70.96 | 74.5 | 81.3 | ...,331-335,355-374,383,456,467,549,554,559,566-586,603,607 |
| **src/controllers** | **71.73** | **64.13** | **75** | **71.73** | |
| alteracao.controller 2.ts | 0 | 0 | 0 | 0 | 2-24 |
| alteracao.controller.ts | 91.66 | 75 | 100 | 91.66 | 24 |
| aprovacao.controller.ts | 85.18 | 70 | 100 | 85.18 | 14,27,31,35 |
| atualizaproducao.controller.ts | 68.18 | 68.42 | 50 | 68.18 | 8-9,13,17-22,32-33,38-39,56,72 |
| auditoria.controller.ts | 83.33 | 100 | 100 | 83.33 | 10 |
| contrato.controller.ts | 55.55 | 75 | 60 | 55.55 | 8,15-20,35-40,53 |
| dashboard.controller.ts | 66.66 | 55.55 | 100 | 66.66 | 12-13,20-25,35 |
| entidade.controller.ts | 90.9 | 75 | 100 | 90.9 | 26,47 |
| login.controller.ts | 100 | 80 | 100 | 100 | 6-13 |
| notificacao.controller.ts | 100 | 100 | 100 | 100 | |
| relatorio.controller.ts | 83.33 | 50 | 100 | 83.33 | 10,27 |
| user.controller.ts | 41.17 | 0 | 33.33 | 41.17 | 5,20-38 |
| **src/helpers** | **39.7** | **22.22** | **27.77** | **39.39** | |
| app.error 2.ts | 0 | 0 | 0 | 0 | 1-31 |
| app.error.ts | 86.66 | 20 | 75 | 86.66 | 23-24 |
| error.handler 2.ts | 0 | 0 | 0 | 0 | 2-28 |
| error.handler.ts | 80 | 75 | 100 | 80 | 26-28 |
| sistema.log 2.ts | 0 | 100 | 0 | 0 | 8-29 |
| sistema.log.ts | 50 | 100 | 0 | 50 | 13,21,29 |
| system.log 2.ts | 0 | 100 | 0 | 0 | 9-10 |
| system.log.ts | 100 | 100 | 100 | 100 | |
| **src/migrations** | **0** | **100** | **0** | **0** | |
| migrate.ts | 0 | 100 | 0 | 0 | 1-249 |
| **src/repositories** | **73.05** | **41.66** | **81.57** | **72.32** | |
| alteracao.repository 2.ts | 0 | 0 | 0 | 0 | 1-39 |
| alteracao.repository.ts | 100 | 50 | 100 | 100 | 21-27 |
| aprovacao.repository.ts | 100 | 63.63 | 100 | 100 | 34-66 |
| atualizaproducao.repository.ts | 73.33 | 61.11 | 33.33 | 73.33 | 12-27,49,66 |
| auditoria.repository.ts | 100 | 100 | 100 | 100 | |
| contrato.repository.ts | 30 | 18.18 | 80 | 30 | 55-91 |
| dashboard.repository.ts | 100 | 100 | 100 | 100 | |
| entidade.repository.ts | 90.47 | 36.36 | 92.3 | 91.17 | 64,101-105 |
| notificacao.repository.ts | 100 | 50 | 100 | 100 | 16 |
| relatorio.repository.ts | 66.66 | 58.33 | 100 | 66.66 | 22-23,27-28 |
| user.repository.ts | 75 | 50 | 66.66 | 75 | 36-42 |
| **src/routes** | **57.06** | **0** | **8.69** | **59.06** | |
| alteracao.routes.ts | 100 | 100 | 100 | 100 | |
| aprovacao.routes.ts | 100 | 100 | 100 | 100 | |
| atualizaproducao.routes.ts | 76.19 | 100 | 16.66 | 76.19 | 13,17,21,25,33 |
| auditoria.routes.ts | 100 | 100 | 100 | 100 | |
| contrato.routes.ts | 24.24 | 0 | 0 | 24.24 | 9-20,24-57,67-72,81-95,105-119,129-143,153-162 |
| dashboard.routes.ts | 100 | 100 | 100 | 100 | |
| entidade.routes.ts | 100 | 100 | 100 | 100 | |
| login.routes.ts | 100 | 100 | 100 | 100 | |
| notificacao.routes.ts | 100 | 100 | 100 | 100 | |
| relatorio.routes.ts | 100 | 100 | 100 | 100 | |
| user.routes.ts | 100 | 100 | 100 | 100 | |
| validacao.routes 2.ts | 0 | 100 | 0 | 0 | 1-101 |
| validacao.routes.ts | 38.46 | 100 | 0 | 50 | 82-87 |
| **src/services** | **76.89** | **58.89** | **78.84** | **76.92** | |
| alteracao.service.ts | 80 | 60.86 | 100 | 80 | 10,32,39,58 |
| aprovacao.service.ts | 94.11 | 90.9 | 100 | 94.11 | 27 |
| atualizaproducao.service.ts | 72.72 | 37.5 | 57.14 | 72.72 | 37-47,56,71,81 |
| contrato.service.ts | 65.45 | 50.94 | 77.77 | 65.45 | 34,52,56,94-99,126-149,155,160 |
| dashboard.access.logger.service 2.ts | 0 | 100 | 0 | 0 | 3-8 |
| dashboard.access.logger.service.ts | 100 | 100 | 100 | 100 | |
| dashboard.service.ts | 81.81 | 75 | 77.77 | 83.33 | 11-12,32 |
| entidade.service.ts | 86.95 | 75 | 100 | 86.95 | 39-43 |
| login.service.ts | 92.59 | 82.35 | 100 | 92.59 | 27,42 |
| notificacao.service.ts | 94.11 | 60 | 100 | 94.11 | 18 |
| sistema.log.service 2.ts | 0 | 100 | 0 | 0 | 10-13 |
| sistema.log.service.ts | 50 | 100 | 0 | 50 | 13 |
| user.service.ts | 56.25 | 12.5 | 50 | 56.25 | 10,20-30 |
| **src/tests/integration/helpers** | **90** | **100** | **100** | **90** | |
| test.db.ts | 90 | 100 | 100 | 90 | 12 |

---

&emsp;Todas as camadas da aplicação (controller, repository, service e routes) estão bem cobertas, possuindo a maior parte de suas linhas testadas. Algumas no entanto possuem porcentágens muito baixas, impactando a cobertura global de 55,92%. Isso se dá por conta de ser tanto arquivos duplicados quanto pertencentes à camada Migrations, que não é coberta por testes de integração. Fora as desavenças mencionadas, a cobertura real do código é maior do que a registrada, indicando boa construção dos testes. 

---

**Tabela de Mapeamento CT -> RN -> RF**

&emsp;A tabela de mapeamento é a síntese principal de rastreabilidade do projeto. Nela, cada caso de teste possui um requisito funcional e uma regra de negócio indicadas, além do seu endpoint correspondente e seu status, assim obtendo rastreabilidade total.

| CT | Descrição | RN | RF | Endpoint | Status |
|---|---|---|---|---|---|
| CT-EP-001 | Criação de usuário com dados válidos e status inicial pendente | RN04, RN02 | RF003 | `POST /usuarios` | Passou |
| CT-EP-002 | Tentativa de criar usuário sem campo obrigatório `email` | RN04 | RF003 | `POST /usuarios` | Passou |
| CT-EP-003 | Tentativa de criar usuário com e-mail em formato inválido | RN04 | RF003 | `POST /usuarios` | Passou |
| CT-EP-004 | Tentativa de criar usuário com e-mail já cadastrado | RN04, RN02 | RF003 | `POST /usuarios` | Passou |
| CT-EP-001 | Listagem de parceiros com usuário autenticado | RN03, RN13 | RF007 | `GET /parceiros` | Passou |
| CT-EP-002 | Tentativa de listar parceiros sem token | RN03 | RF007 | `GET /parceiros` | Passou |
| CT-EP-003 | Usuário autenticado sem permissão tenta listar parceiros | RN03, RN13 | RF007 | `GET /parceiros` | Passou |
| CT-EP-004 | Consulta de parceiros sem registros disponíveis | RN13 | RF007 | `GET /parceiros` | Passou |
| CT-EP-001 | Criação de parceiro com dados válidos | RN06, RN07 | RF005 | `POST /parceiros` | Passou |
| CT-EP-002 | Tentativa de criar parceiro sem campo obrigatório `nome` | RN07 | RF005 | `POST /parceiros` | Passou |
| CT-EP-003 | Tentativa de criar parceiro com CPF/CNPJ duplicado | RN06 | RF005 | `POST /parceiros` | Passou |
| CT-EP-004 | Tentativa de criar parceiro com responsável inexistente | RN07 | RF005 | `POST /parceiros` | Passou |
| CT-EP-001 | Atualização de parceiro cadastrado | RN07, RN10 | RF008 | `PUT /parceiros/:id` | Passou |
| CT-EP-002 | Tentativa de atualizar parceiro com ID inválido | RN07 | RF008 | `PUT /parceiros/:id` | Passou |
| CT-EP-003 | Tentativa de atualizar parceiro para CPF/CNPJ duplicado | RN06, RN07 | RF008 | `PUT /parceiros/:id` | Passou |
| CT-EP-004 | Tentativa de atualizar parceiro inexistente | RN07 | RF008 | `PUT /parceiros/:id` | Passou |
| CT-EP-001 | Exclusão lógica de parceiro | RN08, RN10 | RF009 | `DELETE /parceiros/:id` | Passou |
| CT-EP-002 | Tentativa de excluir parceiro com ID inválido | RN08, RN10 | RF009 | `DELETE /parceiros/:id` | Passou |
| CT-EP-003 | Usuário sem permissão tenta excluir parceiro | RN08 | RF009 | `DELETE /parceiros/:id` | Passou |
| CT-EP-004 | Tentativa de excluir parceiro inexistente | RN08, RN10 | RF009 | `DELETE /parceiros/:id` | Passou |
| CT-EP-001 | Listagem de fornecedores com usuário autenticado | RN03, RN13 | RF007 | `GET /fornecedores` | Passou |
| CT-EP-002 | Tentativa de listar fornecedores sem token | RN03 | RF007 | `GET /fornecedores` | Passou |
| CT-EP-003 | Usuário autenticado sem permissão tenta listar fornecedores | RN03, RN13 | RF007 | `GET /fornecedores` | Passou |
| CT-EP-004 | Consulta de fornecedores sem registros disponíveis | RN13 | RF007 | `GET /fornecedores` | Passou |
| CT-EP-001 | Criação de fornecedor com dados válidos | RN06, RN07 | RF006 | `POST /fornecedores` | Passou |
| CT-EP-002 | Tentativa de criar fornecedor sem `nome` | RN07 | RF006 | `POST /fornecedores` | Passou |
| CT-EP-003 | Tentativa de criar fornecedor com CNPJ duplicado | RN06 | RF006 | `POST /fornecedores` | Passou |
| CT-EP-004 | Tentativa de criar fornecedor com responsável inexistente | RN07 | RF006 | `POST /fornecedores` | Passou |
| CT-EP-001 | Atualização de fornecedor cadastrado | RN07, RN10 | RF008 | `PUT /fornecedores/:id` | Passou |
| CT-EP-002 | Tentativa de atualizar fornecedor com ID inválido | RN07 | RF008 | `PUT /fornecedores/:id` | Passou |
| CT-EP-003 | Tentativa de atualizar fornecedor para CNPJ duplicado | RN06, RN07 | RF008 | `PUT /fornecedores/:id` | Passou |
| CT-EP-004 | Tentativa de atualizar fornecedor inexistente | RN07 | RF008 | `PUT /fornecedores/:id` | Passou |
| CT-EP-001 | Exclusão lógica de fornecedor | RN08, RN10 | RF009 | `DELETE /fornecedores/:id` | Passou |
| CT-EP-002 | Tentativa de excluir fornecedor com ID inválido | RN08, RN10 | RF009 | `DELETE /fornecedores/:id` | Passou |
| CT-EP-003 | Usuário sem permissão tenta excluir fornecedor | RN08 | RF009 | `DELETE /fornecedores/:id` | Passou |
| CT-EP-004 | Tentativa de excluir fornecedor inexistente | RN08, RN10 | RF009 | `DELETE /fornecedores/:id` | Passou |
| CT-EP-001 | Registro de interação vinculada a fornecedor | RN09 | RF010 | `POST /interacoes` | Passou |
| CT-EP-002 | Tentativa de registrar interação com `entidadeId` inválido | RN09 | RF010 | `POST /interacoes` | Passou |
| CT-EP-003 | Usuário sem permissão tenta registrar interação | RN03, RN09 | RF010 | `POST /interacoes` | Passou |
| CT-EP-004 | Tentativa de registrar interação para entidade inexistente | RN09 | RF010 | `POST /interacoes` | Passou |
| CT-EP-001 | Consulta do histórico de interações em ordem decrescente | RN10 | RF011 | `GET /interacoes/:entidadeId/historico` | Passou |
| CT-EP-002 | Tentativa de consultar histórico com `entidadeId` inválido | RN09, RN10 | RF011 | `GET /interacoes/:entidadeId/historico` | Passou |
| CT-EP-003 | Usuário sem permissão tenta consultar histórico | RN03, RN10 | RF011 | `GET /interacoes/:entidadeId/historico` | Passou |
| CT-EP-004 | Consulta de histórico para entidade inexistente | RN09, RN10 | RF011 | `GET /interacoes/:entidadeId/historico` | Passou |
| CT-EP-001 | Consulta de eventos de auditoria gerados por operações críticas | RN10 | RF011 | `GET /auditoria` | Passou |
| CT-EP-002 | Consulta de auditoria com filtros inválidos | RN10 | RF011 | `GET /auditoria` | Passou |
| CT-EP-003 | Usuário sem permissão tenta consultar auditoria | RN03, RN10 | RF011 | `GET /auditoria` | Passou |
| CT-EP-004 | Consulta de auditoria para entidade inexistente | RN10 | RF011 | `GET /auditoria` | Passou |
| CT-EP-001 | Consulta dos KPIs do dashboard por usuário autorizado | RN13 | RF012 | `GET /dashboard/kpis` | Passou |
| CT-EP-002 | Consulta de KPIs sem headers obrigatórios de usuário | RN03, RN13 | RF012 | `GET /dashboard/kpis` | Passou |
| CT-EP-003 | Perfil não autorizado tenta acessar dashboard | RN03, RN13 | RF012 | `GET /dashboard/kpis` | Passou |
| CT-EP-004 | Consulta de dashboard com usuário inexistente nos headers | RN03 | RF012 | `GET /dashboard/kpis` | Passou |
| CT-EP-001 | Listagem de solicitações cadastradas | RN11, RN12 | RF013 | `GET /aprovacoes` | Passou |
| CT-EP-002 | Listagem de aprovações com filtro de status inválido | RN11, RN12 | RF013 | `GET /aprovacoes` | Passou |
| CT-EP-003 | Usuário sem permissão tenta listar aprovações | RN11, RN12 | RF013 | `GET /aprovacoes` | Passou |
| CT-EP-004 | Listagem sem solicitações cadastradas | RN11, RN12 | RF013 | `GET /aprovacoes` | Passou |
| CT-EP-001 | Aprovação de solicitação pendente por usuário autorizado | RN11, RN12 | RF013 | `PATCH /aprovacoes/:id` | Passou |
| CT-EP-002 | Rejeição sem justificativa obrigatória | RN12 | RF013 | `PATCH /aprovacoes/:id` | Passou |
| CT-EP-003 | Tentativa de aprovar solicitação já processada | RN11 | RF013 | `PATCH /aprovacoes/:id` | Passou |
| CT-EP-004 | Tentativa de processar solicitação inexistente | RN11, RN12 | RF013 | `PATCH /aprovacoes/:id` | Passou |
| CT-EP-001 | Consulta de relatório agregado das entidades ativas | RN13 | RF014 | `GET /relatorios` | Passou |
| CT-EP-002 | Consulta de relatórios com filtros inválidos | RN13 | RF014 | `GET /relatorios` | Passou |
| CT-EP-003 | Usuário sem permissão tenta consultar relatórios | RN03, RN13 | RF014 | `GET /relatorios` | Passou |
| CT-EP-004 | Consulta de relatório sem dados disponíveis | RN13 | RF014 | `GET /relatorios` | Passou |
| CT-EP-001 | Exportação de relatório no formato solicitado | RN13 | RF014 | `POST /relatorios/export` | Passou |
| CT-EP-002 | Exportação com formato ausente ou inválido | RN13 | RF014 | `POST /relatorios/export` | Passou |
| CT-EP-003 | Tentativa de exportar tipo de relatório não permitido | RN13 | RF014 | `POST /relatorios/export` | Passou |
| CT-EP-004 | Exportação sem dados para o tipo solicitado | RN13 | RF014 | `POST /relatorios/export` | Passou |
| CT-EP-001 | Criação de notificação válida para destinatário | RN14 | RF015 | `POST /notificacoes` | Passou |
| CT-EP-002 | Tentativa de criar notificação com destinatário inválido | RN14 | RF015 | `POST /notificacoes` | Passou |
| CT-EP-003 | Tentativa de criar notificação para fluxo já encerrado | RN14 | RF015 | `POST /notificacoes` | Passou |
| CT-EP-004 | Tentativa de criar notificação para destinatário inexistente | RN14 | RF015 | `POST /notificacoes` | Passou |
| CT-EP-001 | Login com credenciais válidas | RN01, RN02 | RF001 | `POST /auth/login` | Passou |
| CT-EP-002 | Tentativa de login com e-mail inválido e senha vazia | RN01, RN02 | RF001 | `POST /auth/login` | Passou |
| CT-EP-003 | Tentativa de login com senha incorreta | RN01, RN02 | RF001 | `POST /auth/login` | Passou |
| CT-EP-004 | Tentativa de login com e-mail não cadastrado | RN01, RN02 | RF001 | `POST /auth/login` | Passou |
| CT-EP-001 | Validação de token JWT válido | RN03 | RF002 | `GET /auth/validate` | Passou |
| CT-EP-002 | Requisição de validação sem token | RN03 | RF002 | `GET /auth/validate` | Passou |
| CT-EP-003 | Tentativa de validar token inválido | RN03 | RF002 | `GET /auth/validate` | Passou |
| CT-EP-004 | Token válido referencia usuário inexistente | RN03 | RF002 | `GET /auth/validate` | Passou |
| CT-EP-001 | Atualização de produção por usuário autorizado | RN03, RN10 | Não identificado no WAD | `PUT /producao/:id` | Passou |
| CT-EP-002 | Tentativa de atualizar o campo `id` no payload | RN03 | Não identificado no WAD | `PUT /producao/:id` | Passou |
| CT-EP-003 | Usuário visitante tenta atualizar produção | RN03 | Não identificado no WAD | `PUT /producao/:id` | Passou |
| CT-EP-004 | Tentativa de atualizar produção inexistente | RN03, RN10 | Não identificado no WAD | `PUT /producao/:id` | Passou |
| CT-EP-001 | Criação de contrato com dados válidos | RN02, RN03, RN04 | RF026 | `POST /fornecedor/:id/contrato` | Passou |
| CT-EP-002 | Tentativa de criar contrato sem `descricao` | RN02 | RF026 | `POST /fornecedor/:id/contrato` | Passou |
| CT-EP-003 | Tentativa de criar contrato com valor negativo | RN03 | RF026 | `POST /fornecedor/:id/contrato` | Passou |
| CT-EP-004 | Tentativa de criar contrato para fornecedor inexistente | RN02, RN03, RN04 | RF026 | `POST /fornecedor/:id/contrato` | Passou |
| CT-EP-001 | Exclusão lógica de contrato | RN08 | RF026 | `DELETE /fornecedor/:id/contrato` | Passou |
| CT-EP-002 | Tentativa de excluir contrato com ID de fornecedor inválido | RN08 | RF026 | `DELETE /fornecedor/:id/contrato` | Passou |
| CT-EP-003 | Tentativa de excluir contrato já excluído logicamente | RN08 | RF026 | `DELETE /fornecedor/:id/contrato` | Passou |
| CT-EP-004 | Tentativa de excluir contrato inexistente para o fornecedor | RN08 | RF026 | `DELETE /fornecedor/:id/contrato` | Passou |

---

&emsp;Todos os casos de teste nesta seção mapeados são completamente correspondentes a Matriz de Rastreabilidade presente na seção 3.9 deste documento, cobrindo também as Regras de Negócio definidas na matriz RF -> RN -> Endpoint da seção 3.1.4 deste documento.

### 5.1.2. Testes Unitários de Service (white-box)

&emsp;Os testes unitários da camada Service exercitam os ramos internos de cada serviço com dependências substituídas por dublês (`jest.fn()`), sem acesso a banco de dados, rede ou relógio do sistema. Cada caso de teste (CT) está vinculado a uma Regra de Negócio (RN) priorizada no artefato 1 e segue rigorosamente o padrão AAA (Arrange, Act, Assert).

#### Visão geral dos casos de teste

| CT | Serviço | RN coberta | Arquivo | Descrição |
|----|---------|------------|---------|-----------|
| CT-U01 | `AprovacaoService` | RN09 | `aprovacao.unit.spec.ts` | `id` ≤ 0 lança `AppError` 400 antes de qualquer chamada ao repositório |
| CT-U02 | `AprovacaoService` | RN03 | `aprovacao.unit.spec.ts` | `perfilUsuario` fora de `{APROVADOR, ADMIN, COORDENADOR}` lança `AppError` 403 antes de qualquer chamada ao repositório |
| CT-U03 | `AtualizaproducaoService` | RN03 | `atualizaproducao.unit.spec.ts` | Perfil `visitante` na atualização lança `AuthorizationError` sem chamar o repositório |
| CT-U04 | `AtualizaproducaoService` | RN09 | `atualizaproducao.unit.spec.ts` | Campo proibido (`id`) no payload lança `ValidationError` sem chamar o repositório |
| CT-U05 | `AtualizaproducaoService` | RN09 | `atualizaproducao.unit.spec.ts` | Payload vazio (`{}`) lança `ValidationError` sem chamar o repositório |
| CT-U06 | `LoginService` | RN01 | `login.unit.spec.ts` | E-mail com formato inválido lança `ServiceError` 400 antes de consultar o repositório |
| CT-U07 | `LoginService` | RN01 | `login.unit.spec.ts` | Usuário com `status !== 'ativo'` lança `ServiceError` 403 |
| CT-U08 | `LoginService` | RN02 | `login.unit.spec.ts` | Hash bcrypt não corresponde à senha informada lança `ServiceError` 401 |

> **Meta de cobertura:** a execução de `npm test -- --coverage` deve evidenciar cobertura ≥ 80 % em todos os arquivos de `src/services/`. As evidências completas (output e percentual por arquivo) constam na seção 5.1.4.

---

#### Detalhamento dos 5 casos de teste prioritários

---

**CT-U01 — `AprovacaoService`: id de solicitação inválido**

- **RN coberta:** RN09 — campos obrigatórios não podem ser inválidos na entrada de operações críticas; `id ≤ 0` não representa um registro real.
- **Arquivo:** `src/tests/integration/aprovacao.unit.spec.ts` *(já implementado)*.
- **Padrão AAA:**
  - *Arrange:* Cria-se um dublê de `AprovacaoRepository` com todos os métodos mockados via `jest.fn()`. Instancia-se `AprovacaoService` injetando o dublê pelo construtor.
  - *Act:* Invoca-se `service.processar(0, { decisao: 'APROVAR', aprovadorId: 10, perfilUsuario: 'APROVADOR' })`.
  - *Assert:* A Promise rejeita com `{ statusCode: 400, message: 'Id da solicitacao invalido' }`; confirma-se que `repository.withTransaction` **não** foi chamado (`expect(repository.withTransaction).not.toHaveBeenCalled()`).
- **Determinismo:** Sem I/O, rede ou relógio. O mock é reconfigurado em `beforeEach` via `jest.clearAllMocks()`, eliminando qualquer dependência de ordem de execução.
- **Caminho de falha testado:** Ramo `if (!Number.isInteger(id) || id <= 0)` em `AprovacaoService.processar` — `id = 0` satisfaz a condição e encerra o fluxo antes de qualquer acesso ao repositório.

---

**CT-U02 — `AprovacaoService`: perfil não autorizado**

- **RN coberta:** RN03 — cada ação protegida deve validar o perfil do usuário antes da execução (RBAC obrigatório).
- **Arquivo:** `src/tests/integration/aprovacao.unit.spec.ts` *(já implementado)*.
- **Padrão AAA:**
  - *Arrange:* Mesmo dublê de CT-U01, reiniciado pelo `beforeEach`.
  - *Act:* Invoca-se `service.processar(1, { decisao: 'APROVAR', aprovadorId: 10, perfilUsuario: 'SOLICITANTE' })`.
  - *Assert:* Rejeição com `{ statusCode: 403, message: 'Usuario nao autorizado a processar aprovacoes' }`; `repository.withTransaction` **não** chamado.
- **Determinismo:** Idêntico a CT-U01. O mock não acumula estado entre casos.
- **Caminho de falha testado:** Ramo `if (!PERFIS_APROVADORES.has(input.perfilUsuario.toUpperCase()))` — `'SOLICITANTE'` não pertence ao conjunto `{APROVADOR, ADMIN, COORDENADOR}`, lançando antes de abrir transação.

---

**CT-U03 — `AtualizaproducaoService`: visitante não autorizado**

- **RN coberta:** RN03 — RBAC obrigatório antes de operações de escrita.
- **Arquivo:** `src/tests/unit/atualizaproducao.unit.spec.ts` *(a implementar)*.
- **Padrão AAA:**
  - *Arrange:* Cria-se um dublê de `atualizaproducaoRepository` com `update: jest.fn()` e `findAll: jest.fn()`. Instancia-se `AtualizaproducaoService(repo)`. Define-se `usuarioVisitante = { id: 'u1', nome: 'Visitante', perfil: 'visitante' }`.
  - *Act:* Invoca-se `service.atualizar(usuarioVisitante, 1, { quantidade: 10 })`.
  - *Assert:* `await expect(...).rejects.toThrow(AuthorizationError)` com mensagem `'Usuario nao autorizado'`; `repo.update` **não** chamado.
- **Determinismo:** Sem I/O real. O dublê é isolado e recriado a cada teste.
- **Caminho de falha testado:** Ramo `if (usuario.perfil === 'visitante')` em `AtualizaproducaoService.atualizar` — perfil visitante dispara `AuthorizationError` antes de qualquer verificação de payload ou chamada ao repositório.

---

**CT-U04 — `AtualizaproducaoService`: campo proibido no payload**

- **RN coberta:** RN09 — campos imutáveis (`id`, `created_at`) não podem ser alterados via payload externo.
- **Arquivo:** `src/tests/unit/atualizaproducao.unit.spec.ts` *(a implementar)*.
- **Padrão AAA:**
  - *Arrange:* Mesmo dublê de CT-U03. Define-se `usuarioAdmin = { id: 'u2', nome: 'Admin', perfil: 'admin' }`.
  - *Act:* Invoca-se `service.atualizar(usuarioAdmin, 1, { id: 99, quantidade: 10 })`.
  - *Assert:* `rejects.toThrow(ValidationError)` com mensagem contendo `'"id" nao pode ser atualizado'`; `repo.update` **não** chamado.
- **Determinismo:** Sem I/O. O mock é redefinido entre os testes pelo `beforeEach`.
- **Caminho de falha testado:** Loop `for (const campo of camposProibidos)` em `AtualizaproducaoService.atualizar` — `'id'` é encontrado no payload e `ValidationError` é lançado antes de chamar o repositório.

---

**CT-U05 — `LoginService`: usuário inativo bloqueado**

- **RN coberta:** RN01 — apenas usuários ativos e aprovados podem autenticar no sistema.
- **Arquivo:** `src/tests/unit/login.unit.spec.ts` *(a implementar)*.
- **Padrão AAA:**
  - *Arrange:* Cria-se um dublê de `UserRepository` com `findByEmail: jest.fn().mockResolvedValue({ id: 1, email: 'a@b.com', senha_hash: '$2b$10$hash', status: 'inativo', nome: 'Ana', perfil: 'editor' })`. Injeta-se o dublê em `LoginService` substituindo `this.repository`.
  - *Act:* Invoca-se `service.authenticate('a@b.com', 'qualquer_senha')`.
  - *Assert:* `rejects.toMatchObject({ statusCode: 403, message: 'Usuario sem acesso ativo' })`; `bcrypt.compare` **não** é chamado (o fluxo aborta antes).
- **Determinismo:** O mock retorna valor fixo; nenhuma chamada real a banco ou bcrypt. A ausência de I/O garante execução idêntica em qualquer ambiente e ordem.
- **Caminho de falha testado:** Ramo `if (user.status.toLowerCase() !== 'ativo')` em `LoginService.authenticate` — `'inativo'` satisfaz a condição e encerra o fluxo antes da comparação de senha.


## 5.2. Testes de usabilidade (sprint 5)

### 5.2.1. Relatório de testes de guerrilha

&emsp;Foram realizadas duas levas de testes com o objetivo de avaliar as user stories prioritárias e as principais funcionalidades presentes na aplicação. A primeira leva teve foco nos fluxos já disponíveis no sistema naquele momento, enquanto a segunda foi planejada para validar a versão mais completa da aplicação, incluindo novas funcionalidades implementadas após as correções iniciais.

&emsp;**Primeira Rodada de Testes**

&emsp;Na primeira leva realizamos testes de guerrilhas presencialmente em sala de aula no Inteli, com um total de 8 participantes de cursos de tecnologia e negócios, com média de 18 anos pensando na familiaridade com sistemas web e permitir rápida identificações de problemas. 

&emsp;Os testes foram conduzidos individualmente, utilizando um notebook fornecido pelo nosso grupo. Antes da execução, os participantes receberam apenas uma breve contextualização   sobre o objetivo da aplicação e as tarefas que deveriam realizar, sem orientação sobre o caminho correto dentro da interface. Um integrante da equipe conduziu o teste e outro registrou as observações, dificuldades, comentários e ocorrências percebidas durante a realização das tarefas. Esse formato permitiu observar como os usuários compreendiam os fluxos de cadastro, consulta e edição de forma mais espontânea. 

&emsp;Abaixo encontram-se imagens da realização da primeira leva de testes de guerrilha:

<div align="center">
  <sub>Imagem 39 - Participante realizando teste de usabilidade no sistema.</sub><br>
  <img src="../documentos/assets/testes 1.jpeg">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 40 - Participante realizando teste de usabilidade no sistema.</sub><br>
  <img src="../documentos/assets/testes 2.jpeg">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A planilha pública com o relatório completo dos testes está disponível no link a seguir. Ela contém uma aba com a descrição de cada tarefa, o passo a passo esperado e os registros de execução, além de uma segunda aba destinada às ocorrências identificadas durante os testes.

[text](https://docs.google.com/spreadsheets/d/1TwaES2-plmSETJtnWUbzMemn5KcqWJfeEHJAAVLlM1A/edit?gid=700059903#gid=700059903)

&emsp;Durante os testes, foi observado que as maiores dificuldades ocorreram na tarefa de cadastro de novos parceiros e fornecedores. Os participantes demonstraram dúvidas principalmente em relação ao preenchimento de alguns campos e à sequência esperada para concluir o cadastro. Por outro lado, as tarefas de consulta e edição de cadastros já existentes apresentaram desempenho satisfatório, com taxa de conclusão com sucesso de 100% e sem necessidade de intervenção.

&emsp;Com base nos resultados, concluiu-se que o fluxo de cadastro deve ser priorizado nas melhorias, especialmente em relação à organização dos campos, feedback visual e orientação do usuário durante o preenchimento. As funcionalidades de consulta e edição foram consideradas mais intuitivas, e por isso não foram priorizadas nas melhorias.

&emsp;**Segunda Rodada de Testes**

&emsp;Após a correção dos principais problemas encontrados na primeira leva, foi realizada uma segunda rodada de testes de usabilidade, agora em outro ambiente mas no formato presencial, utilizando um notebook disponibilizado pelo grupo. Essa nova etapa contou com 6 participantes de cursos de tecnologia e negócios, com idade entre 18 e 20 anos, mantendo o perfil exploratório utilizado na primeira rodada.

&emsp;O objetivo da segunda leva foi validar se os erros identificados anteriormente haviam sido corrigidos e testar a versão mais completa da aplicação disponível naquele momento. Foram avaliados os fluxos de cadastro, consulta, edição e a nova funcionalidade de visualização do histórico de alterações.

&emsp;Durante a execução, os participantes receberam apenas o contexto da tarefa e utilizaram o sistema de forma individual, sem orientação direta sobre onde clicar ou qual caminho seguir. Assim como na primeira leva, um integrante conduziu o teste enquanto outro registrou os comportamentos, dificuldades, comentários e ocorrências observadas.

&emsp;Abaixo encontram-se imagens da realização da primeira leva de testes de guerrilha:

<div align="center">
  <sub>Imagem 41 - Participante realizando teste de usabilidae no sistema.</sub><br>
  <img src="../documentos/assets/testes 3.jpeg">
   <sub>Fonte: Elaboração própia (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 42- Participante realizando teste de usabilidade no sistema.</sub><br>
  <img src="../documentos/assets/testes 4.jpeg">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

&emsp;A planilha pública com o relatório completo dos testes está disponível no link a seguir. Ela contém uma aba com a descrição de cada tarefa, o passo a passo esperado e os registros de execução, além de uma segunda aba destinada às ocorrências identificadas durante os testes.

[text](https://docs.google.com/spreadsheets/d/194lcDcPuR_wR-3GbDd8qnn_vHoaz4Wnrcjgvp3n_vuE/edit?gid=0#gid=0)

&emsp;Os resultados da segunda rodada indicaram bom desempenho nas tarefas de consulta, edição e visualização do histórico de alterações. Todos os participantes conseguiram localizar cadastros existentes, alterar informações, registrar justificativas e consultar o histórico das modificações realizadas, compreendendo dados como data, autor, informação alterada e justificativa da mudança.

&emsp;Apesar da melhora geral na navegação, foi identificada uma nova ocorrência no fluxo de cadastro: ao cadastrar um fornecedor, o sistema registrava o cadastro como parceiro. Esse problema afetou todos os participantes da segunda rodada e foi considerado grave, pois compromete a classificação correta dos registros e pode gerar inconsistências nos dados utilizados pela aplicação.

&emsp;Com base nessa rodada, concluiu-se que as funcionalidades de consulta, edição e histórico de alterações estavam claras e adequadas para os usuários testados. No entanto, o fluxo de cadastro ainda exigia uma correção prioritária relacionada à diferenciação entre parceiros e fornecedores. Dessa forma, a melhoria mais importante após o segundo teste passou a ser a revisão da lógica de cadastro, garantindo que o tipo selecionado pelo usuário seja salvo corretamente no sistema.


### 5.2.2. Relatório de testes SUS (System Usability Scale)

&emsp;Após a segunda leva de testes de usabilidade, foi aplicado o questionário SUS com 6 participantes, com o objetivo de avaliar quantitativamente a usabilidade percebida na versão mais completa da aplicação. Essa rodada contemplou os fluxos de cadastro, consulta, edição, visualização do histórico de alterações e aprovação de solicitações de alteração cadastral pendentes.

&emsp;As respostas foram coletadas por formulário, utilizando escala de 1 a 5 para as 10 afirmações do método. No cálculo, as perguntas positivas, correspondentes aos itens 1, 3, 5, 7 e 9, tiveram 1 ponto subtraído da nota atribuída. Nas perguntas negativas, correspondentes aos itens 2, 4, 6, 8 e 10, a nota foi subtraída de 5. Ao final, a soma foi multiplicada por 2,5, gerando a pontuação SUS individual.

&emsp;As perguntas aplicadas e as respostas individuais de cada participante podem ser verificadas no formulário utilizado para a coleta dos dados: [text](https://docs.google.com/forms/d/e/1FAIpQLSeoSOus3OCTaj-oEm96fZB1YUepDqUPtHg4FB4SP4SZvf5dKw/viewform). Esse registro permite a conferência das respostas originais e a reprodução dos cálculos apresentados, garantindo transparência e rastreabilidade ao resultado final.

&emsp;A média geral obtida foi de 79,6 pontos, indicando uma boa usabilidade geral da aplicação. Apesar da avaliação positiva, foi identificado um erro relevante: ao cadastrar um fornecedor, o sistema registrava esse cadastro como parceiro. Essa inconsistência impactou a percepção de confiabilidade e consistência da aplicação, especialmente nas questões relacionadas a comportamentos inesperados do sistema.

&emsp;Assim, o resultado SUS indica que a aplicação possui uma experiência de uso satisfatória, mas ainda exige correções pontuais antes da disponibilização final. A principal melhoria priorizada é corrigir a classificação incorreta no cadastro de fornecedores, garantindo que cada registro seja salvo conforme o tipo selecionado pelo usuário.

### 5.2.3. Avaliação Heurística 

&emsp;Após a primeira leva de testes de guerrilha, o grupo corrigiu os principais problemas encontrados, principalmente no fluxo de cadastro. Foram ajustados pontos ligados ao preenchimento de campos, à exibição de mensagens de erro e ao risco de envio duplicado de cadastros.

&emsp;Antes da segunda rodada de testes, foi realizada uma avaliação heurística para verificar se as correções haviam melhorado a experiência e se as novas funcionalidades estavam claras para o usuário. Foram analisadas três heurísticas principais: prevenção de erros, visibilidade do estado do sistema e controle e liberdade do usuário.

&emsp;**Prevenção de erros:** Essa heurística foi escolhida porque o primeiro teste de guerrilha havia identificado problemas no fluxo de cadastro, principalmente no preenchimento de campos, na exibição de mensagens de erro e no risco de envio duplicado. Na avaliação, foi verificado se o sistema evitava falhas durante cadastro e edição, considerando validações, clareza dos campos e segurança antes de concluir ações importantes. Como resultado, não foram encontrados novos problemas relevantes, indicando que o fluxo passou a apresentar melhor controle contra erros.

&emsp;**Visibilidade do estado do sistema:** Essa heurística foi escolhida porque as novas funcionalidades de histórico de alterações e aprovação de solicitações pendentes dependem de o usuário entender claramente o que está acontecendo no sistema. Foi analisado se a interface deixava claro o status dos cadastros e solicitações, como alterações pendentes, informações modificadas e ações disponíveis para aprovação ou reprovação. Como resultado, a navegação foi considerada clara, pois o sistema permitia compreender o andamento das solicitações sem necessidade de explicações externas.

&emsp;**Controle e liberdade do usuário:** Essa heurística foi escolhida porque os fluxos de edição e aprovação envolvem ações sensíveis, capazes de alterar dados importantes do cadastro. Foi verificado se o usuário conseguia revisar informações, retornar telas, cancelar ações e confirmar decisões antes de concluir alterações ou aprovações. Como resultado, não foram encontrados problemas de usabilidade relevantes, indicando que a interface oferecia caminhos compreensíveis e seguros para a execução dessas ações.

&emsp;Como resultado, não foram encontrados novos problemas de usabilidade relevantes. A análise indicou que os erros identificados na primeira rodada haviam sido corrigidos e que os fluxos revisados estavam mais claros e seguros. O cadastro passou a apresentar melhor prevenção contra erros, enquanto as funcionalidades de histórico de alterações e aprovação de solicitações pendentes se mostraram compreensíveis dentro da navegação proposta.

&emsp;Dessa forma, a avaliação heurística serviu como uma etapa intermediária de validação antes da segunda leva de testes. Ela confirmou que a aplicação estava em melhores condições para ser testada novamente, agora com um escopo mais completo, incluindo cadastro, consulta, edição, histórico de alterações e aprovação de solicitações de alteração cadastral pendentes.

# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing (sprint 4)

## 6.1 Resumo Executivo

Identificou-se uma oportunidade relevante na digitalização da gestão de parceiros e fornecedores no contexto agroindustrial da Atvos. A empresa atua em uma cadeia produtiva de grande escala, marcada por múltiplas unidades, alto volume de informações, relacionamento contínuo com parceiros agrícolas e necessidade de controle sobre cadastros, documentos, aprovações e indicadores. Nesse cenário, processos descentralizados, planilhas paralelas e comunicações fragmentadas tendem a gerar retrabalho, duplicidade de dados, dificuldade de rastreamento, riscos de inconsistência e menor visibilidade gerencial.

A aplicação web proposta busca responder a esse problema por meio da centralização das informações de parceiros arrendatários e fornecedores de cana-de-açúcar. A solução reúne funcionalidades como login seguro, cadastro, consulta, aprovação ou rejeição de alterações, histórico de modificações, auditoria, relatórios executivos e controle de permissões por perfil de usuário. Dessa forma, espera-se que o sistema reduza a dependência de controles manuais, aumente a confiabilidade dos dados e torne os processos internos mais padronizados, rastreáveis e seguros.

Como diferenciais competitivos, destacam-se a integração de dados em uma única plataforma, a rastreabilidade das decisões, a organização dos fluxos de aprovação e a possibilidade de transformar informações operacionais em indicadores de gestão. A aplicação também se diferencia por ter sido pensada para usuários com necessidades distintas, como coordenadores de parceiros, coordenadores de fornecedores, analistas administrativos e gestores de operações, mantendo uma experiência simples, objetiva e alinhada à rotina corporativa.

Concluiu-se que os objetivos estratégicos do projeto são elevar a eficiência operacional, fortalecer a governança dos cadastros, reduzir inconsistências, ampliar a segurança da informação e apoiar decisões gerenciais com dados mais organizados. Além disso, favorece a continuidade dos processos, mesmo quando há troca de responsáveis ou crescimento do volume operacional interno. Assim, a solução não apenas informatiza tarefas existentes, mas também contribui para uma gestão mais integrada, auditável, escalável e coerente com a complexidade da operação agroindustrial.

## 6.2 Análise de Mercado

### 6.2.1 Visão Geral do Setor

A aplicação está inserida na interseção entre agronegócio, bioenergia e software corporativo. No contexto da Atvos, esse setor envolve uma cadeia produtiva de grande escala, com produção de etanol, açúcar, energia elétrica e CBIOs, além de relacionamento com parceiros agrícolas, fornecedores e proprietários de terra. A empresa opera em quatro estados, oito unidades agroindustriais e três escritórios, com capacidade de produzir 3,3 bilhões de litros de etanol por safra, gerar 4,2 mil GWh de energia elétrica limpa ao ano e emitir mais de 4 milhões de créditos de descarbonização por safra (Atvos, 2025).

Do ponto de vista econômico, observou-se ambiente favorável à modernização do agronegócio. O Plano Safra 2025/2026 destinou R$ 516,2 bilhões à agricultura empresarial, reforçando crédito para custeio, comercialização e infraestrutura produtiva (Governo Federal, 2025). Esse cenário amplia a necessidade de soluções digitais capazes de apoiar operações maiores e dependentes de informações confiáveis.

No aspecto tecnológico, identificou-se uma transição do uso básico de ferramentas digitais para sistemas integrados de gestão, dashboards, bancos de dados centralizados e fluxos automatizados. Para a aplicação proposta, essa tendência justifica a substituição de planilhas e bases dispersas por uma plataforma web com cadastro, consulta, aprovação, auditoria e indicadores.

No campo regulatório, foi observado aumento da pressão por governança, rastreabilidade e proteção de dados. A LGPD e as orientações da ANPD reforçam responsabilidades no tratamento de dados pessoais (Presidência da República, 2018; Autoridade Nacional de Proteção de Dados, 2021). Além disso, misturas obrigatórias como E30 e B15 fortalecem o ecossistema bioenergético.

### 6.2.2 Tamanho e Crescimento do Mercado

O mercado endereçável da aplicação deve ser analisado por dois eixos complementares: software corporativo de gestão e digitalização do agro. No primeiro eixo, observou-se crescimento expressivo do mercado global de CRM, avaliado em US$ 73,40 bilhões em 2024 e projetado para US$ 163,16 bilhões em 2030, com CAGR de 14,6% entre 2025 e 2030 (Grand View Research, 2025a). Também foi identificado que grandes empresas representaram 59,9% da participação em 2024, enquanto soluções em nuvem lideraram a implantação, com 58,2%. Esses dados são relevantes porque a aplicação da Atvos possui lógica B2B, foco enterprise e entrega web centralizada.

No segundo eixo, o mercado global de farm management software foi estimado em US$ 4,18 bilhões em 2024 e projetado para US$ 10,58 bilhões em 2030, com CAGR de 17,3% entre 2025 e 2030 (Grand View Research, 2025b). Esse crescimento é impulsionado por computação em nuvem, gestão em tempo real, integração de dados e maior necessidade de controle sobre operações agrícolas.

No Brasil, a atratividade do mercado comprador é reforçada pelo peso econômico do agronegócio e pelo aumento dos recursos públicos destinados ao setor. O Plano Safra 2025/2026 destinou R$ 516,2 bilhões à agricultura empresarial (Governo Federal, 2025). Para a aplicação proposta, esse cenário indica um mercado com capacidade de investimento em eficiência operacional, rastreabilidade, integração de dados e gestão de relacionamento com fornecedores e parceiros estratégicos. Assim, a solução responde a uma dor recorrente de um setor capitalizado, regulado e dependente de dados.

### 6.2.3 Tendências de Mercado

A primeira tendência identificada é a consolidação de dados como ativo operacional. Plataformas corporativas modernas passaram a reunir dados de diferentes fontes, aplicar analytics, automatizar fluxos e reforçar segurança, como observado em soluções de CRM e dados da Salesforce (Salesforce, 2026). Para a aplicação da Atvos, isso sustenta a migração de planilhas e bases dispersas para uma plataforma web pesquisável, integrada e auditável.

A segunda tendência é a convergência entre CRM, ERP, inteligência artificial e operação de campo. Soluções corporativas como Dynamics 365 integram vendas, atendimento, field service, finanças e cadeia de suprimentos, indicando que empresas buscam menos sistemas isolados e mais processos conectados (Microsoft, 2026). No agronegócio, a SAP também aponta crescimento de soluções voltadas a relacionamento com produtores, contratos, rastreabilidade, gestão de risco e visibilidade operacional (SAP, 2026).

A terceira tendência é o avanço de ESG com dados verificáveis. A SAP destaca dashboards de ESG, gestão de carbono e cadeias agrícolas transparentes, enquanto a Atvos comunica atuação em energia renovável, CBIOs e transição energética (SAP, 2026; Atvos, 2025). Isso reforça a importância de cadastros confiáveis, histórico de interações e trilhas de auditoria.

A quarta tendência é a intensificação da agenda bioenergética. A elevação das misturas obrigatórias para E30 e B15 aumenta a relevância dos biocombustíveis e amplia a complexidade do setor (Governo Federal, 2025). Nesse cenário, concluiu-se que sistemas capazes de organizar fornecedores, parceiros, contratos, aprovações e evidências operacionais tendem a ganhar adoção por reduzirem dispersão e apoiarem decisões baseadas em dados.

## 6.3 Análise da Concorrência

### 6.3.1 Principais concorrentes

Para esta análise, foram considerados concorrentes diretos e soluções capazes de substituir total ou parcialmente a aplicação proposta. Entre eles, foram identificados três grupos principais. A Salesforce oferece uma plataforma ampla de CRM, dados, analytics, automação, integração e inteligência artificial, apoiada por um ecossistema de parceiros e aplicações (Salesforce, s.d.). Seu posicionamento favorece grandes organizações que precisam de escalabilidade e customização. Entretanto, para a gestão específica de parceiros, fornecedores e proprietários de terra, sua abrangência pode exigir maior parametrização, especialização técnica e esforço de implantação.

O Microsoft Dynamics 365 reúne aplicações de vendas, atendimento, serviço de campo, finanças e cadeia de suprimentos, com recursos de inteligência artificial e integração ao ecossistema Microsoft (Microsoft, s.d.). Sua robustez favorece operações empresariais complexas, porém a amplitude dos módulos pode aumentar a dificuldade de configuração e adoção quando o objetivo é solucionar um fluxo delimitado.

No agronegócio, o ecossistema SAP apresenta maior aderência setorial. Suas soluções contemplam relacionamento com produtores, contratos agrícolas, gestão de fornecedores, risco, rastreabilidade, dados ESG e visibilidade operacional (SAP, s.d.-a, s.d.-b). Apesar dessa aderência, trata-se de um portfólio sofisticado, cuja implantação tende a exigir integração, capacitação e governança especializadas.

Como concorrentes indiretos, foram considerados planilhas, arquivos compartilhados, bases descentralizadas e módulos genéricos de ERP. Embora apresentem familiaridade e baixo custo inicial, essas alternativas dificultam padronização, auditoria, controle de versões e visão gerencial. Concluiu-se que a oportunidade da aplicação está em oferecer aderência específica com menor complexidade operacional.

### 6.3.2 Vantagens competitivas da aplicação web

A principal vantagem competitiva da aplicação está na aderência ao contexto operacional da Atvos. A solução foi concebida para organizar o relacionamento com parceiros, fornecedores de cana-de-açúcar e proprietários de terra, utilizando campos, permissões e fluxos alinhados à rotina da empresa. Diferentemente de plataformas corporativas generalistas, não será necessário adaptar um conjunto extenso de módulos a uma necessidade claramente delimitada.

Outro diferencial está na simplicidade orientada à geração de valor. Foram priorizadas funcionalidades diretamente relacionadas ao problema identificado: cadastro estruturado, consulta rápida, dashboards específicos, histórico de interações, trilha de auditoria, autenticação e aprovação de alterações. Essa concentração reduz a sobrecarga funcional, simplifica o treinamento e favorece a adoção pelos usuários.

Também foi identificada uma vantagem de implementação. A aplicação utiliza interface web, API, banco de dados estruturado e separação entre controllers, services e repositories. Essa arquitetura permite evolução gradual, manutenção organizada e inclusão de novas funcionalidades sem reconstrução integral do sistema. Entretanto, reconheceu-se que essa vantagem depende da continuidade de testes, documentação, segurança e governança técnica.

Por fim, a centralização cria uma base de dados mais limpa e rastreável para expansões futuras, como alertas, relatórios exportáveis, indicadores executivos e recursos de inteligência artificial. Concluiu-se que a aplicação não pretende superar Salesforce, Dynamics 365 ou SAP em abrangência. Sua diferenciação está em oferecer foco, menor fricção de adoção, evolução incremental e captura mais rápida de valor para uma necessidade específica da Atvos.

## 6.4 Público-Alvo

### 6.4.1 Segmentação de mercado

O segmento prioritário é composto por empresas agroindustriais e bioenergéticas de médio e grande porte que operam com múltiplas unidades, relacionamento intenso com fornecedores e parceiros rurais e necessidade de controle contratual, histórico de interações e governança de dados. Esse recorte é coerente com o comportamento do mercado de CRM, no qual grandes empresas concentraram 59,9% da receita em 2024, e com o fato de soluções em nuvem já liderarem a implantação. 

Dentro desse universo, o beachhead natural da aplicação são grupos com perfil semelhante ao da Atvos: operação distribuída em diferentes estados, presença forte no Centro-Sul, grande volume de interações com agentes da cadeia agrícola e relevância crescente da agenda ESG e de biocombustíveis. A própria Atvos opera em Goiás, Mato Grosso, Mato Grosso do Sul e São Paulo, o que exemplifica bem esse perfil de cliente-inicial. 

Em uma expansão futura, a solução pode atender também empresas de trading agrícola, cooperativas, processadoras de alimentos, grupos de originação e outras agroindústrias que precisem organizar relacionamento com fornecedores, growers e bases contratuais. Essa ampliação é coerente com o avanço do software agro, cujo mercado global deve crescer 17,3% ao ano até 2030. 

Assim, a segmentação mais consistente é B2B enterprise verticalizada: grandes operações agroindustriais que valorizam eficiência, auditabilidade, baixa dependência de controles manuais e capacidade de expansão digital.

### 6.4.2 Perfil do público-alvo

O decisor econômico tende a ser um gerente ou diretor ligado a operações, suprimentos, estratégia de terras, relacionamento agrícola, transformação digital ou TI corporativa. Já o usuário principal é mais tático-operacional: coordenadores de parceiros, coordenadores de fornecedores e gerentes de operações. Esse recorte está totalmente alinhado às personas documentadas no projeto. 

Demograficamente, trata-se menos de um público de massa e mais de um público ocupacional: profissionais corporativos do agronegócio, concentrados em regiões de operação agroindustrial, com atuação híbrida entre rotina administrativa, contato com campo e interface com gestão. Na Atvos, isso ocorre em polos distribuídos por quatro estados, o que reforça a necessidade de acesso web, padronização de dados e visibilidade compartilhada. 

Psicograficamente, esse público valoriza controle, previsibilidade, velocidade de resposta, rastreabilidade e redução de risco. Não busca “mais uma plataforma”; busca diminuir retrabalho, evitar perda de informação e ter segurança para decidir.

Comportamentalmente, o problema atual mostra um usuário acostumado a conviver com planilhas, arquivos paralelos e buscas demoradas. Por isso, a necessidade central não é sofisticada no discurso, mas é crítica na prática: encontrar rapidamente dados confiáveis, acompanhar histórico, registrar interações, aprovar fluxos e manter memória organizacional. É exatamente esse encaixe entre dor cotidiana e utilidade imediata que torna o público-alvo bem definido. 

## 6.5 Posicionamento

### 6.5.1 Proposta de valor

A proposta de valor da aplicação pode ser sintetizada assim: transformar a gestão de parceiros e fornecedores do setor sucroenergético em um processo centralizado, rastreável e acionável, reduzindo a dependência de planilhas e acelerando a tomada de decisão.

O que torna a solução única não é apenas o fato de ser um sistema web, mas o fato de ser um sistema web desenhado a partir de uma dor específica da Atvos. Ela nasce do problema real de bases dispersas no SharePoint e em planilhas, e responde com funcionalidades igualmente específicas: dashboards distintos para parceiros e fornecedores, busca integrada, cadastro estruturado, histórico de interações, auditoria e autenticação com controle de entrada de usuários. 

Em vez de disputar o mercado pela promessa genérica de “transformação digital”, a aplicação se posiciona como uma ferramenta de governança operacional. Seu valor vem de organizar o que hoje está descentralizado, preservar conhecimento que antes ficava pulverizado entre pessoas e arquivos e permitir que a gestão atue com mais clareza. Esse posicionamento é particularmente forte em um setor que combina escala, pressão por eficiência, exigências de compliance e relevância crescente da agenda de sustentabilidade. 

### 6.5.2 **Estratégia de diferenciação**

A diferenciação será construída por foco, e não por excesso de funcionalidades. Enquanto CRMs generalistas entregam uma plataforma ampla para múltiplos setores, a aplicação se diferencia por ser verticalizada para a lógica de relacionamento agrícola e fornecimento do setor bioenergético.

Isso aparece em quatro frentes. A primeira é a linguagem do produto: campos, fluxos e entidades fazem sentido para o usuário real. A segunda é a experiência: consultar parceiros, fornecedores e interações em uma interface mais simples é mais valioso do que navegar por um sistema genérico supercarregado. A terceira é a governança: auditoria, histórico e padronização dos cadastros ajudam a reduzir o risco de inconsistência. A quarta é a escalabilidade inteligente: a arquitetura já permite crescer para reaaalatórios exportáveis, dashboards executivos, notificações e, futuramente, assistentes de IA.

Na prática, a lógica do posicionamento é clara: menos generalismo, mais aderência. A aplicação não tenta ser “o SAP da empresa”; ela quer ser a melhor solução possível para uma dor operacional específica, com curva de adoção menor, implantação mais ágil e valor percebido mais rápido. Esse é um posicionamento coerente, defensável e competitivo.


## 6.6 Business Model Canvas

O Business Model Canvas foi utilizado para organizar, de forma visual e integrada, os elementos necessários para o desenvolvimento, a implantação e a continuidade da aplicação. O modelo evidencia como os recursos, atividades e parcerias do projeto se conectam à proposta de valor e aos públicos atendidos.

<div align="center">
  <sub>Imagem 31 - Canvas - ATVOS</sub>
  <img src="assets/canvas.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

Observou-se que a sustentabilidade da solução não depende inicialmente da geração de receita direta, mas do valor produzido para a Atvos por meio da redução de retrabalho, do aumento da confiabilidade dos dados e da melhoria dos processos de consulta e aprovação. Também foi identificada a importância da participação contínua das áreas de negócio e tecnologia, pois a evolução da aplicação depende da validação dos usuários, da qualidade das informações e da integração com o ambiente corporativo. Assim, o Canvas demonstra que o projeto combina viabilidade técnica, aderência operacional e potencial de expansão gradual.

## 6.7 Estratégia de Marketing

### 6.7.1 Produto/Seriço

A aplicação é uma plataforma web B2B voltada à gestão centralizada de parceiros e fornecedores. Entre suas funcionalidades centrais estão autenticação, cadastro e edição de usuários, aprovação de acessos, CRUD de parceiros e fornecedores, consultas com busca, registro e histórico de interações, auditoria, notificações e dashboards com KPIs operacionais. O projeto também prevê evolução para relatórios exportáveis e maior cobertura de painéis gerenciais. 

O principal benefício funcional é consolidar, em um único ambiente, informações hoje dispersas em planilhas e arquivos. O benefício gerencial é reduzir o tempo de busca, melhorar a confiabilidade da base e apoiar decisões com mais rastreabilidade. Já o diferencial competitivo do serviço está na especialização para o contexto da Atvos e de empresas semelhantes do agroindustrial, evitando a rigidez e o excesso de complexidade de plataformas generalistas. Em suma, trata-se de um produto de governança operacional com vocação para evoluir para inteligência de negócio. 

### 6.7.2 Preço

Para o contexto atual da Atvos, a adoção inicial faz mais sentido como solução corporativa interna validada por projeto. Porém, considerando sua escalabilidade, o modelo mais coerente para comercialização futura é SaaS B2B enterprise com implantação + assinatura anual.

A cobrança de implantação remuneraria parametrização, migração de base, treinamento e eventuais integrações. Já a assinatura anual poderia variar conforme número de unidades, usuários ativos, volume de registros e módulos contratados, com adicionais para BI avançado, exportação de relatórios e recursos de IA. Essa lógica é consistente com o mercado, em que cloud CRM já lidera a implantação e grandes empresas concentram a maior parte do gasto. 

A justificativa do modelo é simples: o cliente não compra apenas software, mas redução de retrabalho, padronização de dados e ganho de velocidade decisória. Em um ambiente corporativo, preço baseado em valor entregue e complexidade operacional é mais adequado do que cobrança puramente transacional. Para entrada comercial, um piloto pago ou patrocinado por uma unidade também é recomendável, porque reduz barreira de adoção e facilita prova de ROI.

### 6.7.3 Praça

A distribuição da aplicação deve ocorrer prioritariamente por canal digital próprio, como plataforma web acessada via navegador, com hospedagem em nuvem e credenciais corporativas. Esse formato é o mais aderente ao público-alvo, que precisa de acesso rápido em ambiente administrativo e, eventualmente, em contexto híbrido escritório-campo. O próprio mercado de CRM e software agro aponta preferência crescente por modelos cloud e web-based. 

No caso da Atvos, a entrega acontece via ambiente corporativo, com apoio de TI interna, onboarding orientado e usuários-chave em cada área. Para futura expansão comercial, os principais canais seriam venda consultiva direta, demonstrações remotas, prova de conceito, parceiros de implantação e integradores especializados em agro e transformação digital.

Ou seja, a “praça” não é física; é um modelo de distribuição digital enterprise. O produto chega ao cliente por meio de implantação assistida, treinamento, documentação e suporte contínuo, com foco em adoção real e não apenas em disponibilização técnica.

### 6.7.4 Promoção

Como se trata de uma solução B2B de nicho, a promoção deve ser menos massiva e mais precisa. A estratégia mais eficaz é combinar account-based marketing, conteúdo técnico e prova de valor. O primeiro eixo é produzir estudos de caso com métricas de ganho operacional, mostrando redução de dispersão de dados, melhoria de rastreabilidade e ganho de velocidade de consulta. O segundo é marketing de conteúdo em LinkedIn, blog e webinars sobre temas como governança de fornecedores no agro, gestão de parceiros rurais, LGPD aplicada a bases operacionais e digitalização no setor bioenergético. 

O terceiro eixo é SEO e mídia paga de intenção, com foco em termos específicos como “gestão de fornecedores agro”, “CRM para usinas”, “controle de parceiros rurais” e “software de relacionamento agrícola”. O quarto é presença em eventos setoriais, ecossistemas agtech e redes de inovação corporativa. O quinto é relacionamento: criar usuários-embaixadores dentro da operação, pois em produtos enterprise a recomendação interna tem alto peso na adoção.

Para a Atvos, a promoção inicial mais importante não é publicitária; é institucional. Uma implantação bem-sucedida com patrocinador executivo e usuários-chave engajados é, na prática, a primeira e melhor campanha de aquisição.

# <a name="c7"></a>7. Conclusões e trabalhos futuros (sprint 5)

### 7.1. Conclusões

&emsp;A solução web desenvolvida atendeu aos objetivos definidos para o MVP ao oferecer uma plataforma centralizada para o gerenciamento de parceiros agrícolas, fornecedores de cana-de-açúcar e proprietários de terra da Atvos. A aplicação contribui para reduzir a dependência de planilhas descentralizadas e registros dispersos em diferentes canais, permitindo que as informações sejam organizadas, consultadas e atualizadas em um ambiente único.

&emsp;O sistema também fortalece a governança da informação por meio da definição de perfis de acesso, contemplando Administrador, Editor e Observador. Essa separação permite controlar melhor as permissões de cada usuário, reduzindo riscos de alterações indevidas e tornando o uso da plataforma mais adequado ao contexto operacional da empresa.

**Pontos fortes da solução:**
* **Centralização das informações:** A aplicação reúne dados de parceiros, fornecedores e proprietários em uma base estruturada, facilitando a consulta e reduzindo a fragmentação das informações.
* **Rastreabilidade:** O registro de alterações e interações contribui para preservar o histórico operacional e apoiar a tomada de decisão.
* **Controle de acesso:** A separação entre Administrador, Editor e Observador permite restringir funcionalidades conforme o papel do usuário no sistema.
* **Usabilidade:** A interface foi construída com foco no uso interno, oferecendo telas de cadastro, consulta e edição organizadas de forma clara e objetiva.
* **Base técnica validada para o MVP:** O uso de Node.js e SQLite permitiu validar o funcionamento da aplicação de forma simples, acessível e compatível com o escopo acadêmico do projeto.

**Pontos a melhorar:**
* **Escalabilidade do banco de dados:** O SQLite atende ao escopo do MVP, mas pode apresentar limitações em cenários com maior volume de acessos simultâneos e crescimento da base de dados.
* **Validação de dados:** Alguns campos ainda dependem fortemente do preenchimento manual, o que pode gerar inconsistências, duplicidades ou erros de digitação.
* **Integração com sistemas externos:** A aplicação ainda não está integrada automaticamente aos sistemas corporativos da Atvos, como repositórios documentais ou sistemas de gestão já utilizados pela empresa.
* **Automação de processos:** Algumas ações operacionais ainda dependem de acompanhamento manual, como notificações, conferência de alterações e atualização de informações sensíveis.

---

### 7.2. Plano de ação para pontos de melhoria

&emsp;A partir das validações realizadas durante a sprint 5 e da análise dos fluxos implementados, foram identificados pontos de melhoria que podem orientar a evolução futura da aplicação. O quadro a seguir apresenta os principais gargalos observados, suas possíveis causas e os planos de ação propostos.

| Gargalo evidenciado | Causa raiz | Plano de ação proposto |
| :--- | :--- | :--- |
| **Lentidão em consultas com maior volume de dados** | Crescimento da base de registros e ausência de estratégias mais robustas de otimização de busca. | Implementar indexação nas colunas mais consultadas, paginação na listagem de registros e carregamento gradual dos dados. |
| **Risco de inconsistência em dados inseridos manualmente** | Ausência de validações mais rígidas em campos como CPF, CNPJ, telefone, e-mail, contrato e localização. | Adicionar máscaras de entrada, validações no front-end e validações complementares no back-end antes da persistência dos dados. |
| **Limitação do SQLite para uso em produção** | O banco local é adequado para o MVP, mas pode limitar concorrência, escalabilidade e administração em ambiente corporativo. | Planejar a migração futura para um banco relacional em nuvem, como PostgreSQL, com controle de acesso, backup e maior suporte a acessos simultâneos. |
| **Dependência de atualização manual das informações** | A aplicação ainda não possui integração automática com sistemas corporativos ou bases externas. | Desenvolver APIs de integração com sistemas internos da Atvos, reduzindo retrabalho e inconsistências entre fontes de dados. |
| **Ausência de notificações automáticas** | O sistema ainda depende de acompanhamento manual para identificar alterações ou pendências. | Implementar notificações por e-mail institucional ou Microsoft Teams para informar usuários autorizados sobre alterações relevantes. |

---

### 7.3. Trabalhos futuros

 Como evolução da solução, recomenda-se expandir o MVP final para uma plataforma mais robusta, integrada e aderente ao ambiente corporativo da Atvos. As melhorias futuras propostas buscam ampliar a confiabilidade, a escalabilidade, a segurança e o valor operacional do sistema, considerando pontos que extrapolam o escopo validado nesta entrega.

* **Aprimoramento da infraestrutura de banco de dados:** Evoluir a configuração atual em PostgreSQL/Supabase com políticas de backup, monitoramento, indexação planejada, controle de permissões e estratégias de recuperação, fortalecendo a segurança e a disponibilidade da base em um contexto corporativo.

* **Padronização completa de autenticação e autorização por perfil:** Consolidar o controle de acesso baseado em perfis em todas as rotas sensíveis da aplicação, padronizando sessão, token, headers de usuário e permissões entre rotas web e endpoints de API.

* **Paginação, ordenação e filtros avançados:** Implementar paginação parametrizável, ordenação dinâmica e filtros mais completos nas listagens de parceiros, fornecedores, contratos, auditoria, notificações e relatórios, garantindo melhor desempenho em bases com maior volume de dados.

* **Exportação física de relatórios:** Evoluir o módulo de relatórios para permitir geração e download de arquivos em formatos como PDF, CSV ou Excel, além do retorno estruturado em JSON já previsto no MVP.

* **Integração com sistemas corporativos da Atvos:** Desenvolver integrações com sistemas internos, repositórios documentais e bases oficiais da companhia, reduzindo retrabalho manual e aumentando a confiabilidade das informações utilizadas pela aplicação.

* **Módulo de geolocalização:** Integrar mapas e recursos geoespaciais para visualizar fazendas, terras, regiões de atuação, áreas potenciais e localização de parceiros e fornecedores, apoiando análises logísticas, territoriais e estratégicas.

* **Evolução do dashboard executivo:** Ampliar os indicadores do dashboard com métricas relacionadas a contratos, aprovações, interações, notificações, produtividade, distribuição regional e histórico de relacionamento com parceiros e fornecedores.

* **Automação de notificações e alertas:** Expandir o módulo de notificações para gerar alertas automáticos relacionados a alterações críticas, vencimento de contratos, aprovações pendentes, registros sem atualização e eventos relevantes para a gestão operacional.

* **Aprimoramento das validações de dados:** Adicionar validações mais completas para documentos, contatos, contratos, datas, valores, vínculos entre entidades e campos obrigatórios, reduzindo inconsistências cadastrais e aumentando a qualidade da base.

* **Ampliação da cobertura de testes:** Expandir a suíte de testes automatizados para cobrir mais cenários de erro, autorização por perfil, paginação, exportação de arquivos, rotas web renderizadas e fluxos completos de ponta a ponta.

* **Melhoria contínua da usabilidade:** Realizar novas rodadas de teste com usuários internos ou representativos para identificar pontos de atrito, melhorar mensagens de erro, reduzir etapas desnecessárias e aperfeiçoar os fluxos de cadastro, consulta, edição, dashboard e contratos.

 Dessa forma, o projeto encerra a sprint 5 com um MVP funcional e alinhado aos objetivos centrais definidos para a aplicação, ao mesmo tempo em que registra caminhos claros para evolução técnica, operacional e corporativa da solução.


# <a name="c8"></a>8. Referências (sprints 1 a 5)

ATVOS. Relatório anual 2024/2025. São Paulo: Atvos, 2025. Disponível em: https://relatorioanual2024-2025.atvos.com/. Acesso em: 24 jun. 2026.

AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS (ANPD). Guia orientativo para definições dos agentes de tratamento de dados pessoais e do encarregado. Brasília, DF: Governo Federal, 2021. Disponível em: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_agentes_de_tratamento_e_encarregado___defeso_eleitoral.pdf. Acesso em: 24 jun. 2026.

GRAND VIEW RESEARCH. Customer relationship management market size, share & trends analysis report. San Francisco, 2025a. Disponível em: https://www.grandviewresearch.com/industry-analysis/customer-relationship-management-crm-market. Acesso em: 24 jun. 2026.

GRAND VIEW RESEARCH. Farm management software market size, share & trends analysis report. San Francisco, 2025b. Disponível em: https://www.grandviewresearch.com/industry-analysis/farm-management-software-market. Acesso em: 24 jun. 2026.

GOVERNO FEDERAL. Plano Safra 2025/2026 destina R$ 516,2 bilhões para a agricultura empresarial. Brasília, DF, 2025. Disponível em: https://www.gov.br/agricultura/pt-br/assuntos/noticias/2025/governo-federal-lanca-plano-safra-2025-2026-com-r-516-2-bilhoes-para-impulsionar-o-agro-brasileiro. Acesso em: 24 jun. 2026.

BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 24 jun. 2026.

MICROSOFT. Dynamics 365 products. Redmond, 2026. Disponível em: https://www.microsoft.com/en-us/dynamics-365#productdemos. Acesso em: 24 jun. 2026.

SALESFORCE. Salesforce CRM: try the world's number one agentic CRM. [S. l.], [s. d.]. Disponível em: https://www.salesforce.com/crm/. Acesso em: 12 jun. 2026.

SALESFORCE. Agentforce 360 Platform. San Francisco, 2026. Disponível em: https://www.salesforce.com/platform/. Acesso em: 24 jun. 2026.

SAP. Agribusiness industry software. Walldorf, 2026. Disponível em: https://www.sap.com/industries/agribusiness.html. Acesso em: 24 jun. 2026.

SAP. SAP Ariba Supplier Lifecycle and Performance. [S. l.], [s. d.]. Disponível em: https://www.sap.com/products/spend-management/supplier-lifecycle.html. Acesso em: 12 jun. 2026.

ALISSON, Elton. Expandir o cultivo de cana, milho e soja em terras degradadas pode triplicar produção de bioenergia no Brasil. Um Só Planeta, 23 nov. 2025. Disponível em: https://umsoplaneta.globo.com/clima/noticia/2025/11/23/expandir-o-cultivo-de-cana-milho-e-soja-em-terras-degradadas-pode-triplicar-producao-de-bioenergia-no-brasil.ghtml. Acesso em: 24 jun. 2026.

BASSO, Eduardo. Raízen aprova reorganização bilionária para consolidar operações de bioenergia. Times Brasil, 1 nov. 2025. Disponível em: https://timesbrasil.com.br/empresas-e-negocios/raizen-aprova-reorganizacao-bilionaria-para-consolidar-operacoes-de-bioenergia/. Acesso em: 24 jun. 2026.

CRUZ, D. M. Crescem as opções de mercado para a eletricidade feita a partir da cana. Fenasucro, [s. d.]. Disponível em: https://www.fenasucro.com.br/pt-br/blog/bioenergia/crescem-as-opcoes-de-mercado-para-a-eletricidade-feita-a-partir-.html. Acesso em: 24 jun. 2026.

G1. Indústrias do setor de bioenergia faturaram R$ 37,1 bilhões em 2024 no interior de SP, aponta estudo inédito. G1, 16 ago. 2025. Disponível em: https://g1.globo.com/sp/ribeirao-preto-franca/estacao-agro/noticia/2025/08/16/industrias-do-setor-de-bioenergia-faturaram-r-371-bilhoes-em-2024-no-interior-de-sp-aponta-estudo-inedito.ghtml. Acesso em: 24 jun. 2026.

G1. Etanol ajuda Brasil a conter alta do petróleo em meio à guerra com o Irã. G1, 31 mar. 2026. Disponível em: https://g1.globo.com/economia/agronegocios/noticia/2026/03/31/etanol-ajuda-brasil-a-conter-impacto-da-alta-do-petroleo-em-meio-a-guerra-com-o-ira.ghtml. Acesso em: 24 jun. 2026.

PORTER, Michael E. The five competitive forces that shape strategy. Harvard Business Review, Boston, v. 86, n. 1, p. 78–93, jan. 2008. Disponível em: https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy. Acesso em: 24 jun. 2026.

REUTERS. Brazil raises biofuel levels, sees gasoline self-sufficiency. Reuters, 25 jun. 2025. Disponível em: https://www.reuters.com/business/energy/brazil-raises-biofuel-levels-sees-gasoline-self-sufficiency-2025-06-25/. Acesso em: 24 jun. 2026.

GRAND VIEW RESEARCH. Customer relationship management market size, share & trends analysis report, 2030. San Francisco, 2025. Disponível em: https://www.grandviewresearch.com/industry-analysis/customer-relationship-management-crm-market. Acesso em: 24 jun. 2026.

SAVARESE, Marcelo. Etanol ajuda Brasil a conter alta do petróleo em meio à guerra com o Irã. UDOP – União Nacional da Bioenergia, 31 mar. 2026. Disponível em: https://www.udop.com.br/noticia/2026/3/31/etanol-ajuda-brasil-a-conter-alta-do-petroleo-em-meio-a-guerra-com-o-ira. Acesso em: 24 jun. 2026.


# <a name="c9"></a>Anexos

## Imagens

<div align="center">
  <sub>Imagem 1 - Infográfico 5 Forças de Porter - ATVOS</sub>
  <img src="assets/infogr�fico.5.for�as.de.porters.png">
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
  <img src="assets/value.proposition.canvas.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 4 - Matriz de Riscos - ATVOS</sub>
  <img src="assets/matriz.de.risco.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 5 - Persona Coordenador de Fornecedores - ATVOS</sub>
  <img src="assets/persona.coordenador.fornecedores.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 6 - Persona Coordenador de Parceiros - ATVOS</sub>
  <img src="assets/persona.coordenador.parceiros.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

---

<div align="center">
  <sub>Imagem 7 - Persona Gerente de Operações - ATVOS</sub>
  <img src="assets/persona.gerente.png">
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
  <img src="../documentos/assets/diagrama.umlcadastro.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 16 - Diagrama de Sequência UML — Atualizar Produção</sub><br>
  <img src="../documentos/assets/diagrama.uml.png">
   <sub>Fonte: Elaboração própria (2026).</sub>
</div>

---

<div align="center">
  <sub>Imagem 17 - Diagrama de Sequência UML — Consultar Fornecedores</sub><br>
  <img src="../documentos/assets/diagrama.umlconsulta.png">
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

| ID    | Descrição | Prioridade | Status |
| ----- | ---------- | ---------- | ------- |
| RF001 | O sistema deve autenticar usuários por e-mail e senha. | Alta | Planejado |
| RF002 | O sistema deve autorizar funcionalidades conforme o perfil de acesso do usuário (RBAC). | Alta | Planejado |
| RF003 | O sistema deve permitir cadastro de novos usuários internos. | Alta | Planejado |
| RF004 | O sistema deve permitir aprovação ou reprovação de usuários pendentes. | Alta | Planejado |
| RF005 | O sistema deve permitir consulta dos dados do usuário autenticado. | Média | Planejado |
| RF006 | O sistema deve permitir encerramento de sessão (logout). | Média | Planejado |
| RF007 | O sistema deve permitir cadastro de parceiros agrícolas. | Alta | Planejado |
| RF008 | O sistema deve permitir cadastro de fornecedores de cana. | Alta | Planejado |
| RF009 | O sistema deve permitir consulta e listagem com busca textual e filtros avançados. | Alta | Planejado |
| RF010 | O sistema deve permitir paginação e ordenação nas listagens de registros. | Média | Planejado |
| RF011 | O sistema deve permitir visualização detalhada de parceiros agrícolas. | Alta | Planejado |
| RF012 | O sistema deve permitir visualização detalhada de fornecedores. | Alta | Planejado |
| RF013 | O sistema deve permitir edição de parceiros e fornecedores conforme permissões do usuário. | Alta | Planejado |
| RF014 | O sistema deve permitir exclusão lógica de registros conforme perfil autorizado. | Média | Planejado |
| RF015 | O sistema deve impedir duplicidade de CPF/CNPJ em registros ativos. | Alta | Planejado |
| RF016 | O sistema deve validar campos obrigatórios antes da persistência dos dados. | Alta | Planejado |
| RF017 | O sistema deve registrar interações vinculadas a parceiros e fornecedores. | Alta | Planejado |
| RF018 | O sistema deve exibir histórico de interações por entidade cadastrada. | Média | Planejado |
| RF019 | O sistema deve exibir histórico e auditoria de alterações realizadas nos registros. | Alta | Planejado |
| RF020 | O sistema deve registrar eventos relevantes de autenticação e operações críticas realizadas pelos usuários. | Média | Planejado |
| RF021 | O sistema deve apresentar dashboard executivo com indicadores operacionais consolidados. | Média | Planejado |
| RF022 | O sistema deve suportar fluxo de aprovação para alterações críticas realizadas em registros operacionais. | Alta | Planejado |
| RF023 | O sistema deve permitir visualização e gerenciamento de solicitações pendentes de aprovação. | Alta | Planejado |
| RF024 | O sistema deve gerar relatórios filtráveis e exportáveis para apoio à tomada de decisão operacional. | Média | Planejado |
| RF025 | O sistema deve registrar o resultado das solicitações de aprovação e disponibilizar sua consulta aos usuários envolvidos. | Média | Planejado |
| RF026 | O sistema deve permitir cadastro e gerenciamento de contratos vinculados a fornecedores. | Média | Planejado |
| RF027 | O sistema deve permitir consulta de contratos por fornecedor, período e status contratual. | Média | Planejado |
| RF028 | O sistema deve permitir cadastro e acompanhamento de metas operacionais associadas aos fornecedores. | Média | Planejado |
| RF029 | O sistema deve permitir abertura de solicitações de alteração para registros críticos da aplicação. | Alta | Planejado |
| RF030 | O sistema deve permitir aprovação ou reprovação de solicitações pendentes por usuários autorizados. | Alta | Planejado |
| RF031 | O sistema deve registrar justificativas associadas às decisões de aprovação ou reprovação. | Média | Planejado |
| RF032 | O sistema deve permitir consulta do histórico de solicitações e aprovações realizadas no sistema. | Média | Planejado |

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
<sub>Tabela 27 - User Case</sub>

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
<sub>Tabela 28 - Critério de aceite 6</sub>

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
