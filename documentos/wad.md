<img src="assets/logointeli.png">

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

&emsp;Foi identificado, no contexto da Atvos, que a gestão de parceiros de terras e fornecedores de cana-de-açúcar ainda é impactada pela dispersão de dados em planilhas e controles manuais. Como consequência, foram observadas inconsistências cadastrais, duplicidades de registros e perda de histórico de interações. Também foi constatado que a ausência de uma base única dificulta a rastreabilidade das decisões e reduz a agilidade operacional das áreas responsáveis pelo relacionamento.

&emsp;Concluiu-se, portanto, que o problema central está na inexistência de uma governança informacional integrada, capaz de sustentar análises confiáveis e decisões de negócio em tempo oportuno. Sem padronização, informações estratégicas passam a ser mantidas por áreas distintas, o que amplia o risco de retrabalho e compromete a continuidade das relações comerciais.

&emsp;Como resposta, foi proposta uma aplicação web para centralização de dados de parceiros e fornecedores, com armazenamento estruturado, controle de acesso por perfil e registro do histórico de interações. A solução foi concebida para apoiar o ciclo completo de consulta, cadastro e atualização de informações, com visualização em dashboards específicos por tipo de relacionamento.

&emsp;A criação de valor foi definida em três frentes: confiabilidade dos dados (fonte única de verdade), eficiência operacional (redução de tempo de busca e consolidação) e suporte à decisão (visão histórica e consolidada dos relacionamentos). Espera-se, com isso, que a gestão evolua de um modelo reativo para um modelo orientado por dados, com maior previsibilidade e qualidade na tomada de decisão.

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

&emsp;O modelo das 5 Forças de Porter foi utilizado para analisar os fatores externos pelos quais a competitividade no setor de bioenergia é influenciada. A aplicação dessa ferramenta à Atvos é considerada relevante para fundamentar decisões estratégicas voltadas ao crescimento e à sustentabilidade do negócio.
<div align="center">
  <sub>Imagem 1 - Infográfico 5 Forças de Porter - ATVOS</sub>
  <img src="assets/Infográfico 5 Forças de Porters.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

#### Ameaça de novos entrantes - Intensidade Média.

&emsp;Observou-se que o setor de bioenergia faturou R$ 37,1 bilhões em 2024. No entanto, embora a atratividade do mercado seja ampliada pelo faturamento elevado, barreiras relevantes foram identificadas, como o alto custo da folha salarial, que totalizou R$ 4,1 bilhões no interior de São Paulo (G1, 2025). Dessa forma, concluiu-se que o ingresso de novos competidores é limitado pela necessidade de capital inicial significativo para viabilizar operações competitivas.

#### Poder de barganha dos fornecedores: Média.

&emsp;Constatou-se um vasto potencial territorial para a expansão do cultivo de insumos. A produção nacional de bioenergia poderia ser dobrada mediante a utilização de áreas de pastagem degradada (Alisson, 2025). Nesse cenário, o poder de barganha dos proprietários de terras de alta qualidade é reduzido à medida que novas áreas se tornam disponíveis para cultivo próprio das indústrias. Em contrapartida, foi atribuído aumento de poder aos fornecedores de tecnologia agrícola, dada a crescente demanda por soluções que permitam a incorporação desses novos territórios produtivos.

#### Poder de barganha dos clientes: Média/Baixa.

&emsp;Nos principais clientes do setor, são incluídos postos de combustível, indústrias e empresas com alta demanda energética. Pela expansão do alcance da bioenergia, principalmente dos derivados da cana-de-açúcar, a base de consumidores para múltiplos setores é ampliada (Cruz, 2025). Porém, por alguns grandes clientes, como a Raízen (Basso, 2025), já possuir produção própria de matéria-prima, a dependência externa é reduzida e, consequentemente, o poder de barganha dos fornecedores do setor também é reduzido.

#### Ameaça de produtos substitutos: Baixa.

&emsp;O biocombustível é consolidado como principal substituto dos combustíveis fósseis. Atualmente, o mercado de fósseis é impactado por instabilidades geopolíticas, como conflitos no Oriente Médio, pelas quais a busca por alternativas energéticas é impulsionada. Ao desempenho do etanol brasileiro foi atribuído papel relevante na contenção dos efeitos da crise energética (Savarese, 2026), o que reduz a ameaça de substituição ao setor de bioenergia.

#### Rivalidade entre concorrentes: Alta.

&emsp;O crescimento do mercado é acompanhado pela atração de investimentos e pelo aumento da disputa entre empresas já estabelecidas. A esse cenário, são somados os altos custos operacionais e a busca constante por ganhos de escala, produtividade e eficiência logística (Savarese, 2026; Basso, 2025). Portanto, previu-se a manutenção de uma forte concorrência pautada por altos custos operacionais.

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

&emsp;A análise SWOT é uma ferramenta pela qual o entendimento de um negócio ou projeto é facilitado por meio de quatro aspectos essenciais:

Strengths (Forças): diferenciais e pontos fortes do negócio.
Weaknesses (Fraquezas): o que pode ser melhorado e desafios internos.
Opportunities (Oportunidades): fatores externos que podem impulsionar o crescimento.
Threats (Ameaças): riscos e fatores que podem prejudicar a operação.

<div align="center">
  <sub>Imagem 2 - Análise SWOT - ATVOS</sub>
  <img src="assets/swot.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>

</div>

&emsp;Na imagem, é apresentada uma Matriz SWOT da empresa ATVOS, baseada nesses princípios. Pela matriz, é mostrado como a organização se posiciona diante dos principais fatores internos e externos identificados, permitindo uma visão clara de suas condições atuais e dos desafios do mercado.

### 2.1.3. Solução (sprints 1 a 5)

1. Problema Identificado

&emsp;O modelo atual de armazenamento de dados da Atvos é baseado em planilhas dispersas, o que compromete a organização das informações e dificulta sua visualização e interpretação de forma consolidada. Por essa fragmentação, a tomada de decisões ágil é impedida e o risco de inconsistências nos dados de parceiros e fornecedores é aumentado.

2. Dados Disponíveis

&emsp;Não se aplica.

3. Solução Proposta

&emsp;É proposta uma plataforma web centralizada, composta por dois dashboards principais destinados à visualização de dados de parceiros e fornecedores. Pela plataforma, o cadastro, a edição e a consulta de registros poderão ser realizados por usuários administradores de forma livre e estruturada. Os dados cadastrados poderão ser acessados por meio de mecanismo de busca integrado, garantindo navegabilidade eficiente entre os registros.

4. Forma de Utilização da Solução

&emsp;O acesso à plataforma será realizado por meio de autenticação via tela de login, com credenciais previamente cadastradas. Após o acesso, o registro de informações sobre parceiros e fornecedores poderá ser realizado pelo usuário, bem como sua visualização nos dashboards correspondentes e sua consulta por meio do mecanismo de busca disponível na interface. O cadastro de novos registros também será realizável diretamente pela plataforma.

5. Benefícios Esperados

&emsp;Espera-se que a solução proporcione à Atvos maior controle sobre seus dados operacionais, possibilitando a centralização, manipulação e visualização das informações em um único ambiente digital, de forma clara, organizada e intuitiva. Pela redução da dispersão de dados, contribuição direta deverá ser gerada para a eficiência dos processos internos e para a confiabilidade das informações utilizadas na tomada de decisão.

6. Critérios de Sucesso e Forma de Avaliação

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

&emsp;As personas são perfis fictícios baseados em usuários reais, criados para identificar necessidades, dores e objetivos dos usuários. Sua aplicação neste projeto foi utilizada para orientar o desenvolvimento da plataforma, garantindo uma solução alinhada às rotinas operacionais e gerenciais da empresa.

<div align="center">
  <sub>Imagem 5 - Persona Coordenador de Fornecedores - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Fornecedores.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

<div align="center">
  <sub>Imagem 6 - Persona Coordenador de Parceiros - ATVOS</sub>
  <img src="assets/Persona_Coordenador_Parceiros.png">
  <br>
  <sub>Fonte: Elaboração própria (2026).</sub>
</div>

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

 
&emsp;O minimundo fundamenta-se na operação da Atvos no setor de bioenergia, especificamente na gestão de parcerias e fornecimento de cana-de-açúcar, envolvendo aproximadamente 5.000 parceiros rurais e fornecedores de matéria-prima. As principais entidades são: usuários internos (três perfis operacionais), parceiros (proprietários rurais com dados únicos e responsável ativo), fornecedores (fornecedores de cana e insumos), interações (registros de comunicação) e aprovações (validações gerenciais). As regras de negócio garantem auditoria imutável em todas as alterações, responsável ativo obrigatório para cada entidade, aprovações gerenciais para operações críticas e histórico completo para rastreabilidade._
&emsp;Os requisitos funcionais foram definidos a partir do minimundo levantado no Workshop do Parceiro, do TAPI e dos atores mapeados nas personas (Coordenador de Parceiros, Coordenador de Fornecedores e Gerente de Operações). A lista foi ordenada por prioridade e por fluxo central de operação, de forma objetiva e verificável.

<div align="center">
<sub>Tabela 1 - Requisitos Funcionais do Projeto</sub>

| ID    | Descrição                                                                | Prioridade | Status    |
|-------|--------------------------------------------------------------------------|------------|-----------|
| RF001 | O sistema deve autenticar usuários por e-mail e senha.                  | Alta       | Planejado |
| RF002 | O sistema deve autorizar funcionalidades por perfil de acesso (RBAC).   | Alta       | Planejado |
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
| RF014 | O sistema deve gerar relatórios filtráveis e exportáveis (PDF/Excel).   | Média      | Planejado |
| RF015 | O sistema deve notificar o solicitante após decisão de aprovação.        | Baixa      | Planejado |

<sub>Fonte: Elaboração própria (2026).</sub>

&emsp;A lista de Requisitos Funcionais foi ordenada por prioridade e pelo fluxo central de operação mapeado no minimundo. Cada RF será rastreado até suas Regras de Negócio correspondentes e aos casos de uso para garantir cobertura de implementação e validação. Prioridades e critérios de aceite poderão ser refinados nas sprints subsequentes conforme feedback do parceiro e resultados das revisões técnicas.

</div>

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

&emsp;As regras de negócio foram descritas em formato implementável e testável, com correspondência explícita aos requisitos funcionais regulados, permitindo derivação direta de casos de teste automatizados a partir da Sprint 3.

| ID   | Descrição                                                                             | RF associado             |
|------|----------------------------------------------------------------------------------------|--------------------------|
| RN01 | Apenas usuários ativos e aprovados podem autenticar no sistema.                       | RF001, RF004             |
| RN02 | Senha informada no login deve corresponder ao hash persistido do usuário.             | RF001                    |
| RN03 | Cada ação protegida deve validar perfil antes da execução (RBAC obrigatório).         | RF002                    |
| RN04 | Novo usuário deve iniciar com status "pendente" até decisão de aprovação.            | RF003, RF004             |
| RN05 | Apenas perfil de gerente pode aprovar/reprovar usuário pendente.                      | RF004                    |
| RN06 | Cadastro de parceiro/fornecedor deve conter CPF/CNPJ único no tipo de entidade.       | RF005, RF006             |
| RN07 | Todo parceiro/fornecedor deve possuir responsável ativo associado no cadastro.         | RF005, RF006, RF008      |
| RN08 | Exclusão de parceiro/fornecedor é permitida somente aos perfis autorizados.           | RF009                    |
| RN09 | Toda interação deve ser vinculada a entidade válida e ao usuário autor.               | RF010                    |
| RN10 | Toda alteração de cadastro deve gerar trilha de auditoria imutável.                   | RF011                    |
| RN11 | Alterações críticas só podem ser efetivadas após aprovação gerencial.                 | RF013                    |
| RN12 | Decisão de aprovação/reprovação deve registrar decisor, data/hora e justificativa.    | RF004, RF013             |
| RN13 | Dashboard e relatórios devem considerar somente dados válidos e não excluídos.        | RF012, RF014             |
| RN14 | Notificação ao solicitante deve ser enviada após decisão no fluxo de aprovação.       | RF015                    |

<sub>Fonte: Elaboração própria (2026).</sub>

&emsp;Com essa estrutura, cada RN pode ser convertido em ao menos um teste automatizado de service ou endpoint, garantindo rastreabilidade entre especificação, implementação e validação.

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

&emsp;Foram definidos requisitos não funcionais alinhados ao minimundo e às prioridades do parceiro, agrupados segundo os oito eixos da ISO/IEC 25010. Cada eixo contém métricas verificáveis que servirão como critérios de aceite técnico e base para os testes de validação durante as sprints.

| Eixo                     | ID RNF      | Requisito                                                                                                                                    | Métrica / Critério verificável                                                                                                            | Evidência esperada                           |
|--------------------------|-------------|-----------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------|
| USAB — Usabilidade       | RNF-USAB-01 | Fluxo principal (login → busca → visualização de registro) deve ser executável sem apoio externo.                                           | Pelo menos 90% dos usuários de teste devem concluir 3 tarefas-chave em até 3 minutos; SUS global >= 75.                               | Relatório de teste de usabilidade e SUS      |
| CONF — Confiabilidade    | RNF-CONF-01 | Operações críticas devem manter consistência após falha de aplicação.                                                                        | 0 perda de dados em teste de reinício inesperado; 100% das transações de cadastro/interação confirmadas com commit atômico.           | Testes de integração e logs de transação     |
| DES — Desempenho         | RNF-DES-01  | Endpoints de leitura centrais devem responder com baixa latência.                                                                            | p95 < 300 ms para listagem com até 100 registros e p95 < 600 ms para dashboard com base de homologação.                                | Relatório de benchmark local                 |
| SUP — Suportabilidade    | RNF-SUP-01  | O código deve permitir evolução incremental por sprint com baixo acoplamento.                                                                | Alteração de uma regra de negócio prioritária realizada em <= 4 horas, com cobertura de teste atualizada e sem regressão crítica.      | Histórico de PR e execução de testes         |
| SEG — Segurança          | RNF-SEG-01  | Acesso deve ser protegido por autenticação, autorização e armazenamento seguro de credenciais.                                               | 100% das rotas protegidas retornando 401/403 sem credencial/perfil válido; 0 senha em texto plano no banco.                            | Testes automatizados de autorização          |
| CAP — Capacidade         | RNF-CAP-01  | O sistema deve manter estabilidade com crescimento da base de dados do minimundo do parceiro.                                                | Operação estável com 5.000 parceiros/fornecedores e 50.000 interações, mantendo taxa de erro < 1% em consultas críticas.              | Teste de carga controlado                    |
| REST — Restrições Design | RNF-REST-01 | A solução deve respeitar as restrições tecnológicas definidas para o projeto acadêmico e para o MVP do parceiro.                            | 100% aderência à stack definida (frontend web + API Node/Express + SQLite) e 0 dependência obrigatória de API externa no fluxo central. | Revisão técnica da arquitetura               |
| ORG — Organizacionais    | RNF-ORG-01  | A entrega deve atender critérios acadêmicos e de aceite interno do parceiro.                                                                 | 100% dos artefatos obrigatórios entregues por sprint (WAD, backlog, protótipo, MVP, testes e apresentação) com checklist do grupo.    | Checklist de entrega do sprint               |

<sub>Fonte: Elaboração própria (2026).</sub>

#### Justificativas de derivação dos RNFs por eixo ISO/IEC 25010:

**RNF-USAB-01 (Usabilidade):** Foi derivado da necessidade identificada na Atvos de permitir que coordenadores operacionais (personas Ricardo e Juliana) realizem consultas e cadastros sem necessidade de treinamento extenso ou documentação externa. O fluxo principal login → busca → visualização deve ser tornado intuitivo pois esses usuários interagem com o sistema diariamente em ambientes operacionais de alta pressão. É conectado ao RF001 (autenticação), RF007 (consulta), e aos critérios de aceite de velocidade operacional (3 minutos para tarefas críticas). SUS ≥75 garante a adoção sustentável.

**RNF-CONF-01 (Confiabilidade):** Foi derivado da criticidade de dados contratuais e de relacionamento para a Atvos. Qualquer perda de informação sobre parceiros ou interações é comprometida quando não há histórico comercial e compliance regulatório garantidos. É conectado ao RF010 (registro de interações), RF011 (auditoria), RN09 (vínculo obrigatório) e RN10 (trilha imutável). O requisito de 0 perda de dados e 100% atomicidade em transações de cadastro foi estabelecido para refletir a importância de integridade para o negócio.

**RNF-DES-01 (Desempenho):** Foi derivado da necessidade da Atvos de consultar bases com centenas de fornecedores em tempo real durante reuniões operacionais e discussões estratégicas com o Gerente (persona Marcelo). Latência acima de 300ms para listagens (RF007) torna-se inaceitável na experiência de usuário em contexto executivo. É conectado ao RF012 (dashboard com KPIs) cuja responsividade é requerida para decisões em tempo real. O limite de 600ms para dashboard foi estabelecido para refletir SLA implícito de operação interna sem contrato formal.

**RNF-SUP-01 (Suportabilidade):** Foi derivado da necessidade de manutenção ágil da solução ao longo de múltiplas sprints (1-5). Alterações frequentes em regras de negócio (RF013, aprovações críticas) devem ser implementadas em ≤4 horas sem que a cobertura de testes seja comprometida. É conectado ao RN11 (fluxo de aprovação) e ao contexto acadêmico de entrega incremental. Baixo acoplamento arquitetural foi assegurado para permitir evolução rápida conforme feedback do parceiro.

**RNF-SEG-01 (Segurança):** Foi derivado da criticidade de acesso controlado em uma solução que manipula dados comerciais sensíveis da Atvos (acordos contratuais, volumes, estratégias de fornecimento). Cada rota protegida deve ser validada para autenticação e autorização (RF001, RF002, RN03) com retorno de 401/403 sem credencial válida. É conectado ao RN02 (senha com hash) e ao padrão de segurança onde nenhuma credencial é armazenada em texto plano.

**RNF-CAP-01 (Capacidade):** Foi derivado do tamanho real do minimundo Atvos: aproximadamente 5.000 parceiros/fornecedores e operação com 50.000 interações acumuladas. O sistema deve ser escalável para suportar esse volume sem que haja degradação de performance ou aumento da taxa de erro. É conectado a RF007 (consultas em base ampla), RF012 (dashboards consolidados) e RN13 (filtros de dados válidos). Taxa de erro <1% em consultas críticas foi estabelecida para garantir confiabilidade operacional.

**RNF-REST-01 (Restrições Design):** Foi derivado das restrições técnicas explícitas do projeto acadêmico (stack obrigatória) e da política de MVP do parceiro (sem dependências externas no fluxo central). É conectado a todas as funcionalidades RF001-RF015 pois qualquer dependência externa comprometeria a portabilidade. 100% aderência a frontend web + Node/Express + SQLite, sem APIs externas para autenticação, pagamento ou consulta de dados foi assegurada para viabilizar deploy local.


**RNF-ORG-01 (Organizacionais):** Foi derivado de critérios de aceite acadêmico (avaliação por professor) e de critérios operacionais específicos do parceiro Atvos (aceitação pela gestão de operações). Todos os artefatos obrigatórios por sprint (WAD, backlog refinado, protótipo/wireframe, MVP funcionando, testes com cobertura, apresentação) devem ser entregues conforme checklist do grupo e aprovação interna da Atvos. A entrega de cada sprint é validada por dois critérios: conformidade com rubrica acadêmica e capacidade de demonstração funcional ao parceiro em reuniões de aceite. É conectado ao objetivo geral de garantir rastreabilidade acadêmica e satisfação operacional do parceiro conforme SLA implícito de entrega incremental.

&emsp;Os RNFs listados foram articulados para prover critérios mensuráveis de qualidade que orientarão o desenvolvimento, os planos de teste e os critérios de aceite do parceiro. As métricas e evidências propostas serão verificadas por meio de testes automatizados, benchmarks controlados e demonstrações de sprint, garantindo que os requisitos de qualidade sejam validados em ambiente de homologação antes do aceite final.

### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

&emsp;A matriz de rastreabilidade consolida a relação biunívoca entre cada Requisito Funcional (RF), suas Regras de Negócio (RN) associadas e os endpoints (rotas) da API que implementam tais funcionalidades. Esta matriz garante cobertura completa: nenhum RF fica sem implementação, nenhuma RN fica desvinculada de um RF e nenhuma rota fica sem especificação clara. A leitura é realizada por linha: cada RF é mapeado às RNs que o regulam (restrições de negócio) e ao(s) endpoint(s) que o implementa(m) com seu método HTTP correspondente.


| RF    | RN associadas      | Endpoint                                                  | Método     |
|-------|--------------------|-----------------------------------------------------------|------------|
| RF001 | RN01, RN02         | `/auth/login`                                             | POST       |
| RF002 | RN03               | `/auth/validate`                                          | GET        |
| RF003 | RN04               | `/usuarios`                                               | POST       |
| RF004 | RN01, RN05, RN12   | `/usuarios/{id}/aprovacao`                               | PATCH      |
| RF005 | RN06, RN07         | `/parceiros`                                              | POST       |
| RF006 | RN06, RN07         | `/fornecedores`                                           | POST       |
| RF007 | RN03, RN13         | `/parceiros` ; `/fornecedores`                           | GET        |
| RF008 | RN07, RN10         | `/parceiros/{id}` ; `/fornecedores/{id}`                 | PUT        |
| RF009 | RN08, RN10         | `/parceiros/{id}` ; `/fornecedores/{id}`                 | DELETE     |
| RF010 | RN09               | `/interacoes`                                             | POST       |
| RF011 | RN10               | `/auditoria` ; `/interacoes/{entidadeId}/historico`      | GET        |
| RF012 | RN13               | `/dashboard/kpis`                                         | GET        |
| RF013 | RN11, RN12         | `/aprovacoes` ; `/aprovacoes/{id}`                       | GET; PATCH |
| RF014 | RN13               | `/relatorios` ; `/relatorios/export`                     | GET; POST  |
| RF015 | RN14               | `/notificacoes`                                           | POST       |

<sub>Fonte: Elaboração própria (2026).</sub>

&emsp;Observações importantes sobre a matriz: (1) Cada RF possui ao menos uma RN associada, garantindo que todas as funcionalidades sejam reguladas por regras de negócio explícitas. (2) Cada endpoint implementa um ou mais RFs, permitindo reutilização de rotas em operações CRUD (Create, Read, Update, Delete). (3) Métodos HTTP foram padronizados conforme convenção RESTful (POST para criação, GET para leitura, PUT/PATCH para atualização, DELETE para exclusão). (4) Esta matriz será validada durante a Sprint 3 quando a implementação dos endpoints iniciar, e mantida atualizada conforme novos RFs ou endpoints forem adicionados nas sprints subsequentes.

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

_Posicione aqui o diagrama de arquitetura da solução, indicando as camadas principais (Controller, Service, Repository, Model) e suas responsabilidades. Atualize sempre que necessário._

### 3.2.2. Diagrama de Casos de Uso (sprint 1)

# Casos de Uso – Sistema de Parceiros e Fornecedores

## UC-01: Autenticar usuário

| Campo | Descrição |
|---|---|
| **Atores** | Gerente de Operações, Coordenador de Parceiros, Coordenador de Fornecedores |
| **Atores secundários** | Serviço de autenticação |
| **Pré-requisitos** | Usuário previamente cadastrado e aprovado; credenciais válidas |
| **Pós-requisitos** | Sessão autenticada iniciada; perfil carregado para autorização |
| **RF relacionados** | RF001, RF002 |

#### Fluxo Principal:
1. Usuário acessa tela de login
2. Sistema exibe campos de e-mail e senha
3. Usuário insere e-mail válido
4. Usuário insere senha
5. Usuário clica em "Entrar"
6. Sistema valida credenciais contra banco (RN01, RN02)
7. Sistema verifica status de aprovação do usuário
8. Sistema gera sessão/JWT e carrega perfil de acesso
9. Sistema redireciona para página inicial conforme perfil (RF002 — RBAC)
10. Sessão autenticada iniciada com sucesso

#### Fluxo Alternativo - Credenciais Inválidas:
1-5. [Igual ao fluxo principal]
6. Sistema valida credenciais e falha em validação de hash
7. Sistema exibe mensagem genérica: "E-mail ou senha inválidos"
8. Sistema **não** informa qual campo está errado (segurança — RN02)
9. Usuário permanece em tela de login
10. Usuário pode tentar novamente

#### Fluxo Alternativo - Usuário Não Aprovado:
1-7. [Até validação]
7. Sistema verifica status e encontra status "pendente" ou "reprovado"
8. Sistema exibe mensagem: "Sua conta não foi aprovada para acesso."
9. Sistema oferece opção de contatar administrador
10. Usuário não consegue autenticar

## UC-02: Gerenciar usuários

| Campo | Descrição |
|---|---|
| **Atores** | Gerente de Operações |
| **Atores secundários** | Serviço de usuários |
| **Pré-requisitos** | Gerente autenticado e autorizado |
| **Pós-requisitos** | Usuário cadastrado e/ou aprovado/reprovado com registro de decisão |
| **RF relacionados** | RF003, RF004, RF015 |

#### Fluxo Principal - Cadastrar Novo Usuário:
1. Gerente acessa seção de gerenciamento de usuários
2. Sistema valida perfil gerente (RN03 — RBAC)
3. Gerente clica em "Novo Usuário"
4. Sistema exibe formulário com campos: nome, e-mail, telefone, perfil (Coordenador Parceiros, Coordenador Fornecedores, Gerente)
5. Gerente preenche todos os campos obrigatórios
6. Gerente clica em "Criar"
7. Sistema valida unicidade do e-mail
8. Sistema cria usuário com status "pendente" (RN04) e gera senha temporária
9. Sistema envia convite por e-mail com credenciais temporárias (RF015)
10. Sistema exibe mensagem de sucesso
11. Novo usuário aparece em fila de aprovação pendente

#### Fluxo Principal - Aprovar/Reprovar Usuário:
1. Gerente acessa fila de usuários pendentes
2. Sistema lista usuários com status "pendente" (RN04)
3. Gerente seleciona um usuário pendente
4. Sistema exibe perfil com dados e opções: "Aprovar" ou "Reprovar"
5. Gerente clica em "Aprovar" (ou "Reprovar")
6. Sistema exibe campo opcional para justificativa (RN12)
7. Gerente (opcionalmente) insere justificativa
8. Gerente confirma
9. Sistema registra decisor, data/hora e justificativa (RN12)
10. Sistema gera trilha de auditoria imutável (RN10)
11. Sistema envia notificação ao solicitante (RF015, RN14)
12. Status do usuário muda para "aprovado" ou "reprovado"

#### Fluxo Alternativo - E-mail Duplicado:
1-6. [Até validação]
7. Sistema detecta e-mail já existente
8. Sistema exibe aviso: "Este e-mail já está cadastrado"
9. Gerente pode editar o e-mail ou cancelar
10. Operação interrompida até correção

#### Fluxo Alternativo - Gerente sem Autorização:
1. Usuário não gerente tenta acessar gerenciamento de usuários
2. Sistema valida perfil (RN03)
3. Sistema retorna 403 Forbidden
4. Sistema exibe mensagem: "Acesso negado. Apenas Gerentes podem gerenciar usuários."
5. Usuário redirecionado para página inicial

## UC-03: Manter cadastro de parceiros/fornecedores

| Campo | Descrição |
|---|---|
| **Atores** | Coordenadores, Gerente de Operações |
| **Atores secundários** | Serviço de cadastro, serviço de validação de documentos |
| **Pré-requisitos** | Usuário autenticado; responsável ativo disponível |
| **Pós-requisitos** | Registro criado/alterado/excluído conforme permissão; auditoria atualizada |
| **RF relacionados** | RF005, RF006, RF008, RF009, RF011 |

#### Fluxo Principal - Criar Novo Parceiro/Fornecedor:
1. Coordenador acessa seção de cadastros (Parceiros ou Fornecedores)
2. Sistema valida perfil (RN03)
3. Coordenador clica em "Novo Parceiro" ou "Novo Fornecedor"
4. Sistema exibe formulário com campos obrigatórios: nome, CPF/CNPJ, contato, localização, responsável ativo
5. Coordenador preenche todos os campos obrigatórios
6. Sistema valida formatação e unicidade de CPF/CNPJ (RN06)
7. Coordenador seleciona responsável ativo da lista (RN07)
8. Coordenador clica em "Salvar"
9. Sistema inicia transação (ACID — RN10)
10. Sistema cria registro com status "ativo"
11. Sistema gera trilha de auditoria com usuário, data/hora e dados (RN10)
12. Sistema confirma transação
13. Sistema exibe mensagem: "[Tipo] cadastrado com sucesso"
14. Novo registro aparece em listagens

#### Fluxo Principal - Editar Registro:
1. Coordenador acessa listagem de Parceiros ou Fornecedores
2. Coordenador seleciona registro existente
3. Sistema exibe formulário pré-preenchido com dados atuais
4. Coordenador altera campo(s) desejado(s)
5. Coordenador clica em "Salvar Alterações"
6. Sistema valida dados novos (CPF/CNPJ ainda único — RN06)
7. **Se alteração é crítica** (ex: mudança de responsável, exclusão lógica): sistema cria solicitação de aprovação (RF013) e exibe "Aguardando aprovação gerencial"
8. **Se alteração é não-crítica**: sistema aplica mudança imediatamente
9. Sistema gera trilha de auditoria com antes/depois (RN10)
10. Sistema exibe confirmação

#### Fluxo Principal - Excluir Registro:
1. Coordenador seleciona registro
2. Coordenador clica em "Excluir"
3. Sistema valida permissão do perfil (RN08 — apenas Gerente ou Coordenador autorizado pode excluir)
4. Sistema exibe confirmação: "Esta ação não pode ser desfeita"
5. Coordenador confirma
6. Sistema marca registro como deletado (soft delete) em vez de remover fisicamente
7. Sistema gera trilha de auditoria (RN10)
8. Sistema oculta registro de listagens (RN13)
9. Sistema exibe mensagem de sucesso

#### Fluxo Alternativo - CPF/CNPJ Duplicado:
1-6. [Até validação]
6. Sistema detecta CPF/CNPJ já existente
7. Sistema exibe alerta: "Este CPF/CNPJ já está cadastrado (Duplicidade bloqueada)"
8. Sistema oferece opção de "Ver Registro Existente" ou "Cancelar"
9. Operação bloqueada

#### Fluxo Alternativo - Responsável Ativo Não Disponível:
1-7. [Até seleção de responsável]
7. Coordenador tenta salvar sem responsável ativo
8. Sistema valida e retorna erro (RN07)
9. Sistema exibe mensagem: "Responsável ativo é obrigatório. Nenhum responsável disponível."
10. Coordenador deve criar/aprovar responsável antes de prosseguir

## UC-04: Consultar base de parceiros/fornecedores

| Campo | Descrição |
|---|---|
| **Atores** | Coordenadores, Gerente de Operações |
| **Atores secundários** | Serviço de consulta |
| **Pré-requisitos** | Usuário autenticado |
| **Pós-requisitos** | Lista filtrada e detalhamento exibidos conforme permissões |
| **RF relacionados** | RF007 |

#### Fluxo Principal - Buscar e Listar:
1. Coordenador/Gerente acessa seção de Parceiros ou Fornecedores
2. Sistema valida autenticação (RN01, RF001)
3. Sistema exibe listagem padrão de registros (primeiros 20, ordenado por data)
4. Usuário insere termo de busca (por nome ou CPF/CNPJ)
5. Usuário clica em "Buscar" ou pressiona Enter
6. Sistema filtra registros com termo (RN13 — apenas dados não excluídos)
7. Sistema executa query com p95 <300ms (RNF-DES-01)
8. Sistema exibe resultados em tabela com colunas: nome, CPF/CNPJ, responsável, status, data cadastro
9. Sistema exibe número total de resultados
10. Se nenhum resultado encontrado, Sistema exibe: "Nenhum resultado encontrado"

#### Fluxo Principal - Visualizar Detalhes:
1. Usuário clica em um registro na listagem
2. Sistema exibe tela de visualização com todos os dados: cadastrais, responsável, data cadastro, histórico de interações
3. Sistema valida permissão do usuário para visualizar este registro (RN03 — alguns dados podem ser restritos por perfil)
4. Sistema exibe botões de ação conforme perfil: Editar, Excluir, Registrar Interação (UC-05), Ver Histórico (UC-05)
5. Usuário pode voltar à listagem ou executar ação

#### Fluxo Principal - Aplicar Filtros Avançados:
1. Usuário clica em "Filtros Avançados"
2. Sistema exibe painel com opções: data cadastro, responsável, status, região
3. Usuário seleciona filtros desejados
4. Usuário clica em "Aplicar"
5. Sistema aplica todos os filtros combinados (AND logic)
6. Sistema executa query otimizada (RNF-DES-01 — p95 <300ms para ≤100 registros)
7. Sistema exibe resultados filtrados

#### Fluxo Alternativo - Acesso Negado:
1. Usuário com perfil "viewer" tenta acessar dados sensíveis
2. Sistema valida RN03 (RBAC)
3. Sistema retorna 403 Forbidden
4. Sistema exibe mensagem: "Seu perfil não tem permissão para este dado"

#### Fluxo Alternativo - Listagem Vazia:
1-7. [Após filtro ou busca]
7. Sistema não encontra resultados
9. Sistema exibe: "Nenhum parceiro/fornecedor encontrado com estes critérios"
10. Usuário pode limpar filtros e tentar novamente

## UC-05: Registrar interação

| Campo | Descrição |
|---|---|
| **Atores** | Coordenadores, Gerente de Operações |
| **Atores secundários** | Serviço de interações |
| **Pré-requisitos** | Entidade parceira/fornecedora existente e ativa |
| **Pós-requisitos** | Interação registrada e vinculada ao autor; trilha histórica atualizada |
| **RF relacionados** | RF010, RF011 |

#### Fluxo Principal - Registrar Encontro/Interação:
1. Coordenador visualiza registro de Parceiro/Fornecedor (UC-04)
2. Coordenador clica em "Registrar Interação" ou "Novo Encontro"
3. Sistema exibe formulário com campos: data do encontro, tipo (reunião, visita, telefonema, e-mail), descrição/observações, responsável autor (pré-preenchido com usuário logado)
4. Coordenador preenche todos os campos (data, tipo, descrição)
5. Coordenador clica em "Salvar Interação"
6. Sistema valida obrigatoriedade de vínculo com entidade (RN09 — interação deve estar vinculada a parceiro/fornecedor válido)
7. Sistema cria registro de interação com timestamp
8. Sistema gera trilha de auditoria imutável (RN10)
9. Sistema vincula automaticamente ao autor logado (RN09)
10. Sistema atualiza histórico do parceiro/fornecedor
11. Sistema exibe mensagem: "Interação registrada com sucesso"
12. Coordenador pode visualizar interação imediatamente no histórico da entidade

#### Fluxo Principal - Visualizar Histórico de Interações:
1. Coordenador seleciona Parceiro/Fornecedor
2. Sistema exibe seção "Histórico de Interações"
3. Sistema lista todas as interações vinculadas a este registro, ordenadas por data descrescente (RF011, RN10)
4. Para cada interação, Sistema exibe: data, tipo, descrição, autor, data de registro
5. Usuário pode filtrar por período (data início — data fim)
6. Usuário pode filtrar por tipo de interação
7. Sistema executa filtro (RN13 — apenas dados não excluídos)
8. Sistema exibe resultados filtrados

#### Fluxo Alternativo - Entidade Inativa:
1-6. [Até validação]
6. Sistema detecta que parceiro/fornecedor está com status "inativo" ou "deletado"
7. Sistema exibe aviso: "Esta entidade está inativa. Interações não podem ser registradas."
8. Sistema oferece opção de reativar a entidade (se perfil permissão for Gerente)
9. Operação bloqueada até reativação

#### Fluxo Alternativo - Campos Incompletos:
1-5. [Até validação]
5. Coordenador tenta salvar sem preencher campos obrigatórios
6. Sistema valida e exibe erros por campo: "Data é obrigatória", "Tipo de interação é obrigatório", etc.
7. Operação bloqueada até correção
8. Usuário completa campos e retenta

## UC-06: Aprovar alterações críticas

| Campo | Descrição |
|---|---|
| **Atores** | Gerente de Operações |
| **Atores secundários** | Serviço de aprovações, serviço de notificações |
| **Pré-requisitos** | Solicitação pendente existente; gerente autenticado |
| **Pós-requisitos** | Solicitação aprovada/reprovada; solicitante notificado |
| **RF relacionados** | RF013, RF015 |

#### Fluxo Principal - Aprovar Solicitação:
1. Gerente acessa seção "Aprovações Pendentes"
2. Sistema valida perfil Gerente (RN05, RN03)
3. Sistema lista todas as solicitações com status "pendente" (RN11)
4. Gerente seleciona uma solicitação (ex: mudança de responsável de parceiro)
5. Sistema exibe detalhes: tipo de mudança, dados anterior/novo, solicitante, data da solicitação
6. Gerente revisa comparativo versões (dados antes e depois) (RF013)
7. Gerente clica em "Aprovar"
8. Sistema exibe campo opcional para justificativa (RN12)
9. Gerente (opcionalmente) insere justificativa
10. Gerente confirma
11. Sistema registra decisor, data/hora, justificativa e resultado (RN12)
12. Sistema aplica a mudança no banco de dados (transação ACID — RN10)
13. Sistema gera trilha de auditoria da aprovação (RN10)
14. Sistema envia notificação ao solicitante (RF015, RN14)
15. Status da solicitação muda para "aprovada"
16. Sistema exibe mensagem de sucesso

#### Fluxo Principal - Reprovar Solicitação:
1-9. [Até decisão]
7. Gerente clica em "Reprovar"
8. Sistema exibe campo obrigatório para justificativa (RN12)
9. Gerente insere motivo da rejeição
10. Gerente confirma
11. Sistema registra decisor, data/hora, justificativa (RN12)
12. Sistema gera trilha de auditoria (RN10)
13. **Sistema NÃO aplica a mudança** — registro mantém valores antigos
14. Sistema envia notificação de rejeição ao solicitante (RF015, RN14)
15. Status da solicitação muda para "reprovada"
16. Sistema exibe mensagem de sucesso

#### Fluxo Alternativo - Nenhuma Solicitação Pendente:
1-3. [Até listagem]
3. Sistema não encontra solicitações com status "pendente"
4. Sistema exibe mensagem: "Não há solicitações pendentes de aprovação"
5. Gerente pode voltar ao menu principal

#### Fluxo Alternativo - Gerente sem Autorização:
1. Usuário não-gerente tenta acessar "Aprovações Pendentes"
2. Sistema valida perfil (RN03, RN05)
3. Sistema retorna 403 Forbidden
4. Sistema exibe mensagem: "Apenas Gerentes podem aprovar alterações"
5. Usuário redirecionado

## UC-07: Visualizar dashboard executivo

| Campo | Descrição |
|---|---|
| **Atores** | Gerente de Operações, Coordenadores |
| **Atores secundários** | Serviço de indicadores |
| **Pré-requisitos** | Usuário autenticado |
| **Pós-requisitos** | KPIs exibidos conforme recortes e permissões |
| **RF relacionados** | RF012 |

#### Fluxo Principal - Acessar Dashboard:
1. Usuário faz login (UC-01)
2. Sistema detecta perfil (Gerente ou Coordenador)
3. Sistema redireciona para página inicial com dashboard (RF012)
4. Sistema carrega KPIs em tempo real: total de parceiros/fornecedores, volume entregue vs meta, interações últimos 30 dias, solicitações pendentes
5. Sistema exibe KPIs em cards com cores: verde (meta atingida), amarelo (atenção), vermelho (crítico) (RNF-USAB-01 — feedback visual)
6. Sistema executa queries otimizadas (RNF-DES-01 — p95 <600ms para base de homologação)
7. Dashboard carrega em menos de 3 segundos (RNF-USAB-01)
8. Usuário visualiza visão consolidada da operação

#### Fluxo Principal - Aplicar Filtros no Dashboard:
1. Usuário visualiza dashboard
2. Usuário clica em "Filtros"
3. Sistema exibe opções: região, gerente responsável, período, tipo (parceiros ou fornecedores)
4. Usuário seleciona filtros (ex: região "São Paulo", período "últimos 30 dias")
5. Usuário clica em "Aplicar"
6. Sistema recalcula KPIs com filtros aplicados (RN13 — apenas dados válidos e não excluídos)
7. Sistema atualiza cards com novos valores
8. Usuário visualiza KPIs segmentados conforme seleção
9. Usuário pode salvar este filtro como "favorito"

#### Fluxo Principal - Acessar Detalhes de KPI:
1. Usuário visualiza card de KPI (ex: "Total de Parceiros: 4,800")
2. Usuário clica no card
3. Sistema exibe visão detalhada com break-down: parceiros por região, por responsável, status (ativo/inativo)
4. Usuário pode exportar dados deste detalhamento (RF014)
5. Usuário pode voltar ao dashboard agregado

#### Fluxo Alternativo - Permissão Restrita:
1. Coordenador (não Gerente) tenta visualizar dashboard
2. Sistema valida RN03 (RBAC)
3. Sistema exibe versão reduzida do dashboard com apenas KPIs relevantes ao coordenador (ex: não mostra dados financeiros sensíveis)
4. Alguns filtros podem estar bloqueados (ex: filtrar por outro gerente não permitido)
5. Coordenador visualiza versão filtered conforme perfil

#### Fluxo Alternativo - Carregamento Lento:
1. Sistema inicia carregamento do dashboard
2. Se carregamento ultrapassa 5 segundos (acima de RNF-DES-01)
3. Sistema exibe mensagem: "Carregando dados... Por favor aguarde"
4. Sistema exibe skeleton/placeholder para cards
5. Sistema carrega dados incrementalmente conforme ficam prontos
6. Usuário visualiza dados parciais enquanto mais dados carregam

## UC-08: Gerar relatórios

| Campo | Descrição |
|---|---|
| **Atores** | Gerente de Operações |
| **Atores secundários** | Serviço de relatórios |
| **Pré-requisitos** | Período e filtros informados |
| **Pós-requisitos** | Relatório gerado e exportado em formato selecionado |
| **RF relacionados** | RF014 |

#### Fluxo Principal - Gerar Relatório Operacional:
1. Gerente acessa seção "Relatórios"
2. Sistema valida perfil (RN03 — apenas Gerente pode gerar relatórios)
3. Sistema exibe lista de templates de relatório: Operacional, Contratual, Performance
4. Gerente seleciona template "Operacional"
5. Sistema exibe formulário com filtros: período (data início — data fim), região, gerente responsável, tipo de entidade (parceiros/fornecedores/ambos)
6. Gerente preenche período (ex: "01/01/2026 a 30/04/2026")
7. Gerente seleciona região (ex: "São Paulo")
8. Gerente clica em "Gerar Relatório"
9. Sistema executa query consolidada com filtros (RN13 — apenas dados válidos e não excluídos)
10. Sistema calcula métricas: quantidade de registros, volume total, interações por responsável, metas vs. cumprimento
11. Sistema formata relatório com dados, tabelas, gráficos
12. Sistema registra geração do relatório em trilha (data/hora/usuário) (RN10, RF014)
13. Sistema exibe preview do relatório em tela
14. Gerente visualiza conteúdo

#### Fluxo Principal - Exportar Relatório:
1-14. [Até preview]
14. Gerente clica em "Exportar"
15. Sistema exibe opções de formato: PDF, Excel
16. Gerente seleciona formato (ex: "PDF")
17. Sistema renderiza relatório no formato selecionado
18. Sistema gera arquivo com nome: "Relatorio_Operacional_SP_Jan2026.pdf"
19. Sistema inicia download do arquivo para computador do gerente
20. Sistema exibe mensagem: "Relatório exportado com sucesso"
21. Gerente pode abrir arquivo localmente ou enviá-lo para terceiros

#### Fluxo Principal - Agendar Relatório Recorrente:
1-8. [Até filtros preenchidos]
8. Gerente clica em "Agendar Recorrência" (antes de gerar)
9. Sistema exibe opções: Semanal, Mensal, Trimestral
10. Gerente seleciona "Mensal"
11. Gerente insere e-mail de destino (pode ser diferente do gerente logado)
12. Gerente clica em "Agendar"
13. Sistema cria agendamento recorrente (primeiro relatório gerado imediatamente, próximos no primeiro dia do mês)
14. Sistema envia notificação de confirmação ao e-mail informado

#### Fluxo Alternativo - Período Inválido:
1-8. [Até geração]
8. Gerente especifica período onde data final < data inicial
9. Sistema valida datas e retorna erro: "Data final não pode ser anterior à data inicial"
10. Operação bloqueada
11. Gerente corrige datas e retenta

#### Fluxo Alternativo - Nenhum Dado para o Período:
1-11. [Até cálculo de métricas]
11. Sistema não encontra registros para combinação de filtros (ex: região X no período especificado tem 0 registros)
12. Sistema exibe aviso: "Nenhum dado encontrado para os filtros especificados"
13. Sistema oferece opção de modificar filtros
14. Gerente pode expandir período ou remover filtro de região

### Diagrama de casos de uso (include e extend)

```mermaid
graph TB
  subgraph Atores["👤 Atores"]
    A1["Coordenador de Parceiros"]
    A2["Coordenador de Fornecedores"]
    A3["Gerente de Operações"]
  end

  subgraph CasosDeUso["Casos de Uso do Sistema"]
    UC1["(UC-01)<br/>Autenticar usuário"]
    UC2["(UC-02)<br/>Gerenciar usuários"]
    UC3["(UC-03)<br/>Manter cadastro"]
    UC4["(UC-04)<br/>Consultar base"]
    UC5["(UC-05)<br/>Registrar interação"]
    UC6["(UC-06)<br/>Aprovar alterações"]
    UC7["(UC-07)<br/>Visualizar dashboard"]
    UC8["(UC-08)<br/>Gerar relatórios"]
  end

  subgraph Includes["&lt;&lt;include&gt;&gt;"]
    INC1["Validar perfil<br/>RBAC"]
    INC2["Registrar<br/>auditoria"]
    INC3["Notificar<br/>solicitante"]
  end

  A1 -->|usa| UC1
  A1 -->|usa| UC3
  A1 -->|usa| UC4
  A1 -->|usa| UC5
  A1 -->|usa| UC7

  A2 -->|usa| UC1
  A2 -->|usa| UC3
  A2 -->|usa| UC4
  A2 -->|usa| UC5
  A2 -->|usa| UC7

  A3 -->|usa| UC1
  A3 -->|usa| UC2
  A3 -->|usa| UC3
  A3 -->|usa| UC4
  A3 -->|usa| UC6
  A3 -->|usa| UC7
  A3 -->|usa| UC8

  UC2 -->|&lt;&lt;include&gt;&gt;| INC1
  UC3 -->|&lt;&lt;include&gt;&gt;| INC1
  UC3 -->|&lt;&lt;include&gt;&gt;| INC2
  UC5 -->|&lt;&lt;include&gt;&gt;| INC2
  UC6 -->|&lt;&lt;include&gt;&gt;| INC3
  UC3 -->|&lt;&lt;extend&gt;&gt;| UC6

  style UC1 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC2 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC3 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC4 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC5 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC6 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC7 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style UC8 fill:#e1f5ff,stroke:#01579b,stroke-width:2px
  style INC1 fill:#f0f4c3,stroke:#827717,stroke-width:2px
  style INC2 fill:#f0f4c3,stroke:#827717,stroke-width:2px
  style INC3 fill:#f0f4c3,stroke:#827717,stroke-width:2px
```

<sub>Fonte: Elaboração própria (2026).</sub>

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

_Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)_
