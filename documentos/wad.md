<img src="../assets/logointeli.png">

# WAD - Web Application Document - Módulo 2 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo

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

O setor agrícola enfrenta desafios críticos na gestão de relacionamentos com parceiros de terras e fornecedores de cana-de-açúcar. Atualmente, informações estratégicas encontram-se dispersas em múltiplos controles manuais e planilhas descentralizadas, resultando em perda sistemática do histórico de relacionamento, inconsistência nos dados cadastrais e ausência de governança informacional. Essa fragmentação impede visualização clara do cenário operacional, compromete decisões estratégicas e dificulta manutenção de relações comerciais de longo prazo.
A problemática central reside na impossibilidade de stakeholders acessarem base unificada e atualizada sobre parceiros e fornecedores. Sem padronização, cada área mantém registros próprios, gerando conflitos informacionais, duplicidades e dificuldade em rastrear histórico de interações. Esse cenário impacta diretamente capacidade de análise, planejamento e continuidade negocial.
Para endereçar essas lacunas, foi desenvolvida aplicação web de gestão de parceiros que centraliza cadastros, dados relacionais e histórico de interações em banco de dados estruturado. Sistema implementa governança através de níveis hierárquicos de acesso: coordenadores gerenciam cadastro de gerentes e possuem permissões de exclusão; gerentes realizam cadastro e atualização de parceiros e fornecedores, mantidos em dashboards segregados.
A solução entrega valor através de três pilares essenciais: (1) centralização informacional em fonte única de verdade, eliminando redundâncias; (2) interfaces intuitivas que facilitam consulta, registro e visualização estatística para apoio decisório; (3) estrutura de permissões que garante integridade dos dados e rastreabilidade de alterações.
O protótipo funcional visa transformar gestão reativa em estratégica, fornecendo fundamento sólido para relações sustentáveis com fornecedores e parceiros agrícolas, permitindo decisões baseadas em dados consolidados e histórico completo de relacionamento.

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

O modelo das 5 Forças de Porter foi utilizado para analisar os fatores externos que influenciam a competitividade no setor de bioenergia. A aplicação dessa ferramenta à Atvos é considerada relevante para fundamentar decisões estratégicas voltadas ao crescimento e à sustentabilidade do negócio.

![alt text](<../assets/Infográfico 5 Forças de Porters.png>)

#### Ameaça de novos entrantes - Intensidade Média.

Observou-se que o setor de bioenergia faturou R$ 37,1 bilhões em 2024. No entanto, embora o faturamento elevado torne o mercado atraente, barreiras relevantes foram identificadas, como o alto custo da folha salarial, que totalizou R$ 4,1 bilhões no interior de São Paulo (G1, 2025). Dessa forma, concluiu-se que a necessidade de capital inicial significativo para viabilizar operações competitivas limita o ingresso de novos competidores

#### Poder de barganha dos fornecedores: Média.

Constatou-se um vasto potencial territorial para a expansão do cultivo de insumos. A produção nacional de bioenergia poderia ser dobrada mediante a utilização de áreas de pastagem degradada (Alisson, 2025). Nesse cenário, o poder de barganha dos proprietários de terras de alta qualidade é reduzido à medida que novas áreas se tornam disponíveis para cultivo próprio das indústrias. Em contrapartida, um aumento de poder foi atribuído aos fornecedores de tecnologia agrícola, dada a crescente demanda por soluções que permitam a incorporação desses novos territórios produtivos.

#### Poder de barganha dos clientes: Média/Baixa.

Os principais clientes do setor incluem postos de combustível, indústrias e empresas com alta demanda energética. A expansão do alcance da bioenergia, principalmente dos derivados da cana-de-açúcar, amplia a base de consumidores para múltiplos setores (Cruz, 2025). Porém alguns grandes clientes, como a Raízen (Basso, 2025), já possuem produção própria de matéria-prima, o que reduz sua dependência externa e, consequentemente, o poder de barganha dos fornecedores do setor.

#### Ameaça de produtos substitutos: Baixa.

O biocombustível é consolidado como principal substituto dos combustíveis fósseis. Atualmente, o mercado de fósseis é impactado por instabilidades geopolíticas, como conflitos no Oriente Médio, como o conflito no Oriente Médio, que impulsionam a busca por alternativas energéticas. O desempenho do etanol brasileiro tem papel relevante na contenção dos efeitos da crise energética (Savarese, 2026), o que reduz a ameaça de substituição ao setor de bioenergia.

#### Rivalidade entre concorrentes: Alta.

O crescimento do mercado atrai investimentos e aumenta a disputa entre empresas já estabelecidas. Somam-se a isso os altos custos operacionais e a busca constante por ganhos de escala, produtividade e eficiência logística (Savarese, 2026; Basso, 2025). Portanto, previu-se a manutenção de uma forte concorrência pautada por altos custos operacionais.

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

&emsp;A análise SWOT é uma ferramenta que ajuda a entender um negócio ou projeto por meio de quatro aspectos essenciais:

Strengths (Forças): diferenciais e pontos fortes do negócio.
Weaknesses (Fraquezas): o que pode ser melhorado e desafios internos.
Opportunities (Oportunidades): fatores externos que podem impulsionar o crescimento.
Threats (Ameaças): riscos e fatores que podem prejudicar a operação.

<div align="center">
  <sub>Imagem 2 - Análise SWOT - ATVOS</sub>
  <img src="../assets/swot.png">

  </sup>
</div>

&emsp;A imagem apresenta uma Matriz SWOT da empresa ATVOS, baseada nesses princípios. A matriz mostra como a organização se posiciona diante dos principais fatores internos e externos identificados, permitindo uma visão clara de suas condições atuais e dos desafios do mercado.

### 2.1.3. Solução (sprints 1 a 5)

1. Problema Identificado

O modelo atual de armazenamento de dados da Atvos é baseado em planilhas dispersas, o que compromete a organização das informações e dificulta sua visualização e interpretação de forma consolidada. Essa fragmentação impede a tomada de decisões ágil e aumenta o risco de inconsistências nos dados de parceiros e fornecedores.

2. Dados Disponíveis

Não se aplica.

3. Solução Proposta

É proposta uma plataforma web centralizada, composta por dois dashboards principais destinados à visualização de dados de parceiros e fornecedores. A plataforma permitirá que os usuários administradores realizem o cadastro, a edição e a consulta de registros de forma livre e estruturada. Os dados cadastrados poderão ser acessados por meio de mecanismo de busca integrado, garantindo navegabilidade eficiente entre os registros.

4. Forma de Utilização da Solução

O acesso à plataforma será realizado por meio de autenticação via tela de login, com credenciais previamente cadastradas. Após o acesso, será possível ao usuário registrar informações sobre parceiros e fornecedores, visualizá-las nos dashboards correspondentes e consultá-las por meio do mecanismo de busca disponível na interface. O cadastro de novos registros também será realizável diretamente pela plataforma.

5. Benefícios Esperados

Espera-se que a solução proporcione à Atvos maior controle sobre seus dados operacionais, possibilitando a centralização, manipulação e visualização das informações em um único ambiente digital, de forma clara, organizada e intuitiva. A redução da dispersão de dados deverá contribuir diretamente para a eficiência dos processos internos e para a confiabilidade das informações utilizadas na tomada de decisão.

6. Critérios de Sucesso e Forma de Avaliação

A solução será considerada bem-sucedida quando forem atendidos os KPIs (Key Performance Indicators) e OKRs (Objectives and Key Results) definidos para o projeto. A avaliação será conduzida por meio da verificação do funcionamento dos mecanismos da plataforma e da qualificação de suas funcionalidades, com base em critérios de usabilidade, desempenho e aderência aos requisitos estabelecidos.

### 2.1.4. Value Proposition Canvas (sprint 1):

O Value Proposition Canvas (Canvas de Proposta de Valor) é uma ferramenta utilizada para analisar a relação entre o cliente e a solução proposta. Ele permite identificar as principais dores, necessidades e expectativas do cliente, conectando esses pontos aos benefícios e valores que o produto ou serviço oferece.
<div align="center">
  <sub>Imagem 2 - Canvas da proposta de valor- ATVOS</sub>
  <img src="../assets/canvasValor.png">

  </sup>
</div>

Neste projeto, o Canvas será utilizado para avaliar o alinhamento entre o site proposto e as necessidades da Atvos. A partir da identificação das tarefas, dores e ganhos esperados pela empresa, relacionamos esses aspectos com as funcionalidades da nossa aplicação, garantindo que a solução esteja aderente ao escopo definido e gere valor real para o cliente.

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

A Matriz de Risco é classificada como uma ferramenta de gestão visual utilizada para gerenciar ameaças e oportunidades com base na probabilidade de ocorrência e no tamanho de seu impacto nos negócios. Ao organizar esses fatores e cruzar essas informações, é gerado um gráfico em que a ocorrência é relacionada ao impacto de determinado risco ou oportunidade. Dessa forma, fica explícito quais ameaças exigem medidas imediatas e quais podem ser monitoradas com menor urgência. O mesmo princípio se aplica às oportunidades, garantindo uma tomada de decisão estratégica que protege os recursos e a continuidade da empresa.

<div align="center">
  <sub>Imagem 3 - Matriz de Riscos- ATVOS</sub>
  <img src="../assets/Matriz_De_Risco.png">

  </sup>
</div>

### Ameaças (Riscos)

### Problema com banco de dados

- Probabilidade: 30
- Impacto: Muito alto
- Justificativa: A aplicação depende do banco de dados para armazenamento de informações e centralização dos dados, bem como para a geração de dashboards e metadados para análise por parte da empresa.
- **Plano de ação**:
  - Prevenção: Modelagem dos dados de acordo com os modelos de uso e backups regulares.
  - Mitigação/Contingência: Plano de recuperação de desastres

### Erro técnico de aplicação

- Probabilidade: 70
- Impacto: Alto
- Justificativa: Bugs e falhas graves que podem comprometer toda estrutura e funcionamento do projeto
- **Plano de ação**:
  - Prevenção: Implementar testes abrangentes e revisões de código.
  - Mitigação/Contingência: Manter controle de versão (Git) para rollback e processo ágil de hotfix.

### Erro de design

- Probabilidade: 10
- Impacto: Muito baixo
- Justificativa: UI mal desenvolvido que pode prejudicar a interação do usuário com o produto.
- **Plano de ação**:
  - Prevenção: Basear design em princípios de UI, validar com usuários e seguir guia de estilos
  - Mitigação/Contingência: Usar variáveis de CSS de fácil alteração

### Interface mal otimizada

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Poderia ocorrer uma má otimização da interface para o usuário, impactando a experiência de usuário
- **Plano de ação**:
  - Prevenção: Seguir guia de estilos e realizar revisões de design.
  - Mitigação/Contingência: Auditorias de UI periódicas para identificar e corrigir inconsistências.

### Problemas de desempenho

- Probabilidade: 30
- Impacto: Baixo
- Justificativa: Problemas em relação ao desempenho da aplicação, no caso, a lentidão do sistema iria atrapalhar o trabalho do cliente.
- **Plano de ação**:
  - Prevenção: Realizar testes e projetar otimização do sistema
  - Mitigação/Contingência: Priorizar correções críticas

### Atraso nos entregáveis do projeto

- Probabilidade: 50
- Impacto: Alto
- Justificativa: Atrasos podem comprometer o cronograma do módulo e prejudicar a entrega do produto final
- **Plano de ação**:
  - Prevenção: Planejar sprints com tarefas realistas e manter contato constante com o parceiro de projeto
  - Mitigação/Contingência: Realizar um planejamento conciso e manter backlog flexível para ajustes e feedbacks

## Oportunidades

### Aprender segurança e integração de dados

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Ao compreender como proteger e integrar dados a aplicações de sistemas futuros, o projeto é melhor arquitetado e aplicável a contextos reais.

### Melhorar a experiência do usuário

- Probabilidade: 50
- Impacto: Moderado
- Justificativa: Criar um design coeso e limpo, de forma a ser intuitivo para o usuário e facilitar sua navegação

### Solução completa e alinhada às expectativas do parceiro

- Probabilidade: 70
- Impacto: Muito alto
- Justificativa: Foco em entregar uma solução que atenda todas as dores do parceiro e alinhado às suas expectativas

### Integração de Inteligência Artificial

- Probabilidade: 10
- Impacto: Alto
- Justificativa: Entregar uma solução integrada com Inteligência Artificial superaria as expectativas do parceiro e aumentaria a credibilidade do projeto.

## 2.2. Personas (sprint 1)

&emsp; As personas são perfis fictícios baseados em usuários reais, criados para identificar necessidades, dores e objetivos dos usuários. Sua aplicação neste projeto orientou o desenvolvimento da plataforma, garantindo uma solução alinhada às rotinas operacionais e gerenciais da empresa.

<div align="center">
  <sub>Imagem 4 - Análise SWOT - ATVOS</sub>
  <img src="../assets/Persona_Coordenador_Fornecedores.png">
  </sup>
</div>

<div align="center">
  <sub>Imagem 5 - Análise SWOT - ATVOS</sub>
  <img src="../assets/Persona_Coordenador_Parceiros.png">
  </sup>
</div>

<div align="center">
  <sub>Imagem 6 - Análise SWOT - ATVOS</sub>
  <img src="../assets/Persona_Gerente.png">
  </sup>
</div>

&emsp; As personas apresentadas na imagem foram desenvolvidas para representar os principais perfis de usuários que utilizarão a plataforma dentro da operação da Atvos. Elas permitem compreender de forma objetiva as rotinas, dificuldades, necessidades e expectativas de cada área envolvida no processo, direcionando o desenvolvimento de funcionalidades mais aderentes à realidade do negócio.

&emsp; O Coordenador de Relacionamento com Parceiros representa o usuário responsável pela gestão de proprietários rurais e contratos de arrendamento de terras, demandando organização cadastral, controle contratual e histórico de interações. O Coordenador de Relacionamento com Fornecedores reflete o profissional focado na compra de cana-de-açúcar, acompanhamento de entregas, qualidade e pagamentos, necessitando acesso rápido a dados operacionais e comparativos de desempenho. Já o Gerente de Operações simboliza o perfil estratégico, que precisa de visão consolidada, indicadores confiáveis, aprovações ágeis e suporte à tomada de decisão.

&emsp; Dessa forma, a utilização dessas três personas garante uma visão completa dos diferentes níveis operacionais e gerenciais da empresa, assegurando que a solução seja funcional, eficiente e alinhada às necessidades reais dos usuários.

## 2.3. User Stories (sprints 1 a 5)

# User Stories — T28 G01 | ATVOS

Identificação | US01
--- | ---
Persona | Ricardo Mendes — Coordenador de Parceiros
User Story | Como Coordenador de Parceiros, posso cadastrar novos parceiros arrendatários em um formulário centralizado, para que todas as informações fiquem salvas em um só lugar, sem risco de perda ou duplicidade.
Critério de aceite 1 | CR1: Formulário com campos obrigatórios: nome completo, CPF/CNPJ, contato, localização da terra e área arrendada.
Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.
Critério de aceite 3 | CR3: Confirmar cadastro salvo com mensagem de sucesso.
Critério de aceite 4 | CR4: Validar campos obrigatórios antes do envio, com mensagem de erro por campo.
Critérios INVEST | **Independente:** não depende de outras histórias para ser desenvolvida ou entregue, pois o formulário de cadastro é uma funcionalidade isolada que não consome dados de nenhum outro fluxo. **Negociável:** os campos do formulário podem mudar conforme a ATVOS refinar o que é essencial, pois as informações exigidas de um parceiro arrendatário podem evoluir com o uso real do sistema. **Valorosa:** centraliza dados que hoje ficam espalhados em planilhas e e-mails, eliminando diretamente o risco de duplicidade e perda de informação. **Estimável:** formulário com validação de campos e bloqueio de duplicidade é um padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas o ato de cadastrar, pois edição, visualização e relatórios são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, podendo ser verificados objetivamente por QA.

---



Identificação | US02
--- | ---
Persona | Ricardo Mendes — Coordenador de Parceiros
User Story | Como Coordenador de Parceiros, posso visualizar uma visão 360° de cada parceiro cadastrado, contendo dados cadastrais, histórico de encontros e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.
Critério de aceite 1 | CR1: Exibir no perfil do parceiro: dados cadastrais, data de cadastro, área arrendada e contatos.
Critério de aceite 2 | CR2: Tela somente leitura, sem edição.
Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.
Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.
Critérios INVEST | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados já existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos no perfil podem ser revisados, pois o coordenador pode identificar informações mais relevantes conforme usa o sistema na rotina. **Valorosa:** elimina a necessidade de abrir várias planilhas para reunir informações de um parceiro, pois tudo fica acessível em uma única tela. **Estimável:** tela de leitura com busca é tecnicamente conhecida e não apresenta incertezas que comprometam a estimativa. **Pequena:** cobre apenas a visualização do perfil, pois edição de dados e registro de encontros são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA.

---



Identificação | US03
--- | ---
Persona | Ricardo Mendes — Coordenador de Parceiros
User Story | Como Coordenador de Parceiros, posso registrar novos encontros e interações com parceiros, para manter o histórico atualizado e facilitar o acompanhamento do relacionamento.
Critério de aceite 1 | CR1: Registrar data, tipo do encontro e observações relevantes.
Critério de aceite 2 | CR2: Registrar o responsável pelo encontro.
Critério de aceite 3 | CR3: Vincular obrigatoriamente o encontro a um parceiro cadastrado.
Critério de aceite 4 | CR4: O registro aparece automaticamente no histórico do parceiro.
Critério de aceite 5 | CR5: Filtrar encontros por período e por parceiro.
Critério de aceite 6 | CR6: Confirmar salvamento com mensagem de sucesso.
Critérios INVEST | **Independente:** depende apenas de que exista um parceiro cadastrado, pois a lógica de registro de encontros não interfere nem consome nenhum outro fluxo do sistema. **Negociável:** os campos do registro podem ser ajustados, pois a operação pode identificar informações mais relevantes sobre os encontros conforme o uso real. **Valorosa:** garante que nenhuma interação com parceiro se perca entre visitas, pois o histórico fica centralizado e acessível a qualquer momento. **Estimável:** formulário de registro com vínculo obrigatório e filtro é um escopo previsível, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas o registro do encontro, pois a visualização consolidada do histórico é tratada em outra história. **Testável:** salvamento, vínculo obrigatório com parceiro e exibição automática no histórico são comportamentos com resultado esperado claro, verificáveis por QA.

---



Identificação | US04
--- | ---
Persona | Ricardo Mendes — Coordenador de Parceiros
User Story | Como Coordenador de Parceiros, posso fazer login com minhas credenciais, para acessar o sistema de forma segura e personalizada.
Critério de aceite 1 | CR1: Tela de login com campos de e-mail e senha.
Critério de aceite 2 | CR2: Credenciais corretas redirecionam para a tela inicial.
Critério de aceite 3 | CR3: Credenciais incorretas exibem mensagem de erro sem indicar qual campo está errado.
Critérios INVEST | **Independente:** pode ser desenvolvida isoladamente, pois autenticação não consome dados nem depende de nenhuma outra história do sistema. **Negociável:** layout e regras de segurança podem ser ajustados, pois a identidade visual e as políticas de acesso podem mudar antes da entrega. **Valorosa:** garante que apenas usuários autorizados acessem o sistema, pois sem autenticação qualquer pessoa poderia visualizar ou alterar dados sensíveis dos parceiros. **Estimável:** autenticação com e-mail e senha é um padrão técnico amplamente conhecido, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de login, pois controle de perfis, permissões e recuperação de senha são funcionalidades tratadas em histórias separadas. **Testável:** autenticação com credenciais corretas, mensagem de erro sem especificar o campo e redirecionamento têm comportamento esperado claro e verificável por QA.

---



Identificação | US05
--- | ---
Persona | Juliana Santos — Coordenadora de Fornecedores
User Story | Como Coordenadora de Fornecedores, posso cadastrar novos fornecedores de cana-de-açúcar em um formulário centralizado, para que todas as informações fiquem em um só lugar, sem risco de perda ou duplicidade.
Critério de aceite 1 | CR1: Campos obrigatórios: nome completo, CPF/CNPJ, contato, localização e volume de fornecimento.
Critério de aceite 2 | CR2: Bloquear cadastro com CPF/CNPJ já existente, com alerta de duplicidade.
Critério de aceite 3 | CR3: Confirmar cadastro com mensagem de sucesso e registrar data e hora automaticamente.
Critério de aceite 4 | CR4: Validar campos antes do envio, com mensagem de erro por campo.
Critérios INVEST | **Independente:** não depende de nenhuma outra história, pois o formulário de cadastro de fornecedores é uma funcionalidade isolada que não consome dados de outros fluxos. **Negociável:** os campos podem ser revisados com a ATVOS, pois as exigências contratuais dos fornecedores de cana podem evoluir conforme a operação. **Valorosa:** substitui o controle em arquivos dispersos por um cadastro único e sem duplicatas, resolvendo diretamente a dor de dados fragmentados no dia a dia da coordenadora. **Estimável:** formulário com validação e bloqueio de duplicidade é escopo previsível, pois segue o mesmo padrão técnico do cadastro de parceiros. **Pequena:** cobre apenas o cadastro, pois visualização do perfil e acompanhamento de metas são necessidades distintas tratadas em histórias separadas. **Testável:** validação de campos obrigatórios e bloqueio por CPF/CNPJ têm comportamento esperado claro, verificável objetivamente por QA.

---



Identificação | US06
--- | ---
Persona | Juliana Santos — Coordenadora de Fornecedores
User Story | Como Coordenadora de Fornecedores, posso visualizar o status de metas de cada fornecedor, para acompanhar se os volumes e entregas acordados estão sendo cumpridos e tomar decisões baseadas em dados.
Critério de aceite 1 | CR1: Exibir por fornecedor: meta acordada, volume entregue e percentual de cumprimento.
Critério de aceite 2 | CR2: Sinalizar visualmente fornecedores abaixo de 70% de cumprimento.
Critério de aceite 3 | CR3: Painel somente leitura.
Critério de aceite 4 | CR4: Filtrar fornecedores por status de meta.
Critério de aceite 5 | CR5: Acessar o perfil completo do fornecedor direto pelo painel.
Critérios INVEST | **Independente:** consome apenas dados já cadastrados, pois a lógica de exibição de metas não interfere nem depende de histórias ainda em desenvolvimento. **Negociável:** o percentual de alerta e os critérios de sinalização podem mudar, pois as metas operacionais da ATVOS podem ser revisadas a cada safra. **Valorosa:** a coordenadora identifica de imediato quem está abaixo da meta, pois o painel concentra a informação que hoje exige cruzar diversas planilhas manualmente. **Estimável:** cálculo de percentual e sinalização condicional são lógicas bem definidas, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas a visualização de metas, pois edição e cadastro de metas são funcionalidades tratadas em histórias separadas. **Testável:** regras de sinalização abaixo de 70%, filtros por status e cálculo de percentual têm resultado esperado verificável por QA.

---



Identificação | US07
--- | ---
Persona | Juliana Santos — Coordenadora de Fornecedores
User Story | Como Coordenadora de Fornecedores, posso visualizar uma visão completa de cada fornecedor, contendo dados cadastrais, histórico de interações e informações operacionais, para tomar decisões com rapidez sem depender de planilhas externas.
Critério de aceite 1 | CR1: Exibir no perfil: dados cadastrais, data de cadastro, volume de fornecimento, histórico de entregas e contatos.
Critério de aceite 2 | CR2: Tela somente leitura, sem edição.
Critério de aceite 3 | CR3: Busca por nome ou CPF/CNPJ.
Critério de aceite 4 | CR4: Exibir "Nenhum resultado encontrado" quando a busca não retornar resultados.
Critérios INVEST | **Independente:** a lógica de visualização não depende de como o cadastro foi implementado, pois apenas consome os dados existentes sem interferir em nenhum outro fluxo. **Negociável:** os campos exibidos podem ser revisados, pois a equipe pode identificar informações mais úteis conforme usa o perfil do fornecedor na rotina. **Valorosa:** reúne em uma tela o que hoje exige abrir e-mail, arquivo e planilha ao mesmo tempo, eliminando o tempo perdido para tomar uma decisão simples. **Estimável:** tela de leitura com busca segue o mesmo padrão técnico da visão de parceiros, sem incertezas que comprometam a estimativa. **Pequena:** cobre apenas visualização, pois edição de dados e acompanhamento de metas são funcionalidades tratadas em histórias separadas. **Testável:** busca por nome e CPF/CNPJ, exibição correta dos campos e bloqueio de edição têm critérios objetivos verificáveis por QA.

---



Identificação | US08
--- | ---
Persona | Marcelo Oliveira — Gerente de Operações
User Story | Como Gerente de Operações, posso acessar um dashboard executivo com os principais KPIs da operação em tempo real, para responder às demandas da diretoria sem precisar consolidar dados manualmente.
Critério de aceite 1 | CR1: Dashboard exibido como tela inicial após o login.
Critério de aceite 2 | CR2: KPIs atualizados automaticamente.
Critério de aceite 3 | CR3: Filtros por região, gerente, período e tipo de parceiro ou fornecedor.
Critério de aceite 4 | CR4: Variações críticas destacadas visualmente com alerta de cor ou ícone.
Critério de aceite 5 | CR5: Somente leitura, sem edição direta.
Critérios INVEST | **Independente:** exibe dados já existentes no sistema, pois não depende das histórias de aprovação ou edição para ser desenvolvida e entregue. **Negociável:** os KPIs exibidos e os filtros disponíveis podem mudar, pois as prioridades estratégicas da ATVOS podem ser redefinidas antes da entrega. **Valorosa:** o gerente para de montar relatórios na mão antes de cada reunião com a diretoria, pois os indicadores ficam disponíveis em tempo real logo ao abrir o sistema. **Estimável:** tela de leitura com filtros e atualização automática é um escopo bem definido, sem incertezas técnicas que dificultem a estimativa. **Pequena:** cobre apenas o dashboard, pois aprovações de cadastros e geração de relatórios são funcionalidades tratadas em histórias separadas. **Testável:** filtros por região e período, atualização automática dos KPIs e ausência de edição têm comportamento esperado verificável por QA.

---



Identificação | US09
--- | ---
Persona | Marcelo Oliveira — Gerente de Operações
User Story | Como Gerente de Operações, posso revisar e aprovar ou rejeitar cadastros e alterações contratuais submetidos pelos gerentes, para que nada entre em vigor sem minha validação.
Critério de aceite 1 | CR1: Fila de itens pendentes com nome do solicitante, data e tipo de solicitação.
Critério de aceite 2 | CR2: Comparativo entre versão anterior e nova antes da decisão.
Critério de aceite 3 | CR3: Aprovar ou rejeitar com justificativa opcional.
Critério de aceite 4 | CR4: Notificar o gerente responsável após a decisão.
Critério de aceite 5 | CR5: Bloquear alteração de status sem aprovação do gerente.
Critério de aceite 6 | CR6: Confirmar decisão com mensagem de sucesso.
Critérios INVEST | **Independente:** consome solicitações já geradas por outras histórias, pois a lógica de aprovação é um fluxo à parte que não interfere no cadastro ou na edição direta. **Negociável:** os tipos de solicitação sujeitos a aprovação e as regras de notificação podem ser ajustados, pois o fluxo de validação pode mudar conforme a operação real da ATVOS. **Valorosa:** nenhuma alteração crítica entra no sistema sem passar pelo gerente, pois o bloqueio garante controle e compliance sobre todos os dados operacionais. **Estimável:** fluxo de fila com comparativo, decisão e notificação é bem delimitado, sem ambiguidades que comprometam a estimativa. **Pequena:** cobre apenas o fluxo de aprovação, pois edição direta de registros e auditoria são funcionalidades tratadas em histórias separadas. **Testável:** bloqueio sem aprovação, notificação ao solicitante e exibição do comparativo de versões têm comportamento verificável por QA.

---



Identificação | US10
--- | ---
Persona | Marcelo Oliveira — Gerente de Operações
User Story | Como Gerente de Operações, posso visualizar o histórico completo de alterações de cada registro, com quem alterou, o que mudou e quando, para ter rastreabilidade total e identificar responsáveis por inconsistências.
Critério de aceite 1 | CR1: Log de auditoria gerado automaticamente a cada alteração.
Critério de aceite 2 | CR2: Exibir: usuário, data, hora, campo alterado, valor anterior e novo valor.
Critério de aceite 3 | CR3: Filtrar por usuário, período e tipo de alteração.
Critério de aceite 4 | CR4: Somente leitura; registros de auditoria não podem ser excluídos.
Critério de aceite 5 | CR5: Restaurar versão anterior de um registro direto pelo histórico.
Critérios INVEST | **Independente:** funciona como módulo transversal ao sistema, pois registra alterações de qualquer parte sem depender de uma história específica para operar. **Negociável:** os campos rastreados e o período de retenção podem ser ajustados, pois a política de compliance da ATVOS pode definir regras diferentes conforme o tipo de dado. **Valorosa:** o gerente sabe exatamente quem mexeu em quê, pois o log elimina a necessidade de rastrear alterações por e-mail ou perguntar manualmente para a equipe. **Estimável:** log automático com filtros é padrão técnico conhecido, sem incertezas que dificultem a estimativa. **Pequena:** cobre apenas auditoria e rastreabilidade, pois edição de registros e fluxo de aprovação são funcionalidades tratadas em histórias separadas. **Testável:** geração automática do log a cada alteração, filtros por usuário e período, e bloqueio de exclusão têm comportamento esperado verificável por QA.

---



Identificação | US11
--- | ---
Persona | Marcelo Oliveira — Gerente de Operações
User Story | Como Gerente de Operações, posso gerar relatórios executivos com os dados da operação e exportá-los em PDF ou Excel, para entregar informações confiáveis à diretoria sem consolidação manual.
Critério de aceite 1 | CR1: Templates pré-configurados por tipo: operacional, contratual e performance.
Critério de aceite 2 | CR2: Filtros de período, região e gerente antes de gerar.
Critério de aceite 3 | CR3: Exportar em PDF e Excel com um clique.
Critério de aceite 4 | CR4: Dados sempre sincronizados com a base em tempo real.
Critério de aceite 5 | CR5: Registrar automaticamente data de geração e usuário responsável.
Critérios INVEST | **Independente:** consome dados já existentes no sistema, pois não cria dependência com histórias em andamento para ser desenvolvida e entregue. **Negociável:** templates, filtros e formatos de exportação podem ser revisados, pois as exigências reais da diretoria sobre o conteúdo dos relatórios podem mudar antes da entrega. **Valorosa:** o gerente para de passar horas montando planilha antes de cada reunião executiva, pois o relatório é gerado com um clique a partir de dados sempre atualizados. **Estimável:** geração de relatório com filtros e exportação é escopo conhecido tecnicamente, sem ambiguidades que dificultem a estimativa. **Pequena:** cobre apenas geração e exportação de relatórios, pois dashboard e fluxo de aprovações são funcionalidades tratadas em histórias separadas. **Testável:** filtros aplicados corretamente, sincronização dos dados com a base, exportação em PDF e Excel e registro do usuário têm comportamento verificável por QA.

# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

_Esta seção formaliza o que o sistema deve fazer, sob quais regras e com quais qualidades. Atualize a cada sprint conforme os requisitos evoluem._

### 3.1.1. Requisitos Funcionais (sprint 1, refinar até sprint 5)
&emsp; Os requisitos do projeto descrevem as funcionalidades e características necessárias para o desenvolvimento do jogo, considerando as demandas do parceiro e as decisões do grupo. Eles orientam a implementação técnica e a experiência do usuário, devendo ser atualizados sempre que houver mudanças no projeto.
<div align="center">
<sub>Tabela 1 - Requisitos Funcionais do Projeto</sub>

| ID    | Descrição                                                                 | Prioridade | Status    |
|-------|---------------------------------------------------------------------------|------------|-----------|
| RF001 | O sistema deve permitir autenticação de usuários via e-mail e senha       | Alta       | Planejado |
| RF002 | O sistema deve permitir cadastro de novos usuários                        | Alta       | Planejado |
| RF003 | O sistema deve permitir aprovação de usuários por administradores         | Alta       | Planejado |
| RF004 | O sistema deve controlar acesso às funcionalidades conforme perfil (RBAC) | Alta       | Planejado |
| RF005 | O sistema deve permitir cadastro de parceiros e fornecedores              | Alta       | Planejado |
| RF006 | O sistema deve permitir edição de parceiros e fornecedores                | Alta       | Planejado |
| RF007 | O sistema deve permitir exclusão de parceiros e fornecedores              | Alta       | Planejado |
| RF008 | O sistema deve permitir visualização de parceiros e fornecedores          | Alta       | Planejado |
| RF009 | O sistema deve permitir edição dos próprios dados cadastrais              | Média      | Planejado |
| RF010 | O sistema deve associar parceiros/fornecedores a um responsável           | Alta       | Planejado |
| RF011 | O sistema deve registrar histórico de alterações                          | Alta       | Planejado |
| RF012 | O sistema deve permitir busca e filtro de parceiros/fornecedores          | Média      | Planejado |
| RF013 | O sistema deve exibir dashboard com dados consolidados                    | Média      | Planejado |

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

As regras de negócio representam as políticas, restrições e condições que definem como o negócio deve operar. Elas são independentes do sistema e refletem necessidades reais da organização, garantindo que processos e decisões sigam padrões estabelecidos.

Essas regras determinam o que é permitido ou não dentro do contexto do negócio, servindo como base para a definição dos requisitos do sistema. A partir delas, são derivados os requisitos funcionais, que especificam como o sistema deve se comportar para garantir o cumprimento dessas regras.

Dessa forma, as regras de negócio orientam o desenvolvimento do sistema, assegurando que ele esteja alinhado com os objetivos e processos da organização.

| ID   | Descrição                                                                              | RF associado |
| ---- | -------------------------------------------------------------------------------------- | ------------ |
| RN01 | Apenas usuários cadastrados podem acessar o sistema                                    | RF001, RF002 |
| RN02 | Todo novo usuário deve ser aprovado por um administrador antes de acessar o sistema    | RF001        |
| RN03 | Colaboradores não podem excluir parceiros/fornecedores, apenas cadastrar e atualizar   | RF001        |
| RN04 | Parceiros/fornecedores devem possuir nome para identificação                           | RF001        |
| RN05 | O acesso às funcionalidades do sistema deve respeitar o nível de permissão do usuário  | RF001        |
| RN06 | Cada usuário é responsável pela manutenção dos seus próprios dados cadastrais          | RF001        |
| RN07 | As informações dos parceiros devem estar centralizadas e disponíveis para visualização | RF001        |
| RN08 | Todo parceiro/fornecedor deve possuir um responsável associado                         | RF001        |
| RN09 | Não deve ser possivel cadastrar parceiro sem responsável                               | RF001        |

Com isso, é possível delimitar as funcionalidades do sistema, facilitando o planejamento e o desenvolvimento futuro. Além disso, as regras de negócio servem como base para a definição e complementação dos requisitos funcionais e não funcionais, garantindo maior alinhamento entre as necessidades do negócio e a solução proposta.

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

| Eixo                     | Requisito                                                                                                                                             | Métrica / Critério                                                                                                                                                             | Como atendido                                                                                                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| USAB — Usabilidade       | Interface operacional simples para uso diário por coordenação e campo, com navegação clara entre Busca de Parceiros/Fornecedores, Encontros e Perfil. | 90% dos usuários de teste executam 3 tarefas-chave (buscar parceiro, registrar encontro, abrir visão 360°) sem ajuda em até 3 minutos; SUS alvo ≥ 75.                          | Layout SaaS com sidebar retrátil, hierarquia visual forte, formulários objetivos, labels claras, modo claro/escuro e fluxo “buscar → abrir parceiro full screen”.                           |
| CONF — Confiabilidade    | Dados de parceiros e encontros devem permanecer consistentes e recuperáveis após reinício da aplicação.                                               | 0 perda de registros em testes de reinício; 100% das operações críticas (cadastro/encontro) com persistência confirmada no SQLite; taxa de erro funcional < 2% em smoke tests. | Persistência em SQLite, chaves estrangeiras ativas, validações no backend, transações nos fluxos críticos (ex.: aprovação de acesso/cadastro), e consultas por relacionamento `partner_id`. |
| DES — Desempenho         | Respostas rápidas para uso operacional e buscas e detalhamento do cliente sem travamento.                                                             | p95 `< 500 ms` para `GET /partners`, `GET /interactions`, `GET /dashboard/stats` em ambiente local de homologação (base acadêmica).                                            | Endpoints enxutos, agregações SQL diretas, índices nas tabelas principais, paginação/filtros por query e renderização frontend sem frameworks pesados.                                      |
| SUP — Suportabilidade    | Código deve ser fácil de manter e evoluir por sprints, com separação clara de responsabilidades.                                                      | tempo médio para alterar 1 regra de tela/endpoint prioritário ≤ 4h; 0 duplicação crítica identificada em revisão técnica.                                                      | Estrutura modular (routes/db/frontend separados), convenções de nomes consistentes, CSS organizado por blocos, funções JS por responsabilidade e documentação técnica em `docs/`.           |
| SEG — Segurança          | Garantir autenticação, autorização por perfil e proteção básica de credenciais/dados internos.                                                        | 100% das rotas sensíveis protegidas por middleware; senha nunca em texto plano; bloqueio de acesso sem token/role com HTTP 401/403.                                            | Login com JWT, hash de senha com bcrypt, RBAC (`viewer/collaborator/coordinator/admin`), aprovação administrativa de acesso e validação de payload no backend.                              |
| CAP — Capacidade         | Suportar crescimento inicial da base sem degradação relevante para o escopo MVP.                                                                      | operação estável com até 5.000 parceiros e 50.000 encontros em ambiente local, mantendo p95 `< 800 ms` nas consultas principais.                                               | Modelo relacional normalizado, índices em campos de busca/filtro, consultas agregadas para dashboard e filtros por período/tipo/parceiro para reduzir volume processado.                    |
| REST — Restrições Design | Respeitar stack e limites acadêmicos/parceiro: web app simples, sem integrações externas no MVP.                                                      | 100% aderência à stack mandatória (HTML/CSS/JS + Node/Express + SQLite) e 0 dependência de APIs externas fora de escopo.                                                       | Implementação no stack obrigatório, dashboard interno (sem BI externo), autenticação própria validada com parceiro, e roadmap futuro separado para integrações (INCRA/SICAR etc.).          |
| ORG — Organizacionais    | Entrega deve cumprir critérios Inteli + ATVOS (MVP funcional + documentação + apresentação).                                                          | 100% dos entregáveis obrigatórios concluídos (MVP, modelagem, WAD, protótipo, narrativa de banca); aceite interno do grupo em checklist final.                                 | Planejamento por sprint, documentação contínua, alinhamento com dor real do parceiro (centralização e histórico), e demonstração ponta a ponta orientada a decisão estratégica.             |

### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

_Matriz de cobertura mostrando quais RN e endpoints implementam cada RF._

| RF    | RN associadas | Endpoint    | Método |
| ----- | ------------- | ----------- | ------ |
| RF001 | RN01, RN02    | `/usuarios` | POST   |

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

_Posicione aqui o diagrama de arquitetura da solução, indicando as camadas principais (Controller, Service, Repository, Model) e suas responsabilidades. Atualize sempre que necessário._

### 3.2.2. Diagrama de Casos de Uso (sprint 1)

# Casos de Uso – Sistema de Parceiros e Fornecedores

---

## UC-01: Efetuar login

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente / Coordenador |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05 |
| **Rastreabilidade** | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES |
| **Pré-condição** | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo utilizado deve dispor de navegador compatível |
| **Pós-condição** | A sessão é iniciada, o acesso é autorizado e o redirecionamento de página é realizado |

### Fluxo principal

1. A tela de login é acessada pelo usuário
2. As credenciais de acesso são informadas pelo usuário
3. A entrada no sistema é confirmada pelo usuário
4. A página inicial é acessada pelo usuário
5. As informações sobre parceiros e fornecedores são visualizadas pelo usuário

### Critérios de aceite

| Critério |
|---|
| O login deve ser realizado com sucesso quando as credenciais forem válidas |
| O usuário deve estar previamente cadastrado no sistema |
| Uma mensagem de erro deve ser retornada quando a tentativa de login for realizada com senha incorreta |
| A senha deve estar armazenada de forma criptografada no banco de dados |

<div align="center">
  <sub>Imagem 7 - UC-01 - ATVOS</sub>
  <img src="../assets/UC-01.png">
  </sup>
</div>

---

## UC-02: Gerenciar acesso

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RN02 |
| **Rastreabilidade** | Atende: RF002 · Obedece: RN02 · Mede-se por: RFN SEG e RNF USAB |
| **Pré-condição** | O gerente deve estar autenticado no sistema |
| **Pós-condição** | O status do novo usuário é alterado para ativo no banco de dados e a permissão para execução do UC-01 é concedida ao usuário cadastrado |

### Fluxo principal

1. A tela de cadastro de novos usuários é acessada pelo gerente
2. Os dados do novo usuário são preenchidos pelo gerente
3. O perfil de acesso do novo usuário é definido pelo gerente (Coordenador ou Gerente)
4. O cadastro é confirmado pelo gerente
5. O novo usuário é registrado pelo sistema
6. A permissão para execução do UC-01 é concedida pelo sistema ao novo usuário

### Critérios de aceite

| Critério |
|---|
| O cadastro de novos usuários deve ser realizado exclusivamente por gerentes |
| O status do usuário deve ser alterado para ativo no banco de dados após a aprovação do cadastro |

<div align="center">
  <sub>Imagem 8 - UC-02 - ATVOS</sub>
  <img src="../assets/UC-02.png">
  </sup>
</div>
---

## UC-03: Cadastro de parceiros e fornecedores

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente / Coordenador |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RF008, RF009 |
| **Rastreabilidade** | Atende: RF003, RF008 · Obedece: RN04, RN08, RN09 · Mede-se por: RFN CONF e RNF DES |
| **Pré-condição** | O usuário deve estar autenticado com perfil que permita a realização de alterações e um responsável ativo deve estar identificado para associação ao cadastro (RF009) |
| **Pós-condição** | O novo registro é inserido na base de dados, o log de criação é registrado no histórico (RF008) e o registro é disponibilizado para busca imediata |

### Fluxo principal

1. A ficha de novo parceiro ou fornecedor é preenchida pelo usuário (Coordenador ou Gerente)
2. Um responsável ativo é associado ao cadastro pelo usuário (RN08)
3. O cadastro é salvo pelo usuário
4. Todas as informações do parceiro ou fornecedor são acessadas pelo usuário
5. A situação atual da relação entre o parceiro ou fornecedor e a empresa é acompanhada pelo usuário

### Critérios de aceite

| Critério |
|---|
| O cadastro deve ser realizado por usuário autenticado com perfil que possua permissão de escrita |
| Um responsável ativo deve ser identificado e associado ao cadastro (RN09) |

<div align="center">
  <sub>Imagem 9 - UC-03 - ATVOS</sub>
  <img src="../assets/UC-03.png">
  </sup>
</div>
---

## UC-04: Registrar alterações

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente / Coordenador |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RF001, RF002, RN01, RN02, RN05 |
| **Rastreabilidade** | Atende: RF001, RF002 · Obedece: RN01, RN02, RN05 · Mede-se por: RFN SEG e RNF DES |
| **Pré-condição** | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição** | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado |

### Fluxo principal

1. Um parceiro previamente registrado é buscado pelo usuário (Gerente ou Coordenador) conforme RF010
2. A opção de alteração de informações é selecionada pelo usuário
3. As alterações desejadas são realizadas pelo usuário
4. As informações alteradas são vinculadas ao ID do parceiro pelo usuário
5. A linha temporal das alterações é visualizada pelo usuário

### Critérios de aceite

| Critério |
|---|
| O acesso deve ser realizado por usuário autenticado como Coordenador ou Gerente (RF006) |
| O parceiro deve estar previamente cadastrado e selecionado antes que as alterações sejam registradas |

<div align="center">
  <sub>Imagem 10 - UC-04 - ATVOS</sub>
  <img src="../assets/UC-04.png">
  </sup>
</div>
---

## UC-05: Visualizar gráficos

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente / Coordenador |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RF007, RF009 |
| **Rastreabilidade** | Atende: RF004, RF007, RF010 · Obedece: RN03, RN07 · Mede-se por: RFN SEG e RNF DES |
| **Pré-condição** | O usuário deve estar cadastrado no sistema, a conexão com o servidor deve estar estabelecida e o dispositivo deve dispor de navegador compatível |
| **Pós-condição** | A sessão é mantida ativa, o acesso é autorizado e o redirecionamento é realizado |

### Fluxo principal

1. A página de gráficos é acessada pelo usuário
2. O período de análise é selecionado pelo usuário
3. Os dados são filtrados por parceiros ou fornecedores pelo usuário
4. Os gráficos são renderizados pelo sistema
5. Os gráficos são analisados pelo usuário

### Critérios de aceite

| Critério  |
|---|
| A renderização dos gráficos deve ser realizada somente quando a autenticação do usuário estiver confirmada pelo sistema |
| Os dados exibidos devem ser filtrados de acordo com o período selecionado pelo usuário |
| A atualização dos gráficos deve ser realizada pelo sistema quando um filtro por parceiro ou fornecedor for aplicado pelo usuário |
| O carregamento dos gráficos deve ser concluído em tempo compatível com o estabelecido pelo RNF DES |

<div align="center">
  <sub>Imagem 11 - UC-05 - ATVOS</sub>
  <img src="../assets/UC-05.png">
  </sup>
</div>

---

## UC-06: Consultar histórico

| Campo | Descrição |
|---|---|
| **Ator principal** | Gerente / Coordenador |
| **Ator secundário** | Sistema |
| **Requisitos associados** | RF008 |
| **Rastreabilidade** | Atende: RF009 · Obedece: RN07 · Mede-se por: RFN CAP e RNF DES |
| **Pré-condição** | As informações do parceiro ou fornecedor devem estar cadastradas no banco de dados e o usuário deve estar autenticado como gerente |
| **Pós-condição** | A interação é vinculada ao ID do parceiro e ao ID do usuário responsável e a linha temporal das alterações é exibida |

### Fluxo principal

1. A página de históricos é acessada pelo usuário
2. O parceiro ou fornecedor desejado é buscado pelo usuário
3. A linha temporal de alterações das informações é visualizada pelo usuário

### Critérios de aceite

| Critério  |
|---|
| A exibição do histórico deve ser permitida somente quando a autenticação do usuário estiver confirmada pelo sistema |
| Todas as alterações vinculadas ao parceiro ou fornecedor selecionado devem ser recuperadas e exibidas pelo sistema |
| As entradas da linha temporal devem ser ordenadas cronologicamente pelo sistema |
| Uma mensagem informativa deve ser exibida pelo sistema quando nenhum histórico for encontrado para o parceiro buscado pelo usuário |

<div align="center">
  <sub>Imagem 12 - UC-06 - ATVOS</sub>
  <img src="../assets/UC-06.png">
  </sup>
</div>

### 3.2.3. Diagrama de Classes do Domínio (sprint 2)

_Diagrama UML de classes com entidades, atributos, relacionamentos e responsabilidades. Diferencie **associação**, **agregação** (losango vazio), **composição** (losango cheio) e **herança** (triângulo vazio). Multiplicidade explícita em toda associação._

### 3.2.4. Diagrama de Sequência UML (sprint 3)

_Ao menos um fluxo prioritário, mostrando a interação entre as camadas Controller → Service → Repository → Banco. Linhas de vida verticais, ativação correta, mensagens síncronas e assíncronas diferenciadas, retornos tracejados._

### 3.2.5. Diagrama de Atividades ou Estados (sprint 3)

_Ao menos um fluxo relevante em UML ou BPMN. Use a notação da ferramenta escolhida de forma consistente (sem misturar convenções)._

### 3.2.6. Diagrama de Implantação (sprints 4 e 5)

_Diagrama UML de deployment mostrando nós físicos, artefatos e canais de comunicação. Representa a visão Engineering + Technology do RM-ODP._

### 3.2.7. Padrões de Projeto Aplicados (sprints 3 a 5)

_Documente os design patterns utilizados (Repository, Strategy, Factory, DTO etc.) e quais princípios SOLID se aplicam. Justifique a adoção de cada padrão com base em uma necessidade real do projeto._

## 3.3. Wireframes (sprint 2)

_Posicione aqui as imagens do wireframe construído para sua solução e, opcionalmente, o link para acesso (mantenha o link sempre público para visualização)_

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

_Apresente o modelo ER conceitual com entidades, atributos e relacionamentos. Use notação consistente (Chen ou Crow's Foot — não misture)._

### 3.6.2. Diagrama Entidade-Relacionamento (DER) (sprint 2)

_Posicione aqui o DER com cardinalidades explícitas em ambos os lados de cada relação e identificação de PK/FK. O DER deve ser coerente com o diagrama de classes (3.2.3)._

### 3.6.3. Modelo Relacional e Modelo Físico (sprints 2 e 4)

_Posicione aqui os diagramas de modelos relacionais do banco de dados, apresentando todos os esquemas de tabelas e suas relações. Inclua as migrations DDL numeradas e reproduzíveis (`CREATE TABLE`, `CREATE INDEX`, constraints `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`). Utilize texto para complementar suas explicações quando necessário._

### 3.6.4. Consultas SQL e lógica proposicional (sprint 2)

_posicione aqui uma lista de consultas SQL compostas, realizadas pelo back-end da aplicação web, com sua respectiva lógica proposicional, descrita conforme template abaixo. Lembre-se que para usar LaTeX em markdown, basta você colocar as expressões entre $ ou $$_

_Template de SQL + lógica proposicional_
#1 | ---
--- | ---
**Expressão SQL** | SELECT \* FROM suppliers WHERE (state = 'California' AND supplier_id <> 900) OR (supplier_id = 100);
**Proposições lógicas** | $A$: O estado é 'California' (state = 'California') <br> $B$: O ID do fornecedor não é 900 (supplier_id ≠ 900) <br> $C$: O ID do fornecedor é 100 (supplier_id = 100)
**Expressão lógica proposicional** | $(A \land B) \lor C$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$(A \land B)$</th> <th>$(A \land B) \lor C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table>

_Dica: edite a tabela verdade fora do markdown, para ter melhor controle_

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

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023 <br>
SOBRENOME, Nome. Título do site. Disponível em: link do site. Acesso em: Dia Mês Ano

Alisson, E. (2025, 23 de novembro). Expandir o cultivo de cana, milho e soja em terras degradadas pode triplicar produção de bioenergia no Brasil. Um Só Planeta. https://umsoplaneta.globo.com/clima/noticia/2025/11/23/expandir-o-cultivo-de-cana-milho-e-soja-em-terras-degradadas-pode-triplicar-producao-de-bioenergia-no-brasil.ghtml

Basso, E. (2025, 1 de novembro). Raízen aprova reorganização bilionária para consolidar operações de bioenergia. Times Brasil. https://timesbrasil.com.br/empresas-e-negocios/raizen-aprova-reorganizacao-bilionaria-para-consolidar-operacoes-de-bioenergia/

Cruz, D. M. (s.d.). Crescem as opções de mercado para a eletricidade feita a partir da cana. Fenasucro. https://www.fenasucro.com.br/pt-br/blog/bioenergia/crescem-as-opcoes-de-mercado-para-a-eletricidade-feita-a-partir-.html

g1. (2025, 16 de agosto). Indústrias do setor de bioenergia faturaram R$ 37,1 bilhões em 2024 no interior de SP, aponta estudo inédito. G1. https://g1.globo.com/sp/ribeirao-preto-franca/estacao-agro/noticia/2025/08/16/industrias-do-setor-de-bioenergia-faturaram-r-371-bilhoes-em-2024-no-interior-de-sp-aponta-estudo-inedito.ghtml

g1. (2026, 31 de março). Etanol ajuda Brasil a conter alta do petróleo em meio à guerra com o Irã. G1. https://g1.globo.com/economia/agronegocios/noticia/2026/03/31/etanol-ajuda-brasil-a-conter-impacto-da-alta-do-petroleo-em-meio-a-guerra-com-o-ira.ghtml

# <a name="c9"></a>Anexos

_Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)_
