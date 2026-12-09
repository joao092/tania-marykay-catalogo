CENTRO UNIVERSITÁRIO SALESIANO DE SÃO PAULO UNISAL

ENGENHARIA DA COMPUTAÇÃO (EAD)

Projeto Integrador VII – Website Institucional e Catálogo de Produtos para Consultora de Beleza e Bem-Estar Mary Kay

João Gabriel Correa Cotta

2026

**SUMÁRIO**

**ETAPA A1 – PROJETO INTEGRADOR 3**

**1.1 Apresentação do Projeto Integrador 3**

**1.1.1 Equipe e formação 3**

**1.1.2 Mini currículo e nome da equipe 3**

**1.1.3 Cliente/Público-alvo 4**

**1.1.4 Formulário com dados do cliente/público-alvo 4**

**1.1.5 Projeto Integrador 4**

**1.2 Engenharia de Requisitos 5**

**1.2.1 Coleta de dados e plano de levantamento 5**

**1.2.2 Perfil do cliente 9**

**1.2.3 Infraestrutura do ambiente do cliente 10**

**1.2.4 Software 15**

**1.2.5 Hardware 18**

**1.2.6 Lógica da programação 18**

**1.2.7 Banco de dados: tabelas, campos e variáveis 21**

**1.2.8 Wireframes de baixa fidelidade 22**

**1.2.9 Documentação da coleta de dados 22**

**1.2.10 Projeto de Vida – O que eu quero ser? 25**

**1.2.11 Cronograma do Projeto Integrador/Projeto de Vida 26**

**1.2.12 Gestão de Projetos e Modelagem de Processos de Negócio 27**

**1.2.13 Termo de Abertura do Projeto (TAP) 28**

**1.2.14 Estrutura Analítica do Projeto (EAP) 31**

**1.2.15 Modelagem de Processos de Negócio (BPMN) 32**

**1.2.16 Protótipo das interfaces de I/O 34**

**1.2.17 Modelagem UML 43**

**1.2.18 Modelagem do Banco de Dados 53**

**1.2.19 Implementação do Software 57**

**1.2.19.1 Apresentação do código de programação 57**

**CONSIDERAÇÕES FINAIS 76**

**REFERÊNCIAS 77**

# ETAPA A1 – PROJETO INTEGRADOR

## 1.1 Apresentação do Projeto Integrador

Este Projeto Integrador propõe a concepção de um website institucional com catálogo de produtos para Tania Cotta, consultora de Beleza e Bem-Estar Mary Kay. A proposta é organizar em um único ambiente digital informações sobre a consultora e as linhas de produtos com as quais trabalha, oferecendo uma navegação clara e um canal de contato para pessoas interessadas.

O website será planejado para apresentar as categorias de cuidados com a pele, cuidados corporais, fragrâncias e maquiagem. Cada item do catálogo poderá conter nome, categoria, imagem ilustrativa, descrição e informações relevantes, sujeitas à confirmação da cliente. O escopo inicial prioriza a divulgação e a consulta; não contempla, nesta etapa, venda eletrônica, pagamento on-line ou controle de estoque.

A solução tecnológica prevista utiliza HTML5, CSS3 e JavaScript na interface, Node.js com Express.js no servidor e PostgreSQL para persistência dos dados. A definição é preliminar e poderá ser refinada durante as etapas posteriores, após validação dos requisitos.

### 1.1.1 Equipe e formação

A equipe do projeto é composta por João Gabriel Correa Cotta, estudante de Engenharia da Computação (EAD) do Centro Universitário Salesiano de São Paulo – UNISAL. O trabalho será desenvolvido individualmente, conforme a organização acadêmica informada para este documento. Assim, o estudante assume a responsabilidade por planejar, documentar e acompanhar as atividades previstas.

### 1.1.2 Mini currículo e nome da equipe

Mini currículo: João Gabriel Correa Cotta concluiu o curso superior de Tecnologia em Segurança da Informação e cursa Engenharia da Computação. Possui interesse em desenvolvimento de software, banco de dados e segurança da informação, áreas que serão articuladas na elaboração deste projeto.

Nome da equipe: Equipe Tania Digital. Como o projeto é individual, o nome é utilizado para identificação acadêmica e organização dos registros do trabalho.

### 1.1.3 Cliente/Público-alvo

A cliente definida para o projeto é Tania Cotta, consultora de Beleza e Bem-Estar Mary Kay. O perfil público informado para divulgação é o Instagram @taniaaquilco. A proposta atende pessoas interessadas em produtos de cuidados com a pele e o corpo, fragrâncias e maquiagem, bem como visitantes que desejem conhecer a consultora e entrar em contato para obter informações.

### 1.1.4 Formulário com dados do cliente/público-alvo

Quadro 1 – Dados da cliente

| **Campo** | **Informação disponível** |
| --- | --- |
| Nome da cliente | Tania Cotta |
| Atuação | Consultora de Beleza e Bem-Estar Mary Kay |
| Canal social informado | Instagram: @taniaaquilco |
| Áreas de produtos | Cuidados com a pele, corpo, fragrâncias e maquiagem |
| Público-alvo | Pessoas interessadas em beleza, cuidados pessoais e bem-estar |
| Contato adicional | A confirmar com a cliente antes da publicação |
| Endereço físico/horário de atendimento | Não informado; não será presumido no website |

Fonte: elaborado pelo autor (2026).

### 1.1.5 Projeto IntegradorNome do projeto

Website Institucional e Catálogo de Produtos para Consultora de Beleza e Bem-Estar Mary Kay.

### Objetivo geral

Planejar um website responsivo que apresente a consultora Tania Cotta e organize um catálogo digital de produtos por categoria, com informações descritivas e um formulário de contato, facilitando a descoberta dos produtos e a comunicação entre visitantes e consultora.

### Objetivos específicos

• Definir uma estrutura de navegação simples e adaptável a computadores e dispositivos móveis.

• Organizar o catálogo em categorias de cuidados com a pele, corpo, fragrâncias e maquiagem.

• Planejar a apresentação de imagens, nomes, categorias e descrições dos produtos.

• Especificar um formulário de contato com validação dos campos obrigatórios.

• Planejar uma estrutura relacional para armazenar categorias, produtos e mensagens.

• Considerar boas práticas de acessibilidade, privacidade e segurança desde o planejamento.

### Justificativa

A presença digital organizada pode facilitar o acesso a informações sobre produtos e tornar mais simples o contato com a consultora. Um catálogo centralizado ajuda a apresentar as categorias de forma consistente e reduz a dependência de mensagens dispersas para a consulta inicial. Do ponto de vista acadêmico, o projeto permite aplicar conhecimentos de requisitos, lógica de programação, desenvolvimento web e banco de dados em um cenário delimitado, sem pressupor que a solução já esteja implementada ou validada pela cliente.

## 1.2 Engenharia de Requisitos

### 1.2.1 Coleta de dados e plano de levantamento

A cliente escolhida para o desenvolvimento deste projeto foi Tania Cotta, consultora de Beleza e Bem-Estar Mary Kay, responsável pela divulgação dos produtos e pelo atendimento às pessoas interessadas por meio do perfil público @taniaaquilco no Instagram.

A coleta de dados foi realizada por meio de uma mini entrevista conduzida por videochamada no Google Meet, após o envio do link da reunião pelo WhatsApp, conforme registrado na Figura 1. O objetivo foi compreender como a consultora divulga atualmente seus produtos, como se comunica com as pessoas interessadas e quais funcionalidades o website deveria oferecer para reunir essas informações em um único ambiente digital.

Durante a entrevista foram levantadas informações sobre os canais de divulgação, as categorias de produtos, os dados exibidos em cada item do catálogo, o formulário de contato, a apresentação do perfil do Instagram e a necessidade de atualizar o catálogo com facilidade.

Com base no perfil público da cliente e nas respostas obtidas, identificou-se que a divulgação está concentrada no Instagram, o que torna útil um website organizado por categorias, com descrição institucional e um canal de contato próprio. Também foi considerada importante uma área administrativa simples, que permita atualizar produtos e categorias sem depender do desenvolvedor.

As informações coletadas foram fundamentais para definir os requisitos do sistema, as funcionalidades principais e a estrutura do banco de dados. O Quadro 2 apresenta o planejamento das atividades de coleta e validação.

Quadro 2 – Planejamento da coleta de dados

| **Atividade planejada** | **Objetivo** | **Participantes** | **Data/horário** | **Recursos/registro** |
| --- | --- | --- | --- | --- |
| Confirmação do briefing | Validar nome público, descrição profissional e canais de contato | Estudante e cliente | Realizada por videochamada | Roteiro de perguntas e registro das respostas |
| Levantamento do catálogo | Confirmar categorias, dados e imagens que podem ser divulgados | Estudante e cliente | A agendar | Lista de produtos autorizados |
| Validação dos requisitos | Priorizar funcionalidades e confirmar limites do escopo | Estudante e cliente | A agendar | Checklist de requisitos |
| Revisão dos wireframes | Verificar clareza da navegação e conteúdo das páginas | Estudante e cliente | A agendar | Imagens dos wireframes e anotações |

Fonte: elaborado pelo autor (2026).

### Mini entrevista: perguntas e respostas

A mini entrevista foi conduzida de forma estruturada, com 12 perguntas abertas sobre a divulgação dos produtos, o catálogo, o contato com o público e a administração do conteúdo. As perguntas e as respostas obtidas são apresentadas a seguir.

**Nome da cliente:** Tania Cotta

**Atuação:** Consultora de Beleza e Bem-Estar Mary Kay

**Meio de realização:** videochamada pelo Google Meet, com o link enviado pelo WhatsApp (Figura 1)

**Objetivo das perguntas:** conhecer melhor a cliente, compreender como os produtos são divulgados e como é feito o contato com o público e identificar as principais necessidades que poderão ser atendidas pelo website e pelo catálogo de produtos.

#### 1\. Como você divulga atualmente seus produtos e sua atuação profissional?

Resposta: A divulgação é feita principalmente pelo perfil @taniaaquilco no Instagram, com a apresentação dos produtos Mary Kay e o contato direto com as pessoas interessadas.

#### 2\. Quais canais você utiliza para conversar com clientes interessadas?

Resposta: O atendimento começa pelo Instagram e continua em conversas diretas por mensagem. O website passará a oferecer um formulário de contato como canal adicional, sem substituir os meios já utilizados.

#### 3\. Quais categorias de produtos devem aparecer no catálogo?

Resposta: Cuidados com a pele, cuidados corporais, fragrâncias e maquiagem.

#### 4\. Quais informações devem ser exibidas para cada produto?

Resposta: Nome, categoria, imagem ilustrativa e descrição de cada produto, de forma simples e fácil de consultar.

#### 5\. Você considera útil organizar os produtos em um catálogo online por categorias?

Resposta: Sim. Um catálogo organizado por categorias facilita a consulta das pessoas interessadas e reúne em um único lugar informações que hoje ficam espalhadas em publicações e conversas.

#### 6\. Os preços dos produtos devem ser exibidos no website?

Resposta: Nesta etapa, o website não exibirá preços. Valores e condições continuam sendo tratados no atendimento direto com a consultora, o que também evita informações desatualizadas no catálogo.

#### 7\. Como prefere receber mensagens ou dúvidas enviadas pelo website?

Resposta: Por um formulário de contato com nome, e-mail, assunto e mensagem. As mensagens serão registradas no banco de dados e consultadas pela consultora na área administrativa.

#### 8\. O perfil @taniaaquilco deve ser apresentado no website?

Resposta: Sim. O perfil será apresentado como link externo, na página inicial e na página de contato, direcionando o visitante ao Instagram da consultora.

#### 9\. Você autoriza a utilização de imagens e descrições dos produtos no catálogo?

Resposta: Sim. Serão utilizadas as imagens e descrições dos produtos Mary Kay selecionadas pela consultora, que decide o que será exibido no catálogo.

#### 10\. Você precisará de uma área administrativa para atualizar produtos e categorias?

Resposta: Sim. Uma área administrativa com login permitirá cadastrar, editar e inativar categorias e produtos e consultar as mensagens recebidas, sem depender do desenvolvedor para atualizar o catálogo.

#### 11\. Quais dispositivos ou recursos você utiliza para administrar o conteúdo e atender os clientes?

Resposta: O website será utilizado pela consultora e pelo público em computadores, tablets e smartphones, por meio de navegador e conexão à Internet, sem necessidade de instalar aplicativo.

#### 12\. Há alguma preferência de identidade visual, acessibilidade ou navegação para o website?

Resposta: A interface deve ser limpa, legível e responsiva, com navegação simples e cores que remetam ao universo de beleza e bem-estar, mantendo bom contraste e rótulos de campos claros.

### Registro e validação

As respostas acima foram organizadas e incorporadas aos requisitos do projeto. A realização da videochamada está registrada na Figura 1, que mostra o envio do link da reunião pelo WhatsApp e a entrada da cliente na sala do Google Meet. As decisões tomadas serão apresentadas à cliente na revisão dos requisitos e dos wireframes prevista no Quadro 2.

Figura 1 – Registros da mini entrevista com a cliente por videochamada (Google Meet)

 

Fonte: elaborado pelo autor (2026).

### 1.2.2 Perfil do cliente

A cliente, Tania Cotta, atua como consultora autônoma de Beleza e Bem-Estar Mary Kay e utiliza o Instagram (@taniaaquilco) como principal canal público de divulgação. Ela é responsável pela apresentação dos produtos, pelo atendimento às pessoas interessadas e pela escolha do conteúdo que será publicado.

Durante a coleta de dados, o perfil da cliente evidenciou os seguintes pontos:

• divulgação concentrada em redes sociais, com informações dos produtos distribuídas em várias publicações;

• necessidade de apresentar os produtos de forma organizada, por categoria;

• necessidade de um canal de contato próprio, além do Instagram;

• necessidade de atualizar o catálogo de forma simples, sem conhecimento técnico;

• preocupação com a qualidade e a escolha das imagens e descrições exibidas.

O perfil contribuiu diretamente para a definição das funcionalidades de catálogo por categorias, formulário de contato, link para o Instagram e área administrativa. O escopo do projeto é de divulgação e consulta, sem venda eletrônica, pagamento on-line ou controle de estoque.

### 1.2.3 Infraestrutura do ambiente do cliente

O projeto não depende de instalações físicas da cliente. A infraestrutura considerada é a do ambiente digital: dispositivos de acesso, hospedagem, servidor de aplicação e banco de dados.

**Ambiente de utilização:** o público poderá acessar o website por computador, notebook, tablet ou smartphone com navegador atualizado e conexão à Internet. A interface se adaptará a telas de diferentes dimensões, permitindo consultar as categorias e os detalhes dos produtos sem instalação de aplicativo.

**Ambiente de hospedagem:** aplicação web executada em plataforma de nuvem compatível com Node.js e PostgreSQL, como a Render, com o código-fonte armazenado em repositório GitHub para controle de versão e manutenção contínua.

**Conectividade e comunicação:** a navegação pública ocorrerá por HTTPS quando o website for publicado. As requisições entre navegador e aplicação utilizarão rotas definidas da API. O acesso ao banco de dados ficará restrito ao servidor, sem expor credenciais nem permitir conexão direta pelo navegador.

**Segurança e manutenção:** as dependências serão mantidas atualizadas, as variáveis de ambiente protegidas, os dados recebidos validados no servidor e as permissões de acesso limitadas. Serão utilizadas cópias de segurança conforme os recursos do serviço de hospedagem.

**Infraestrutura lógica:** dispositivo do visitante → navegador → aplicação web/API Node.js e Express.js → banco de dados PostgreSQL. O Instagram será apresentado como link externo, sem integração com a API da plataforma.

### Registro fotográfico de referência

As imagens abaixo são referências visuais dos produtos que poderão compor o catálogo do website. Elas foram posicionadas nesta seção para acompanhar o levantamento do ambiente e dos recursos previstos para o projeto; não representam fotografias do espaço físico da cliente nem comprovam uma visita técnica.

Figura 2 – Produtos de maquiagem apresentados como referência visual para o catálogo

Figura 3 – Produtos de cuidados com a pele apresentados como referência visual para o catálogo

Figura 4 – Produtos de cuidados corporais apresentados como referência visual para o catálogo

Figura 5 – Demaquilante para a área dos olhos Mary Kay, referência visual para a categoria de cuidados com a pele

Figura 6 – Pó compacto/maquiagem facial Mary Kay, referência visual para a categoria de maquiagem

Figura 7 – Corretivo para a região dos olhos Mary Kay, referência visual para a categoria de maquiagem

Figura 8 – Fragrâncias apresentadas como referência visual para o catálogo

### 1.2.4 Software

**Sistemas operacionais:** Windows, Linux, Android e iOS, por meio de navegador.

#### Client-side (front-end)

O navegador (Google Chrome, Microsoft Edge ou Firefox) executa a interface do website. Ao acessar o endereço, ocorrem as seguintes etapas:

• resolução do domínio (DNS);

• requisição HTTP/HTTPS para carregamento da aplicação;

• interpretação do HTML;

• carregamento do CSS;

• execução do JavaScript;

• renderização da interface na tela do usuário.

A interface permitirá a apresentação institucional da consultora, a navegação por categorias, a consulta da lista e dos detalhes dos produtos, o envio de mensagens pelo formulário de contato, o acesso ao Instagram e o login na área administrativa. O JavaScript será responsável pela navegação dinâmica, pela validação inicial dos formulários e pela comunicação com o servidor por requisições HTTP.

#### Server-side (back-end)

O back-end será desenvolvido com Node.js e Express.js e processará as requisições da interface, aplicando as regras de negócio. O servidor executará as seguintes funções:

• disponibilizar categorias e produtos ativos;

• retornar os detalhes de um produto;

• validar os campos enviados no formulário de contato e registrar a mensagem;

• autenticar o administrador;

• cadastrar, editar e inativar categorias e produtos;

• consultar as mensagens recebidas;

• comunicar-se com o banco de dados PostgreSQL.

#### Comunicação entre front-end e back-end

A comunicação ocorrerá por requisições HTTP com os métodos GET (consultar categorias, produtos e mensagens), POST (enviar mensagem de contato, fazer login e cadastrar registros), PUT (editar categorias e produtos) e DELETE (remover registros permitidos).

**Exemplo de funcionamento:** visitante acessa o website → escolhe uma categoria → requisição GET → servidor consulta o PostgreSQL → retorna os produtos ativos → a interface exibe a lista.

#### Funcionalidades do sistema

• página inicial com a apresentação da consultora;

• catálogo organizado por categorias de cuidados com a pele, cuidados corporais, fragrâncias e maquiagem;

• página de detalhes do produto, com nome, imagem e descrição;

• formulário de contato com validação dos campos obrigatórios;

• link para o perfil @taniaaquilco no Instagram;

• login do administrador;

• cadastro, edição e inativação de categorias e produtos;

• consulta das mensagens de contato recebidas.

#### Tecnologias utilizadas

• Front-end: HTML5 para estrutura, CSS3 para apresentação e JavaScript para interações e validação dos formulários;

• Back-end: Node.js com Express.js para receber requisições, validar dados e disponibilizar os endpoints da aplicação;

• Banco de dados: PostgreSQL para armazenar categorias, produtos, mensagens de contato e usuários administradores;

• Navegadores: versões atuais de navegadores compatíveis com os padrões web;

• Ferramentas de desenvolvimento: editor de código, Git e GitHub para controle de versão e ambiente local de testes.

#### Utilitários, serviços e protocolos

O Quadro 3 reúne as ferramentas, os serviços de Internet e os protocolos utilizados no desenvolvimento e na operação do website.

Quadro 3 – Utilitários, runtime, serviços e protocolos utilizados no sistema

| **Categoria** | **Item** | **Função no projeto** |
| --- | --- | --- |
| Utilitário | Visual Studio Code (VS Code) | Desenvolvimento e manutenção do código |
| Utilitário | Navegadores (Chrome, Edge e Firefox) | Testes e execução do sistema |
| Utilitário | Git | Controle de versão do código-fonte |
| Utilitário | GitHub | Armazenamento remoto e gerenciamento do projeto |
| Runtime e dependência | Node.js | Execução e processamento do servidor |
| Runtime e dependência | Express.js | Gerenciamento das rotas e da API |
| Runtime e dependência | PostgreSQL | Armazenamento e gerenciamento dos dados |
| Runtime e dependência | HTML, CSS e JavaScript | Desenvolvimento da interface front-end |
| Serviço de Internet | Render | Hospedagem e acesso online ao sistema |
| Protocolo | HTTP/HTTPS | Comunicação entre navegador e servidor |
| Protocolo | TCP/IP | Transporte das informações |
| Protocolo | DNS | Conversão do domínio para endereço IP |

Fonte: elaborado pelo autor (2026).

#### Recursos do sistema

O Quadro 4 apresenta os recursos previstos para o website e suas finalidades.

Quadro 4 – Recursos do sistema e suas finalidades

| **Recurso** | **Finalidade** |
| --- | --- |
| Implementação da API | Processamento das requisições do sistema |
| Integração com PostgreSQL | Armazenamento persistente dos dados |
| Catálogo de produtos por categoria | Exibição dos produtos ativos de cada categoria |
| Formulário de contato | Recebimento e registro das mensagens dos visitantes |
| Gerenciamento de categorias e produtos | Cadastro, edição e inativação pelo administrador |
| Autenticação do administrador | Acesso restrito à área administrativa |
| Publicação no Render | Disponibilização online do website |

Fonte: elaborado pelo autor (2026).

#### Resumindo o fluxo do sistema

O funcionamento do website inicia quando o visitante acessa a plataforma por um navegador. Na página inicial, ele pode conhecer a consultora, navegar pelas categorias, consultar os produtos e acessar o Instagram e o formulário de contato.

Ao enviar uma mensagem, os dados são encaminhados ao back-end por uma requisição HTTP e, após a validação, armazenados no PostgreSQL. O sistema então retorna a confirmação do envio. Se alguma informação for inválida ou estiver incompleta, o envio é bloqueado e o sistema solicita a correção.

Na área administrativa, a consultora realiza o login e gerencia as categorias, os produtos e as mensagens recebidas, atualizando o catálogo exibido ao público.

### 1.2.5 Hardware

Para o desenvolvimento, os testes e a manutenção do website será utilizado um computador com capacidade suficiente para executar o editor de código, o Node.js, o banco de dados local e os navegadores usados nos testes.

**Configuração do equipamento de desenvolvimento:**

• processador Intel Core i3;

• 16 GB de memória RAM;

• SSD de 500 GB;

• monitor, mouse e teclado.

**Dispositivos de acesso:** o website poderá ser acessado pela cliente e pelo público em computadores, notebooks, tablets e smartphones com navegador atualizado e conexão à Internet. As imagens serão otimizadas para carregar com rapidez em telas pequenas e conexões móveis.

**Recursos de servidor:** o ambiente de hospedagem deverá oferecer execução de Node.js, configuração de variáveis de ambiente, comunicação segura por HTTPS e conexão com o banco PostgreSQL.

### 1.2.6 Lógica da programação

A lógica de programação é a base do funcionamento do website, pois define as regras, as validações e os processamentos que controlam a navegação, o contato e a administração do catálogo.

#### Navegação pública

Fluxo: o visitante abre a página inicial → o website apresenta a descrição institucional e as categorias → o visitante escolhe uma categoria → o sistema solicita e exibe os produtos ativos relacionados → o visitante abre os detalhes de um produto ou acessa o formulário de contato.

#### Formulário de contato

Fluxo: o visitante preenche nome, e-mail, assunto e mensagem → o front-end verifica os campos obrigatórios → a API repete a validação no servidor → se os dados forem válidos, a mensagem é registrada e o sistema confirma o envio.

**Regra lógica:** SE algum campo obrigatório estiver vazio ou o e-mail tiver formato inválido ENTÃO bloquear o envio e solicitar a correção. CASO CONTRÁRIO, registrar a mensagem e exibir a confirmação.

#### Gerenciamento de categorias e produtos

O administrador poderá cadastrar, editar e inativar categorias e produtos. Cada produto contém nome, categoria, descrição, imagem e indicador de publicação. Produtos já exibidos são inativados em vez de excluídos, para preservar a consistência dos dados.

#### Autenticação do administrador

A área administrativa terá login por e-mail e senha. A senha será armazenada somente como hash, nunca em texto puro.

**Regra lógica:** SE e-mail e senha forem válidos ENTÃO permitir o acesso à área administrativa. CASO CONTRÁRIO, bloquear o acesso e informar que as credenciais são inválidas.

#### Fluxos de cadastro e edição

Cadastro de produto: preenchimento do formulário → validação dos dados → requisição POST → armazenamento no banco de dados → confirmação do cadastro.

Edição de produto: seleção do produto → alteração dos dados → validação → requisição PUT → atualização no banco de dados → exibição atualizada no catálogo.

#### Alerta de dado inválido

O sistema verifica automaticamente os dados informados, identifica o campo inválido ou incompleto, gera um alerta e destaca o campo com problema. Exemplo: se o e-mail do formulário de contato for informado sem o formato correto, o envio é bloqueado e o campo é destacado para correção.

#### Regras de negócio

• somente produtos ativos aparecem no catálogo público;

• cada produto deve estar vinculado a uma categoria existente;

• os campos obrigatórios são verificados no front-end e no servidor;

• os textos recebidos pelo servidor são tratados antes de serem armazenados ou exibidos;

• as rotas administrativas só respondem a usuários autenticados.

#### Tratamento de exceções

Se a API ou o banco de dados estiver indisponível, a aplicação informará que não foi possível concluir a solicitação e orientará o visitante a tentar novamente ou a usar o Instagram da consultora. Se uma categoria não tiver produtos ativos, será exibida uma mensagem informativa.

#### Critérios de verificação

Serão verificados nos testes: se as categorias levam à listagem correta; se apenas produtos ativos são exibidos; se a página de detalhes corresponde ao item selecionado; se o formulário rejeita campos vazios e e-mails inválidos; e se as rotas administrativas bloqueiam o acesso sem login.

A Figura 9 apresenta o fluxograma lógico da navegação, da consulta ao catálogo e do envio de contato.

Figura 9 – Fluxograma lógico proposto para navegação, consulta ao catálogo e envio de contato

Fonte: elaborado pelo autor (2026).

### 1.2.7 Banco de dados: tabelas, campos e variáveis

O banco de dados armazenará as categorias, os produtos do catálogo, as mensagens de contato e os usuários administradores. A estrutura foi projetada com base nas necessidades identificadas na mini entrevista e adota o modelo relacional, com o PostgreSQL como sistema gerenciador.

Quadro 5 – Estrutura das tabelas e campos do banco de dados

| **Tabela** | **Campo/variável** | **Tipo** | **Finalidade** |
| --- | --- | --- | --- |
| categorias | id_categoria | INTEGER / chave primária | Identificador da categoria |
| categorias | nome | VARCHAR(80) | Nome da categoria |
| categorias | descricao | TEXT | Descrição opcional |
| categorias | ativa | BOOLEAN | Indica se a categoria está visível |
| produtos | id_produto | INTEGER / chave primária | Identificador do produto |
| produtos | id_categoria | INTEGER / chave estrangeira | Categoria relacionada |
| produtos | nome | VARCHAR(150) | Nome do produto |
| produtos | descricao | TEXT | Descrição apresentada no catálogo |
| produtos | imagem_url | VARCHAR(500) | Caminho ou endereço da imagem |
| produtos | ativo | BOOLEAN | Controla a exibição pública |
| mensagens_contato | id_mensagem | INTEGER / chave primária | Identificador da mensagem |
| mensagens_contato | nome | VARCHAR(120) | Nome informado pelo visitante |
| mensagens_contato | email | VARCHAR(254) | E-mail para resposta |
| mensagens_contato | assunto | VARCHAR(150) | Assunto da mensagem |
| mensagens_contato | mensagem | TEXT | Conteúdo enviado |
| mensagens_contato | lida | BOOLEAN | Indica se a mensagem já foi consultada |
| mensagens_contato | criada_em | TIMESTAMP | Data e hora de registro |
| usuarios | id_usuario | INTEGER / chave primária | Identificador do administrador |
| usuarios | nome | VARCHAR(120) | Nome do administrador |
| usuarios | email | VARCHAR(254) / único | E-mail usado no login |
| usuarios | senha_hash | VARCHAR(255) | Hash da senha (nunca em texto puro) |
| usuarios | criado_em | TIMESTAMP | Data de criação do usuário |

Fonte: elaborado pelo autor (2026).

Relacionamentos e restrições: uma categoria possui vários produtos (relação 1:N pela chave estrangeira id_categoria), e as restrições impedem produtos com categoria inexistente. A tabela mensagens_contato guarda apenas os dados necessários para responder ao visitante. A tabela usuarios controla o acesso à área administrativa, com e-mail único e senha armazenada como hash.

### 1.2.8 Wireframes de baixa fidelidade

Os wireframes de baixa fidelidade definem a estrutura inicial das interfaces de entrada e saída do website: página inicial, catálogo por categorias, detalhes do produto com formulário de contato e área administrativa. Eles orientam o protótipo e a navegação, sem definir a identidade visual final.

Figura 10 – Wireframes preliminares da página inicial, catálogo, detalhes/contato e área administrativa futura

Fonte: elaborado pelo autor (2026).

### 1.2.9 Documentação da coleta de dados

#### Resumo da coleta de dados

A coleta de dados para o projeto foi conduzida de forma estruturada, com o objetivo de compreender como a consultora Tania Cotta divulga seus produtos e quais necessidades o website deve atender. Ela ocorreu por meio de uma mini entrevista por videochamada no Google Meet, com 12 perguntas sobre divulgação, catálogo, contato e administração do conteúdo.

As informações obtidas foram fundamentais para definir o escopo do sistema, as funcionalidades principais, as regras de negócio, a estrutura do banco de dados e a organização das interfaces.

#### Relatório da entrevista

Principais pontos levantados:

• a divulgação ocorre principalmente pelo Instagram @taniaaquilco;

• os produtos pertencem às categorias de cuidados com a pele, cuidados corporais, fragrâncias e maquiagem;

• cada produto deve exibir nome, categoria, imagem e descrição;

• o website não exibirá preços nesta etapa;

• o contato com o público ocorrerá por um formulário com nome, e-mail, assunto e mensagem;

• a atualização do catálogo deve ser feita por uma área administrativa com login;

• a interface deve ser simples, legível e responsiva.

#### Registro da entrevista

A entrevista foi documentada por meio da conversa com a cliente por videochamada, do registro textual das perguntas e respostas e da organização das informações neste relatório. As capturas de tela da Figura 1 comprovam a realização da reunião no Google Meet.

#### Fluxogramas do sistema

Foram definidos fluxogramas para representar o funcionamento do website:

• Fluxo 1 – Acesso ao website: visitante → acesso à plataforma → carregamento da interface → navegação pelas categorias;

• Fluxo 2 – Consulta ao catálogo: escolha da categoria → requisição GET → consulta ao banco de dados → exibição dos produtos ativos;

• Fluxo 3 – Contato: preenchimento do formulário → validação → envio para a API → armazenamento no banco de dados → confirmação;

• Fluxo 4 – Cadastro de produtos: administrador → formulário → validação → envio para a API → armazenamento → confirmação;

• Fluxo 5 – Login do administrador: e-mail e senha → verificação das credenciais → acesso à área administrativa ou bloqueio;

• Fluxo 6 – Alerta de dado inválido: verificação dos dados → identificação do campo inválido → alerta ao usuário.

#### Esboços e wireframes

Foram elaborados wireframes de baixa fidelidade (Figura 10) para definir a estrutura inicial da interface: página inicial, catálogo por categorias, detalhes do produto com contato e área administrativa. Eles contribuíram para a organização visual, o planejamento da experiência do usuário e a definição da navegação.

#### Tabelas de dados

Foi definida a estrutura inicial de armazenamento, com as tabelas categorias, produtos, mensagens_contato e usuarios, descritas no Quadro 5.

#### Público-alvo

Com base na coleta de dados, o público-alvo é formado por pessoas interessadas em produtos de cuidados com a pele e o corpo, fragrâncias e maquiagem, e por visitantes que desejem conhecer a consultora e entrar em contato. Esse público busca uma navegação simples, informações claras e um canal direto de contato.

#### Ata de reunião

**Participantes:** João Gabriel Correa Cotta e Tania Cotta.

**Pauta:** levantamento de requisitos do website; divulgação atual dos produtos; categorias e dados do catálogo; formulário de contato; área administrativa; público-alvo.

**Decisões abordadas:** desenvolvimento de um website com catálogo de produtos por categoria; apresentação do perfil @taniaaquilco no Instagram; formulário de contato com registro das mensagens; área administrativa com login para atualizar o catálogo; não exibição de preços nesta etapa.

**Conclusão:** a reunião foi essencial para definir os requisitos do projeto e compreender as necessidades da cliente, permitindo desenvolver uma solução prática e organizada para divulgar e consultar os produtos.

#### Requisitos do sistema

A partir da coleta, foram definidos os requisitos funcionais (RF) e não funcionais (RNF) do website, apresentados no Quadro 6 com sua prioridade.

Quadro 6 – Requisitos funcionais e não funcionais

| **Código** | **Requisito** | **Tipo / prioridade** |
| --- | --- | --- |
| RF01 | Apresentar a página inicial com a descrição institucional da consultora | Funcional / Alta |
| RF02 | Listar as categorias do catálogo (pele, corpo, fragrâncias e maquiagem) | Funcional / Alta |
| RF03 | Listar os produtos ativos de cada categoria, com nome, imagem e descrição | Funcional / Alta |
| RF04 | Exibir os detalhes de um produto | Funcional / Alta |
| RF05 | Disponibilizar formulário de contato com validação dos campos obrigatórios | Funcional / Alta |
| RF06 | Apresentar link para o Instagram @taniaaquilco | Funcional / Média |
| RF07 | Permitir o login do administrador por e-mail e senha | Funcional / Alta |
| RF08 | Permitir cadastrar, editar e inativar categorias e produtos na área administrativa | Funcional / Alta |
| RF09 | Permitir consultar as mensagens de contato recebidas | Funcional / Média |
| RNF01 | Interface responsiva para computador, tablet e smartphone | Não funcional / Alta |
| RNF02 | Acessibilidade: contraste adequado, rótulos de campos e navegação por teclado | Não funcional / Média |
| RNF03 | Validação dos dados no front-end e no servidor | Não funcional / Alta |
| RNF04 | Senhas armazenadas como hash e acesso ao banco restrito ao servidor | Não funcional / Alta |
| RNF05 | Comunicação por HTTPS quando o website for publicado | Não funcional / Alta |
| RNF06 | Privacidade: coletar apenas os dados necessários para responder ao contato | Não funcional / Média |

Fonte: elaborado pelo autor (2026).

Não fazem parte do escopo desta etapa a venda eletrônica, o pagamento on-line e o controle de estoque. Cada requisito tem origem na mini entrevista, no perfil da cliente ou na orientação acadêmica e será conferido nos critérios de verificação descritos na lógica da programação.

### 1.2.10 Projeto de Vida – O que eu quero ser?

A formação em Engenharia da Computação também envolve compreender que a tecnologia é construída em contextos sociais e culturais. As necessidades das pessoas, seus hábitos de comunicação, suas condições de acesso e suas diferentes experiências influenciam a forma como um sistema é utilizado. Por isso, a solução proposta deve considerar diversidade de usuários, clareza das informações e facilidade de acesso, sem pressupor que todos possuem os mesmos dispositivos ou conhecimentos técnicos.

A relação entre o Projeto de Vida e o Projeto Integrador está no exercício de transformar uma necessidade de comunicação e organização em uma proposta técnica documentada. O trabalho permite praticar levantamento de requisitos, organização de informações, lógica de programação, planejamento de dados e atenção à privacidade. Essas competências são relevantes para a atuação futura em desenvolvimento de software e segurança da informação.

Para completar a exigência acadêmica sobre concepções teóricas e religiosas que compõem o universo sociocultural, deverá ser realizada pesquisa bibliográfica em fontes acadêmicas indicadas ou aceitas pela disciplina, com síntese das ideias consultadas e referências conforme ABNT. Como não foi fornecido material específico dessa disciplina nesta conversa, não são atribuídas citações ou posições a autores sem consulta à fonte original.

Meu projeto de vida profissional é consolidar minha formação em Engenharia da Computação e atuar no desenvolvimento de soluções digitais seguras, úteis e acessíveis. Tenho interesse em unir desenvolvimento de software e segurança da informação, considerando tanto a construção de aplicações quanto a proteção dos dados tratados por elas. Para alcançar esse objetivo, pretendo aprofundar conhecimentos em programação, bancos de dados, arquitetura web, testes e boas práticas de segurança, além de desenvolver a capacidade de documentar requisitos e comunicar decisões técnicas de forma clara.

A tecnologia pode ampliar o acesso à informação e facilitar atividades cotidianas, mas seu impacto depende de como as soluções são planejadas e utilizadas. Por isso, busco desenvolver uma postura profissional responsável, respeitando a privacidade, a diversidade de usuários e os limites de uso dos dados. Este Projeto Integrador contribui para esse percurso ao relacionar necessidades de uma cliente com planejamento de interfaces, requisitos funcionais e organização de informações.

A reflexão sobre o projeto de vida será complementada, conforme as orientações acadêmicas, por pesquisa bibliográfica sobre concepções de sociedade, cultura, tecnologia e sentido de vida. As referências específicas deverão ser consultadas e citadas diretamente no texto após pesquisa, sem atribuir ideias a autores sem conferência da fonte.

### 1.2.11 Cronograma do Projeto Integrador/Projeto de Vida

As atividades foram organizadas em sequência para reservar tempo ao levantamento de requisitos, estruturação da navegação, especificação técnica, revisão documental e entrega. As datas representam planejamento inicial e deverão ser atualizadas caso a cliente, o docente ou o calendário acadêmico solicitem mudanças.

Dependências principais: a definição final do catálogo depende da confirmação de categorias, produtos, descrições e imagens; a definição do formulário depende da escolha do canal de contato; a infraestrutura de publicação depende da escolha do serviço de hospedagem; e a revisão final depende da conferência de referências, figuras, tabelas, sumário e orientações da disciplina.

O cronograma abaixo organiza as atividades previstas entre 26/10/2026 e 13/12/2026. As datas são planejamento de trabalho, não comprovação de execução. A carga horária e os ajustes deverão respeitar as orientações da disciplina e os prazos oficiais.

Quadro 7 – Cronograma do projeto

| **Atividade** | **Início** | **Término** | **Duração estimada** | **Responsável** |
| --- | --- | --- | --- | --- |
| Revisão do briefing e definição do escopo | 26/10/2026 | 30/10/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Plano de coleta e validação dos requisitos | 02/11/2026 | 06/11/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Descrição do perfil e infraestrutura | 09/11/2026 | 13/11/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Especificação de software, hardware e lógica | 15/11/2026 | 20/11/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Estrutura preliminar de tabelas e campos | 23/11/2026 | 27/11/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Elaboração e revisão dos wireframes | 30/11/2026 | 04/12/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Documentação, projeto de vida e revisão final | 07/12/2026 | 11/12/2026 | 5 dias úteis | João Gabriel Correa Cotta |
| Conferência e entrega prevista | 11/12/2026 | 13/12/2026 | conferência final | João Gabriel Correa Cotta |

Fonte: elaborado pelo autor (2026).

A duração apresentada é uma estimativa em dias corridos de trabalho, sem especificar horas diárias. O planejamento deverá ser ajustado às orientações do professor e à disponibilidade real do estudante. A entrega acadêmica prevista para esta versão é exclusivamente a Etapa A1.

### 1.2.12 Gestão de Projetos e Modelagem de Processos de Negócio

A gestão do projeto do website institucional e catálogo digital da consultora Tania Cotta será organizada por meio do Termo de Abertura do Projeto (TAP), da Estrutura Analítica do Projeto (EAP) e da modelagem do processo de consulta ao catálogo e envio de contato (BPMN). Os artefatos a seguir representam o planejamento proposto, sujeito à validação dos requisitos com a cliente; não indicam que o sistema já tenha sido implementado.

### 1.2.13 Termo de Abertura do Projeto (TAP)

**Nome do Projeto: Website Institucional e Catálogo de Produtos para Consultora de Beleza e Bem-Estar Mary Kay**

**Curso: Engenharia da Computação (EAD)**

**Instituição: Centro Universitário Salesiano de São Paulo – UNISAL**

**Responsável pelo Projeto: João Gabriel Correa Cotta**

**Cliente: Tania Cotta – Consultora de Beleza e Bem-Estar Mary Kay**

**Canal público informado: Instagram @taniaaquilco**

**Data de início planejada: 26/10/2026**

**Previsão de término planejada: 13/12/2026**

### Justificativa do Projeto

A proposta busca organizar a apresentação digital da consultora e das categorias de produtos com as quais trabalha, facilitando que pessoas interessadas encontrem informações e saibam como entrar em contato. Um catálogo estruturado pode tornar a navegação mais clara do que a consulta dispersa em publicações de redes sociais. As necessidades específicas, o conteúdo comercial e as permissões para uso de imagens deverão ser confirmados com a cliente antes da publicação.

### Objetivo Geral

Planejar e especificar um website responsivo para apresentar a consultora Tania Cotta, organizar um catálogo de produtos Mary Kay por categorias e disponibilizar um canal de contato para visitantes interessados.

### Objetivos Específicos

• Organizar as categorias de cuidados com a pele, cuidados corporais, fragrâncias e maquiagem.

• Apresentar nome, categoria, imagem autorizada e descrição dos produtos, conforme informações confirmadas.

• Disponibilizar navegação responsiva e acesso ao perfil público do Instagram informado.

• Planejar formulário de contato com validação de campos obrigatórios e retorno de confirmação.

• Definir estrutura técnica preliminar com HTML, CSS, JavaScript, Node.js/Express e PostgreSQL.

• Considerar privacidade, segurança, acessibilidade e manutenção do conteúdo.

### Descrição do Produto do Projeto

O produto planejado é um website institucional com página inicial, apresentação da consultora, catálogo por categorias, visualização de detalhes dos produtos e formulário de contato. O escopo inicial é informativo: não prevê checkout, pagamento on-line, controle de estoque ou confirmação de compra dentro do website. Uma área administrativa poderá ser avaliada posteriormente, mas não é considerada funcionalidade já existente nem requisito confirmado.

### Público-Alvo

Pessoas interessadas em conhecer produtos de beleza e bem-estar divulgados pela consultora, incluindo consumidores que buscam informações sobre cuidados com a pele, corpo, fragrâncias e maquiagem.

### Stakeholders (Partes Interessadas)

Quadro 8 – Partes interessadas (stakeholders)

| **Parte interessada** | **Responsabilidade / interesse** |
| --- | --- |
| João Gabriel Correa Cotta | Planejamento, levantamento de requisitos, documentação e desenvolvimento acadêmico proposto. |
| Tania Cotta | Cliente; validação de conteúdo, categorias, identidade visual, canais de contato e autorização de uso de materiais. |
| Visitantes do website | Consulta de informações e possível envio de mensagens à consultora. |
| UNISAL / docente orientador | Avaliação acadêmica e orientação do Projeto Integrador. |

Fonte: elaborado pelo autor (2026).

### Escopo do Projeto

Inclui: planejamento e documentação; interface responsiva; apresentação institucional; catálogo organizado por categorias; detalhes informativos dos produtos; integração visual/link com Instagram; formulário de contato; proposta de API Node.js/Express e armazenamento PostgreSQL.

Não inclui: comércio eletrônico completo; processamento de pagamentos; controle de estoque; integração com sistemas comerciais externos; publicação de informações não validadas; uso de imagens sem autorização; afirmação de que o sistema já está implantado.

### Premissas

• A cliente confirmará categorias, informações e materiais autorizados para divulgação.

• O website será acessado por navegador em dispositivo com conexão à internet.

• As tecnologias previstas serão revisadas conforme os requisitos e os recursos disponíveis.

• O contato comercial será realizado por canal definido e validado pela cliente.

### Restrições

• Projeto acadêmico conduzido individualmente.

• Prazo condicionado ao calendário da disciplina e à disponibilidade do estudante.

• Conteúdo de produtos e direitos de uso de imagens dependem de validação.

• A infraestrutura real e os equipamentos da cliente não foram informados; não se presume configuração específica.

### Riscos iniciais

Quadro 9 – Riscos iniciais do projeto

| **Risco** | **Impacto possível** | **Resposta planejada** |
| --- | --- | --- |
| Conteúdo ou imagens sem validação | Atraso ou divulgação inadequada | Solicitar confirmação e autorização antes da publicação. |
| Requisitos de contato incompletos | Formulário inadequado ao fluxo da cliente | Validar canal, campos e tratamento das mensagens. |
| Mudança de escopo | Atraso nas entregas | Manter o escopo inicial informativo e registrar alterações. |
| Falhas de segurança ou privacidade | Exposição indevida de dados | Coletar somente dados necessários e validar entradas no servidor. |

Fonte: elaborado pelo autor (2026).

### Cronograma Resumido

Quadro 10 – Cronograma resumido

| **Atividade** | **Período planejado** | **Resultado esperado** |
| --- | --- | --- |
| Levantamento e validação de requisitos | 26/10 a 30/10/2026 | Requisitos e conteúdo a confirmar |
| Estrutura de navegação e wireframes | 02/11 a 13/11/2026 | Interfaces preliminares |
| Especificação técnica e dados | 15/11 a 27/11/2026 | Regras e estrutura de dados planejadas |
| Revisão do documento e artefatos | 30/11 a 11/12/2026 | Documentação consolidada |
| Conferência e entrega acadêmica | 12/12 a 13/12/2026 | Versão final para avaliação |

Fonte: elaborado pelo autor (2026).

### Aprovação do Projeto

Este TAP registra o planejamento acadêmico do projeto. A aprovação formal pela cliente e pelo docente deverá ocorrer conforme os procedimentos definidos para a disciplina

Responsável pelo Projeto: João Gabriel Correa Cotta

Cliente: Tania Cotta

### 1.2.14 Estrutura Analítica do Projeto (EAP)

A Estrutura Analítica do Projeto organiza o trabalho em entregas e pacotes principais, adaptados ao website institucional e catálogo de produtos. A decomposição abaixo representa o planejamento do projeto, e não comprova a execução das atividades.

Figura 11 – Estrutura Analítica do Projeto (EAP) do website de Tania Cotta

Fonte: elaborado pelo autor (2026).

1\. Website Institucional e Catálogo de Produtos para Consultora Mary Kay

• 1.1 Planejamento e requisitos — levantamento de necessidades, confirmação de escopo, definição do público-alvo e registro de requisitos.

• 1.2 Conteúdo e catálogo — definição das categorias, seleção de informações dos produtos e validação de imagens e descrições.

• 1.3 Interface web — organização da página inicial, navegação por categorias, detalhes dos produtos, contato e responsividade.

• 1.4 Aplicação e dados — especificação da API Node.js/Express, validação de entradas e estrutura PostgreSQL para categorias, produtos e mensagens.

• 1.5 Verificação — revisão de navegação, campos obrigatórios, legibilidade, acessibilidade básica e compatibilidade com diferentes telas.

• 1.6 Documentação — relatório acadêmico, diagramas, requisitos e registro das decisões e pendências.

### 1.2.15 Modelagem de Processos de Negócio (BPMN)

O processo modelado representa a consulta de informações no catálogo e o envio de uma mensagem à consultora. O visitante acessa o website, navega pelas categorias e consulta os detalhes disponíveis. Caso deseje contato, preenche o formulário; o website valida os campos e, se os dados forem aceitos, encaminha ou registra a solicitação conforme a solução técnica que vier a ser definida. A consultora recebe a solicitação e retorna pelo canal validado. O fluxo é conceitual e depende da confirmação do mecanismo de envio de mensagens.

Figura 12 – BPMN conceitual de consulta ao catálogo e contato com a consultora

Fonte: elaborado pelo autor (2026).

### Descrição do fluxo

• Evento inicial: o visitante acessa o website.

• Atividade do visitante: navega pelas categorias e consulta as informações dos produtos.

• Gateway: o visitante deseja entrar em contato? Se não, continua a navegação ou encerra a consulta.

• Atividade do visitante: se desejar contato, preenche os campos do formulário.

• Atividade do website: valida os campos obrigatórios e o formato dos dados informados.

• Gateway de validação: se houver erro, o website apresenta uma mensagem para correção; se estiver válido, a solicitação é encaminhada ou registrada de acordo com o mecanismo definido.

• Atividade da consultora: recebe e analisa a solicitação e retorna ao interessado pelo canal informado, quando disponível.

• Evento final: a consulta é encerrada ou o contato é respondido.

Observação: a automação do envio, o armazenamento de mensagens e a eventual área administrativa permanecem como decisões técnicas a confirmar nas etapas seguintes. Não se afirma que essas funcionalidades já estejam implementadas.

### 1.2.16 Protótipo das interfaces de I/O

O protótipo das interfaces de entrada e saída (I/O) foi desenvolvido como uma página navegável em HTML5, CSS3 e JavaScript, com o objetivo de mostrar à cliente como o website se comportará antes da implementação final. As interfaces de entrada são aquelas em que o usuário informa dados (formulários, busca, filtros e login) e as de saída são aquelas em que o sistema apresenta informações (catálogo, detalhes, confirmações e alertas). Os dados do protótipo são simulados no próprio navegador, com as mesmas tabelas do Quadro 5, e não há servidor real nesta etapa. As Figuras 13 a 23 são capturas de tela do protótipo, com os requisitos do Quadro 6 relacionados a cada tela.

#### Página inicial

A Figura 13 mostra a página inicial (RF01, RF02 e RF06). Como saída, a interface apresenta a descrição da consultora, imagens ilustrativas dos produtos, as categorias ativas do catálogo e os botões "Conheça o catálogo" e "Instagram @taniaaquilco". As entradas são os cliques na navegação, nos botões e nas categorias, que levam o visitante ao catálogo já filtrado.

Figura 13 – Página inicial do protótipo

Fonte: elaborado pelo autor (2026).

#### Catálogo de produtos

A Figura 14 apresenta o catálogo (RF02 e RF03). As entradas são o campo de busca por nome do produto e o filtro por categoria. A saída é a lista de cartões com imagem, nome, categoria e descrição apenas dos produtos ativos; quando nenhum produto é encontrado, é exibida uma mensagem informativa. Conforme combinado na entrevista, não há preços nesta etapa.

Figura 14 – Catálogo de produtos com busca e filtro por categoria

Fonte: elaborado pelo autor (2026).

#### Detalhes do produto

A Figura 15 exibe os detalhes de um produto (RF04 e RF05). A saída reúne imagem, nome, categoria, descrição e o aviso de que as informações dependem de confirmação da cliente. Logo abaixo, o formulário "Fale com a consultora" recebe como entradas nome, e-mail, assunto e mensagem.

Figura 15 – Detalhes do produto e formulário "Fale com a consultora"

Fonte: elaborado pelo autor (2026).

#### Sobre a consultora

A Figura 16 mostra a página institucional (RF01 e RF06). Ela é uma interface de saída, com o texto de apresentação de Tania Cotta, o link para o perfil @taniaaquilco no Instagram e atalhos para o catálogo e para o contato.

Figura 16 – Página "Sobre" da consultora

Fonte: elaborado pelo autor (2026).

#### Contato: validação dos campos

A Figura 17 ilustra a regra de validação do formulário de contato (RF05 e RNF03). Quando um campo obrigatório está vazio ou o e-mail tem formato inválido, o envio é bloqueado, o campo é destacado e uma mensagem de correção aparece abaixo dele. Essa interface corresponde ao caso de uso UC12 (exibir alerta de dado inválido).

Figura 17 – Formulário de contato com alerta de dado inválido

Fonte: elaborado pelo autor (2026).

#### Contato: confirmação de envio

A Figura 18 mostra a saída após o envio de dados válidos: a confirmação "Mensagem enviada" e o botão para enviar outra mensagem. No protótipo, o registro é gravado na tabela simulada mensagens_contato com o indicador lida = falso, o que corresponde ao estado "Nova" do diagrama de estado.

Figura 18 – Confirmação de envio da mensagem de contato

Fonte: elaborado pelo autor (2026).

#### Área administrativa: login

A Figura 19 apresenta o acesso restrito (RF07). As entradas são e-mail e senha; se as credenciais não conferem, a saída é a mensagem "E-mail ou senha inválidos". O protótipo exibe uma credencial de demonstração na tela apenas para facilitar os testes, e essa informação deverá ser removida na versão final, em atenção ao requisito RNF04.

Figura 19 – Tela de login da área administrativa

Fonte: elaborado pelo autor (2026).

#### Área administrativa: gerenciamento

A Figura 20 mostra a tela de gerenciamento (RF08). A saída são as tabelas de produtos e de categorias com a situação de cada item (ativo ou inativo) e as ações de editar e inativar. Os botões "Novo produto" e "Nova categoria" abrem os formulários de cadastro. A tela lembra que os itens são inativados e nunca excluídos, para manter a consistência dos dados.

Figura 20 – Gerenciamento de produtos e categorias na área administrativa

Fonte: elaborado pelo autor (2026).

#### Área administrativa: cadastro de produto

A Figura 21 traz o formulário de cadastro e edição de produto (RF08). As entradas são nome, categoria (escolhida entre as categorias existentes), descrição, endereço da imagem e a opção "Publicado no catálogo". Se o nome estiver vazio ou a categoria não existir, o salvamento é bloqueado e uma mensagem de erro é apresentada.

Figura 21 – Formulário de cadastro de produto na área administrativa

Fonte: elaborado pelo autor (2026).

#### Área administrativa: mensagens recebidas

A Figura 22 apresenta a consulta às mensagens (RF09). A saída lista assunto, nome, e-mail, data e hora e o texto de cada mensagem, com destaque para as novas. A entrada é o botão "Marcar como lida", que muda o estado da mensagem de Nova para Lida.

Figura 22 – Consulta das mensagens recebidas na área administrativa

Fonte: elaborado pelo autor (2026).

#### Versão para smartphone

A Figura 23 mostra o catálogo em uma tela estreita (RNF01). O menu e os campos passam a ocupar uma coluna e os cartões de produto são empilhados, mantendo a leitura e o uso em dispositivos móveis.

Figura 23 – Catálogo exibido em tela de smartphone

Fonte: elaborado pelo autor (2026).

### 1.2.17 Modelagem UML

Para complementar a Engenharia de Requisitos, foram elaborados sete diagramas UML que representam o website sob diferentes pontos de vista: estrutura das classes, funcionalidades por ator, interação entre componentes, ciclo de vida dos objetos, fluxo de atividades, organização modular e implantação física. As Figuras 24 a 30 apresentam cada diagrama, seguido de uma breve explicação.

#### Diagrama de Classes

A Figura 24 apresenta o diagrama de classes. O diagrama de classes representa a estrutura estática do sistema, mostrando as classes, seus atributos, seus métodos e as relações entre elas. Ele organiza o website em três grupos: as entidades de dados, os controladores e o middleware de autenticação.

As entidades são Categoria, Produto, MensagemContato e Usuario. Uma Categoria possui zero ou muitos Produtos (relação de agregação 1 para 0..\*), e cada Produto guarda nome, descrição, URL da imagem e o indicador "ativo", que permite inativá-lo sem apagá-lo do banco. MensagemContato armazena os dados enviados pelo visitante, além do controle de leitura (lida) e da data de criação. Usuario guarda o e-mail e o hash da senha, e é responsável por autenticar a administradora.

Os controladores dividem as responsabilidades: CatalogoController atende a consulta pública de categorias e produtos; ContatoController registra as mensagens; AuthController realiza o login; e AdminController concentra o gerenciamento de categorias, produtos e mensagens, sendo protegido pelo AuthMiddleware, que valida a sessão do usuário.

Figura 24 – Diagrama de classes do website institucional e catálogo Mary Kay

Fonte: elaborado pelo autor (2026).

#### Diagrama de Caso de Uso

A Figura 25 apresenta o diagrama de caso de uso. O diagrama descreve as funcionalidades do sistema do ponto de vista de quem o utiliza, sem entrar em detalhes técnicos. Os casos de uso estão vinculados aos requisitos funcionais (RF01 a RF09) do Quadro 6 e delimitados pela fronteira do sistema.

Há três atores. O Visitante pode visualizar a página inicial (UC01), consultar categorias (UC02), listar produtos da categoria (UC03), ver detalhes do produto (UC04), enviar mensagem de contato (UC05) e acessar o perfil no Instagram (UC06). O Instagram é um sistema externo, ligado ao caso de uso UC06. A Administradora (Tania Cotta) autentica-se (UC08), gerencia categorias (UC09) e produtos (UC10) e consulta as mensagens recebidas (UC11).

As relações de «include» indicam comportamentos obrigatórios: o envio de mensagem inclui a validação dos campos (UC07), e as ações administrativas incluem a autenticação (UC08). A relação de «extend» mostra que o alerta de dado inválido (UC12) ocorre apenas quando a validação encontra um problema.

Figura 25 – Diagrama de caso de uso do website institucional e catálogo de produtos

Fonte: elaborado pelo autor (2026).

#### Diagrama de Sequência

A Figura 26 apresenta o diagrama de sequência. O diagrama mostra, em ordem cronológica, como os participantes trocam mensagens em cada cenário. Os participantes são o Visitante, a Administradora, o Front-end (navegador), a API Node.js/Express e o banco PostgreSQL. São 40 mensagens numeradas, divididas em três cenários.

Cenário 1 – Consulta ao catálogo (RF02, RF03, RF04): o visitante escolhe uma categoria, o front-end faz GET /categorias/{id}/produtos e a API consulta apenas produtos ativos. Se houver produtos, a lista é exibida e o visitante pode abrir os detalhes de um deles; se não houver, é mostrada uma mensagem informativa.

Cenário 2 – Envio de mensagem de contato (RF05): os dados passam por validação em duas camadas, primeiro no front-end e depois na API, que pode responder 400 Bad Request. Estando válidos, a mensagem é gravada na tabela mensagens_contato e a API devolve 201 Created.

Cenário 3 – Login e cadastro de produto (RF07, RF08): a API busca o usuário, compara a senha com o hash armazenado e responde 401 Unauthorized em caso de credenciais inválidas. Se forem válidas, a administradora recebe uma sessão/token e cadastra o produto por uma rota autenticada.

Figura 26 – Diagrama de sequência do catálogo, do contato e da área administrativa

Fonte: elaborado pelo autor (2026).

#### Diagrama de Estado

A Figura 27 apresenta o diagrama de estado. O diagrama apresenta o ciclo de vida de dois objetos importantes do sistema, o Produto e a Mensagem de contato, mostrando em quais estados cada um pode estar e quais eventos provocam a mudança.

Produto: ao ser cadastrado com uma categoria existente, ele nasce no estado Ativo (ativo = true) e fica visível no catálogo público. A administradora pode inativá-lo, passando ao estado Inativo (ativo = false), em que o produto fica oculto, mas preservado no banco de dados. Ele pode ser reativado a qualquer momento.

Mensagem de contato: após o registro de dados válidos, a mensagem entra como Nova (lida = false). Quando a administradora a consulta, passa a Lida (lida = true), encerrando o ciclo.

Figura 27 – Diagrama de estado do produto e da mensagem de contato

Fonte: elaborado pelo autor (2026).

#### Diagrama de Atividade

A Figura 28 apresenta o diagrama de atividade. O diagrama descreve o fluxo da navegação no catálogo e do envio de contato, dividido em duas raias: Visitante e Sistema. Ele mostra quem executa cada passo e onde ocorrem as decisões, complementando o fluxograma lógico da Figura 9.

O fluxo começa quando o visitante acessa o site e o sistema carrega a página inicial e as categorias. Ao escolher uma categoria, o sistema consulta os produtos ativos no PostgreSQL e, conforme haja ou não produtos, exibe a lista com os detalhes ou uma mensagem informativa.

Em seguida, o visitante decide entrar em contato e preenche nome, e-mail, assunto e mensagem. A validação ocorre no front-end e novamente no servidor; se algum dado for inválido, o envio é bloqueado e o campo é destacado, voltando ao preenchimento. Estando tudo correto, a API registra a mensagem no banco e exibe a confirmação de envio.

Figura 28 – Diagrama de atividade da navegação no catálogo e do envio de contato

Fonte: elaborado pelo autor (2026).

#### Diagrama de Componentes

A Figura 29 apresenta o diagrama de componentes. O diagrama mostra a organização modular do sistema e como as partes se comunicam. A arquitetura é dividida em front-end, back-end e banco de dados.

O front-end roda no navegador (HTML5, CSS3 e JavaScript) e é composto por Páginas e Interface, que se apoiam nos módulos Catálogo, Formulários e Administrativo. Todos eles usam um Cliente HTTP para falar com o servidor. A página também possui um link externo para o Instagram @taniaaquilco.

O back-end (Node.js + Express.js) recebe as requisições em HTTPS/JSON pelas Rotas da API, que as encaminham aos controladores (Catálogo, Contato, Auth e Admin). O Middleware de autenticação protege as rotas administrativas. Os controladores usam o componente de acesso a dados (driver PostgreSQL), que se comunica por SQL com o banco, e o componente de validação e tratamento de dados, que garante a qualidade das informações recebidas.

Figura 29 – Diagrama de componentes do front-end, do back-end e do banco de dados

Fonte: elaborado pelo autor (2026).

#### Diagrama de Implantação

A Figura 30 apresenta o diagrama de implantação. O diagrama mostra como o sistema é distribuído fisicamente, ou seja, em quais equipamentos e ambientes cada parte do software é executada.

No computador de desenvolvimento (Intel Core i3, 16 GB de RAM e SSD de 500 GB), o código é escrito no VS Code e versionado com Git, com um ambiente local de Node.js e PostgreSQL para testes. O código é enviado por git push ao GitHub, que aciona o deploy contínuo na plataforma de nuvem Render.

No Render, a aplicação Express.js (API e arquivos estáticos HTML/CSS/JS) roda em um Web Service Node.js, com as credenciais protegidas em variáveis de ambiente, e acessa um PostgreSQL gerenciado, com acesso restrito ao servidor. O visitante acessa o site por um navegador (Chrome, Edge ou Firefox) em computador, tablet ou smartphone, via HTTPS, com resolução de domínio feita pelo DNS. O Instagram permanece como sistema externo acessado por link.

Figura 30 – Diagrama de implantação do website institucional e catálogo Mary Kay

Fonte: elaborado pelo autor (2026).

### 1.2.18 Modelagem do Banco de Dados

A modelagem do banco de dados foi desenvolvida em três níveis de abstração: conceitual, lógico e físico. Ela parte das necessidades levantadas na mini entrevista e da estrutura de tabelas e campos apresentada no Quadro 5 (seção 1.2.7), mantendo os mesmos nomes de entidades e atributos. Os diagramas desta seção foram gerados com a ferramenta Graphviz e o script do modelo físico foi escrito para o PostgreSQL, sistema gerenciador definido para o projeto.

#### Modelo Conceitual

O modelo conceitual representa o domínio do problema sem considerar tecnologia, tipos de dados ou detalhes de implementação. A Figura 31 utiliza a notação de Peter Chen: as entidades aparecem como retângulos, os atributos como elipses (o atributo identificador está sublinhado) e o relacionamento como um losango.

O sistema possui quatro entidades: CATEGORIA, PRODUTO, MENSAGEM_CONTATO e USUARIO. O único relacionamento é "possui", de cardinalidade 1:N: uma categoria possui vários produtos e cada produto pertence a exatamente uma categoria, o que garante a regra de negócio de que todo produto deve estar vinculado a uma categoria existente. As entidades MENSAGEM_CONTATO e USUARIO não se relacionam com as demais: as mensagens são enviadas por visitantes sem cadastro e os usuários representam somente a administradora que acessa a área restrita.

Figura 31 – Modelo conceitual (notação de Chen) do banco de dados do website

Fonte: elaborado pelo autor (2026).

#### Modelo Lógico

O modelo lógico traduz o modelo conceitual para a estrutura relacional, definindo as tabelas, as chaves primárias (PK), a chave estrangeira (FK), as restrições de unicidade (UQ) e os tipos de dados genéricos de cada atributo, ainda sem depender de um sistema gerenciador específico. A Figura 32 apresenta o resultado em notação pé-de-galinha (crow's foot).

Cada entidade virou uma tabela com chave primária própria (id_categoria, id_produto, id_mensagem e id_usuario). O relacionamento 1:N foi implementado pela chave estrangeira id_categoria na tabela produtos, que referencia categorias e é obrigatória (NOT NULL). O e-mail da tabela usuarios é único, pois é usado no login, e a senha é guardada apenas como hash (senha_hash). As tabelas estão na terceira forma normal: os atributos são atômicos e dependem somente da chave primária de sua tabela.

Figura 32 – Modelo lógico (notação pé-de-galinha) do banco de dados do website

Fonte: elaborado pelo autor (2026).

#### Modelo Físico

O modelo físico adapta o modelo lógico ao PostgreSQL, definindo tipos específicos, valores padrão, nomes de restrições e índices. A Figura 33 mostra as tabelas físicas e, na sequência, é apresentado o script SQL de criação do banco.

As chaves primárias usam colunas de identidade (GENERATED ALWAYS AS IDENTITY), que geram os números automaticamente. As colunas ativa, ativo e lida têm valores padrão (verdadeiro, verdadeiro e falso, respectivamente), e as datas de criação recebem CURRENT_TIMESTAMP. A chave estrangeira usa ON DELETE RESTRICT, impedindo apagar uma categoria que ainda tenha produtos, o que é coerente com a regra de inativar em vez de excluir; e ON UPDATE CASCADE, que propaga eventuais alterações do identificador. Foram criados dois índices: idx_produtos_categoria_ativo, que acelera a consulta mais frequente do catálogo (produtos ativos de uma categoria), e idx_mensagens_lida_criada, que facilita a listagem das mensagens não lidas na área administrativa. O script inclui ainda a carga inicial das quatro categorias definidas na entrevista.

Figura 33 – Modelo físico (PostgreSQL) do banco de dados do website

Fonte: elaborado pelo autor (2026).

Script SQL de criação do banco de dados (PostgreSQL):

CREATE TABLE categorias (

id_categoria INTEGER GENERATED ALWAYS AS IDENTITY,

nome VARCHAR(80) NOT NULL,

descricao TEXT,

ativa BOOLEAN NOT NULL DEFAULT TRUE,

CONSTRAINT pk_categorias PRIMARY KEY (id_categoria),

CONSTRAINT uq_categorias_nome UNIQUE (nome)

);

CREATE TABLE produtos (

id_produto INTEGER GENERATED ALWAYS AS IDENTITY,

id_categoria INTEGER NOT NULL,

nome VARCHAR(150) NOT NULL,

descricao TEXT,

imagem_url VARCHAR(500),

ativo BOOLEAN NOT NULL DEFAULT TRUE,

CONSTRAINT pk_produtos PRIMARY KEY (id_produto),

CONSTRAINT fk_produtos_categoria FOREIGN KEY (id_categoria)

REFERENCES categorias (id_categoria)

ON UPDATE CASCADE

ON DELETE RESTRICT

);

CREATE TABLE mensagens_contato (

id_mensagem INTEGER GENERATED ALWAYS AS IDENTITY,

nome VARCHAR(120) NOT NULL,

email VARCHAR(254) NOT NULL,

assunto VARCHAR(150) NOT NULL,

mensagem TEXT NOT NULL,

lida BOOLEAN NOT NULL DEFAULT FALSE,

criada_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

CONSTRAINT pk_mensagens_contato PRIMARY KEY (id_mensagem)

);

CREATE TABLE usuarios (

id_usuario INTEGER GENERATED ALWAYS AS IDENTITY,

nome VARCHAR(120) NOT NULL,

email VARCHAR(254) NOT NULL,

senha_hash VARCHAR(255) NOT NULL,

criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

CONSTRAINT pk_usuarios PRIMARY KEY (id_usuario),

CONSTRAINT uq_usuarios_email UNIQUE (email)

);

\-- Índices de apoio às consultas mais frequentes

CREATE INDEX idx_produtos_categoria_ativo

ON produtos (id_categoria, ativo);

CREATE INDEX idx_mensagens_lida_criada

ON mensagens_contato (lida, criada_em DESC);

\-- Carga inicial das categorias definidas na entrevista

INSERT INTO categorias (nome) VALUES

('Cuidados com a pele'),

('Cuidados corporais'),

('Fragrâncias'),

('Maquiagem');

Fonte: elaborado pelo autor (2026).

### 1.2.19 Implementação do Software

Esta seção apresenta a implementação do website institucional e catálogo de produtos da consultora Tania Cotta, desenvolvida a partir dos requisitos (Quadro 6), da lógica de programação (seção 1.2.6), da estrutura de dados (Quadro 5 e seção 1.2.18) e do protótipo das interfaces definidos nas seções anteriores. Foram mantidos os mesmos nomes de tabelas, campos, regras de negócio e tecnologias previstos no planejamento: HTML5, CSS3 e JavaScript no front-end; Node.js com Express.js no back-end; e PostgreSQL para a persistência dos dados.

#### 1.2.19.1 Apresentação do código de programação

O código-fonte completo do sistema é apresentado nas subseções seguintes, organizado por camada. O back-end expõe uma API REST sob o prefixo /api, que atende o front-end público (catálogo e formulário de contato) e a área administrativa (login, categorias, produtos e mensagens). Os textos exibidos ao usuário estão em português e os comentários do código explicam as regras de negócio e os cuidados de segurança adotados.

#### Organização do projeto

O Quadro 11 lista os arquivos que compõem o sistema e a função de cada um. O script de criação do banco de dados (tabelas, restrições, índices e carga das categorias) é o apresentado na seção 1.2.18 e deve ser executado no PostgreSQL antes de iniciar o servidor.

Quadro 11 – Arquivos do projeto e suas funções

| **Arquivo** | **Função** |
| --- | --- |
| package.json | Dependências e scripts de execução |
| .env.example | Modelo das variáveis de ambiente (porta, banco e segredo) |
| src/db.js | Conexão com o PostgreSQL e consultas parametrizadas |
| src/validacao.js | Limpeza e validação dos dados no servidor |
| src/middleware/auth.js | Proteção das rotas administrativas |
| src/routes/catalogo.js | Rotas públicas de categorias e produtos |
| src/routes/contato.js | Rota de envio da mensagem de contato |
| src/routes/auth.js | Login, logout e verificação de sessão |
| src/routes/admin.js | Gerenciamento de categorias, produtos e mensagens |
| src/server.js | Inicialização do servidor e configuração geral |
| scripts/criar-admin.js | Criação do usuário administrador com senha em hash |
| public/index.html | Página pública: início, catálogo e contato |
| public/css/estilo.css | Estilos responsivos e acessíveis |
| public/js/app.js | Lógica do catálogo e do formulário de contato |
| public/admin.html | Página da área administrativa |
| public/js/admin.js | Lógica da área administrativa |

Fonte: elaborado pelo autor (2026).

#### Execução do sistema

Com o Node.js e o PostgreSQL instalados, o sistema é executado pelos comandos do Código 1. O arquivo .env, criado a partir do modelo apresentado adiante, guarda a conexão com o banco e o segredo da sessão, que nunca são gravados no código.

Código 1 – Comandos para instalar e executar o sistema

\# 1. instalar as dependências

npm install

\# 2. criar o banco e executar o script SQL da seção 1.2.18 (salvo como banco.sql)

createdb site_tania

psql -d site_tania -f banco.sql

\# 3. copiar o modelo e preencher DATABASE_URL e JWT_SECRET

cp .env.example .env

\# 4. criar a administradora (senha com no mínimo 8 caracteres)

npm run criar-admin -- "Tania Cotta" email@exemplo.com "SenhaForte123"

\# 5. iniciar o servidor

npm start

\# site público: http://localhost:3000

\# administração: http://localhost:3000/admin.html

Fonte: elaborado pelo autor (2026).

#### Configuração do projeto

**package.json:** declara as dependências do back-end: Express (servidor e rotas), pg (PostgreSQL), bcryptjs (hash de senhas), jsonwebtoken e cookie-parser (sessão), helmet (cabeçalhos de segurança), express-rate-limit (limite de tentativas de login) e dotenv (variáveis de ambiente).

Código 2 – package.json – dependências e scripts

{

"name": "site-tania-cotta",

"version": "1.0.0",

"description": "Website institucional e catálogo de produtos - Tania Cotta",

"main": "src/server.js",

"scripts": {

"start": "node src/server.js",

"criar-admin": "node scripts/criar-admin.js"

},

"engines": { "node": ">=18" },

"dependencies": {

"bcryptjs": "^2.4.3",

"cookie-parser": "^1.4.7",

"dotenv": "^16.4.5",

"express": "^5.1.0",

"express-rate-limit": "^7.4.0",

"helmet": "^8.0.0",

"jsonwebtoken": "^9.0.2",

"pg": "^8.12.0"

}

}

Fonte: elaborado pelo autor (2026).

**.env.example:** modelo das variáveis de ambiente. O arquivo real (.env) não deve ser enviado ao repositório.

Código 3 – .env.example – variáveis de ambiente

PORT=3000

NODE_ENV=development

DATABASE_URL=postgresql://usuario:senha@localhost:5432/site_tania

DB_SSL=false

JWT_SECRET=troque-por-um-segredo-longo-e-aleatorio

Fonte: elaborado pelo autor (2026).

#### Back-end: acesso ao banco, validação e autenticação

**src/db.js:** cria o pool de conexões com o PostgreSQL. Todas as consultas do sistema usam parâmetros ($1, $2...), o que impede a injeção de SQL.

Código 4 – src/db.js – conexão com o PostgreSQL

const { Pool } = require('pg');

// A conexão usa apenas variáveis de ambiente: nenhuma credencial fica no código.

const pool = new Pool({

connectionString: process.env.DATABASE_URL,

ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,

});

// Consultas parametrizadas ($1, $2...) evitam SQL Injection.

function query(texto, parametros) {

return pool.query(texto, parametros);

}

module.exports = { query };

Fonte: elaborado pelo autor (2026).

**src/validacao.js:** reúne a validação feita no servidor (RNF03). Cada função remove caracteres de controle, apara os espaços, limita o tamanho dos textos e devolve os dados limpos e os erros por campo. É essa camada que aplica a regra lógica do formulário de contato: campo obrigatório vazio ou e-mail com formato inválido bloqueia o envio.

Código 5 – src/validacao.js – limpeza e validação dos dados

const EMAIL_RE = /^\[^\\s@\]+@\[^\\s@\]+\\.\[^\\s@\]+$/;

const CONTROLE_RE = /\[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F\]/g;

// Remove caracteres de controle, apara espaços e limita o tamanho do texto.

function limpar(valor, max) {

return String(valor ?? '').replace(CONTROLE_RE, '').trim().slice(0, max);

}

function resultado(dados, erros) {

return { dados, erros, valido: Object.keys(erros).length === 0 };

}

function validarContato(corpo) {

const dados = {

nome: limpar(corpo.nome, 120),

email: limpar(corpo.email, 254).toLowerCase(),

assunto: limpar(corpo.assunto, 150),

mensagem: limpar(corpo.mensagem, 2000),

};

const erros = {};

if (!dados.nome) erros.nome = 'Informe o seu nome.';

if (!dados.email) erros.email = 'Informe o seu e-mail.';

else if (!EMAIL_RE.test(dados.email)) erros.email = 'Informe um e-mail válido.';

if (!dados.assunto) erros.assunto = 'Informe o assunto.';

if (!dados.mensagem) erros.mensagem = 'Escreva a sua mensagem.';

return resultado(dados, erros);

}

function validarCategoria(corpo) {

const dados = {

nome: limpar(corpo.nome, 80),

descricao: limpar(corpo.descricao, 500) || null,

ativa: corpo.ativa === undefined ? true : Boolean(corpo.ativa),

};

const erros = {};

if (!dados.nome) erros.nome = 'Informe o nome da categoria.';

return resultado(dados, erros);

}

function validarProduto(corpo) {

const dados = {

id_categoria: Number.parseInt(corpo.id_categoria, 10),

nome: limpar(corpo.nome, 150),

descricao: limpar(corpo.descricao, 2000) || null,

imagem_url: limpar(corpo.imagem_url, 500) || null,

ativo: corpo.ativo === undefined ? true : Boolean(corpo.ativo),

};

const erros = {};

if (!Number.isInteger(dados.id_categoria) || dados.id_categoria < 1)

erros.id_categoria = 'Escolha uma categoria.';

if (!dados.nome) erros.nome = 'Informe o nome do produto.';

if (dados.imagem_url && !/^(https?:\\/\\/|\\/(?!\\/))/i.test(dados.imagem_url))

erros.imagem_url = 'Use um endereço iniciado por http://, https:// ou /.';

return resultado(dados, erros);

}

// Aceita apenas números inteiros positivos (rejeita "1;DROP", "-1", "abc")

function lerId(valor) {

if (!/^\\d{1,9}$/.test(String(valor))) return null;

const id = Number(valor);

return id > 0 ? id : null;

}

module.exports = {

limpar, validarContato, validarCategoria, validarProduto, lerId,

};

Fonte: elaborado pelo autor (2026).

**src/middleware/auth.js:** verifica o token da sessão, guardado em cookie httpOnly. Sem token válido, a rota administrativa responde 401 (Unauthorized), conforme o diagrama de sequência da Figura 26.

Código 6 – src/middleware/auth.js – proteção das rotas administrativas

const jwt = require('jsonwebtoken');

// Protege as rotas administrativas: exige um token válido no cookie httpOnly.

function exigirAdmin(req, res, next) {

const token = req.cookies && req.cookies.token;

if (!token) {

return res.status(401).json({ erro: 'Acesso restrito. Faça login.' });

}

try {

req.usuario = jwt.verify(token, process.env.JWT_SECRET);

return next();

} catch (e) {

return res.status(401).json({ erro: 'Sessão inválida ou expirada.' });

}

}

module.exports = { exigirAdmin };

Fonte: elaborado pelo autor (2026).

#### Back-end: rotas da API

**src/routes/catalogo.js:** rotas públicas de leitura (GET). Somente produtos e categorias ativos são retornados, cumprindo a regra de negócio do catálogo (RF02, RF03 e RF04).

Código 7 – src/routes/catalogo.js – consulta pública ao catálogo

const express = require('express');

const db = require('../db');

const { lerId } = require('../validacao');

const router = express.Router();

// RF02 - lista as categorias visíveis

router.get('/categorias', async (req, res) => {

const r = await db.query(

\`SELECT id_categoria, nome, descricao

FROM categorias WHERE ativa = TRUE ORDER BY nome\`);

res.json(r.rows);

});

// RF03 - lista somente os produtos ativos de uma categoria

router.get('/categorias/:id/produtos', async (req, res) => {

const id = lerId(req.params.id);

if (!id) return res.status(400).json({ erro: 'Categoria inválida.' });

const r = await db.query(

\`SELECT p.id_produto, p.nome, p.descricao, p.imagem_url

FROM produtos p

JOIN categorias c ON c.id_categoria = p.id_categoria

WHERE p.id_categoria = $1 AND p.ativo = TRUE AND c.ativa = TRUE

ORDER BY p.nome\`, \[id\]);

res.json(r.rows);

});

// RF04 - detalhes de um produto ativo

router.get('/produtos/:id', async (req, res) => {

const id = lerId(req.params.id);

if (!id) return res.status(400).json({ erro: 'Produto inválido.' });

const r = await db.query(

\`SELECT p.id_produto, p.nome, p.descricao, p.imagem_url,

c.nome AS categoria

FROM produtos p

JOIN categorias c ON c.id_categoria = p.id_categoria

WHERE p.id_produto = $1 AND p.ativo = TRUE AND c.ativa = TRUE\`, \[id\]);

if (r.rowCount === 0) {

return res.status(404).json({ erro: 'Produto não encontrado.' });

}

res.json(r.rows\[0\]);

});

module.exports = router;

Fonte: elaborado pelo autor (2026).

**src/routes/contato.js:** recebe o formulário de contato (RF05). Os dados são validados novamente no servidor; se forem válidos, a mensagem é gravada em mensagens_contato e a API responde 201 (Created); caso contrário, responde 400 (Bad Request) indicando cada campo inválido.

Código 8 – src/routes/contato.js – envio da mensagem de contato

const express = require('express');

const db = require('../db');

const { validarContato } = require('../validacao');

const router = express.Router();

// RF05 - registra a mensagem após repetir a validação no servidor

router.post('/', async (req, res) => {

const { dados, erros, valido } = validarContato(req.body || {});

if (!valido) {

return res.status(400).json({ erro: 'Dados inválidos.', campos: erros });

}

await db.query(

\`INSERT INTO mensagens_contato (nome, email, assunto, mensagem)

VALUES ($1, $2, $3, $4)\`,

\[dados.nome, dados.email, dados.assunto, dados.mensagem\]);

res.status(201).json({ mensagem: 'Mensagem enviada com sucesso.' });

});

module.exports = router;

Fonte: elaborado pelo autor (2026).

**src/routes/auth.js:** login do administrador (RF07). A senha informada é comparada com o hash armazenado (bcrypt); a resposta é a mesma para e-mail inexistente e senha incorreta, e há limite de tentativas por endereço. Em caso de sucesso, é emitido um token com validade de duas horas.

Código 9 – src/routes/auth.js – login, logout e sessão

const express = require('express');

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const rateLimit = require('express-rate-limit');

const db = require('../db');

const { limpar } = require('../validacao');

const { exigirAdmin } = require('../middleware/auth');

const router = express.Router();

const DUAS_HORAS = 2 \* 60 \* 60 \* 1000;

// Limita tentativas de login para dificultar ataques de força bruta

const limitarLogin = rateLimit({

windowMs: 15 \* 60 \* 1000,

limit: 10,

message: { erro: 'Muitas tentativas. Aguarde alguns minutos.' },

});

// Hash fictício: mantém o tempo de resposta quando o e-mail não existe

const HASH_FALSO = bcrypt.hashSync('senha-inexistente', 10);

// RF07 - login do administrador

router.post('/login', limitarLogin, async (req, res) => {

const email = limpar((req.body || {}).email, 254).toLowerCase();

const senha = String((req.body || {}).senha || '');

if (!email || !senha) {

return res.status(400).json({ erro: 'Informe e-mail e senha.' });

}

const r = await db.query(

'SELECT id_usuario, nome, senha_hash FROM usuarios WHERE email = $1',

\[email\]);

const usuario = r.rows\[0\];

const confere = await bcrypt.compare(

senha, usuario ? usuario.senha_hash : HASH_FALSO);

if (!usuario || !confere) {

return res.status(401).json({ erro: 'Credenciais inválidas.' });

}

const token = jwt.sign(

{ id: usuario.id_usuario, nome: usuario.nome },

process.env.JWT_SECRET, { expiresIn: '2h' });

res.cookie('token', token, {

httpOnly: true,

sameSite: 'strict',

secure: process.env.NODE_ENV === 'production',

maxAge: DUAS_HORAS,

});

res.json({ nome: usuario.nome });

});

router.post('/logout', (req, res) => {

res.clearCookie('token');

res.json({ mensagem: 'Sessão encerrada.' });

});

// Informa ao front-end se há sessão ativa

router.get('/sessao', exigirAdmin, (req, res) => {

res.json({ nome: req.usuario.nome });

});

module.exports = router;

Fonte: elaborado pelo autor (2026).

**src/routes/admin.js:** rotas restritas à administradora: cadastro, edição e inativação de categorias e produtos (RF08) e consulta das mensagens recebidas (RF09). A exclusão de produto é lógica (ativo = FALSE), preservando a consistência dos dados, e os erros do banco (categoria inexistente ou nome duplicado) são traduzidos em mensagens claras.

Código 10 – src/routes/admin.js – área administrativa

const express = require('express');

const db = require('../db');

const { exigirAdmin } = require('../middleware/auth');

const {

validarCategoria, validarProduto, lerId,

} = require('../validacao');

const router = express.Router();

router.use(exigirAdmin); // RNF04: todas as rotas abaixo exigem login

function recusar(res, erros) {

return res.status(400).json({ erro: 'Dados inválidos.', campos: erros });

}

// Traduz erros do PostgreSQL em respostas compreensíveis

function tratarErroBanco(e, res) {

if (e.code === '23503') {

return res.status(400).json({ erro: 'A categoria informada não existe.' });

}

if (e.code === '23505') {

return res.status(409).json({ erro: 'Já existe um registro com esse nome.' });

}

throw e;

}

/\* ---------- Categorias (RF08) ---------- \*/

router.get('/categorias', async (req, res) => {

const r = await db.query('SELECT \* FROM categorias ORDER BY nome');

res.json(r.rows);

});

router.post('/categorias', async (req, res) => {

const { dados, erros, valido } = validarCategoria(req.body || {});

if (!valido) return recusar(res, erros);

try {

const r = await db.query(

\`INSERT INTO categorias (nome, descricao, ativa)

VALUES ($1, $2, $3) RETURNING \*\`,

\[dados.nome, dados.descricao, dados.ativa\]);

res.status(201).json(r.rows\[0\]);

} catch (e) { tratarErroBanco(e, res); }

});

router.put('/categorias/:id', async (req, res) => {

const id = lerId(req.params.id);

const { dados, erros, valido } = validarCategoria(req.body || {});

if (!id) return res.status(400).json({ erro: 'Categoria inválida.' });

if (!valido) return recusar(res, erros);

try {

const r = await db.query(

\`UPDATE categorias SET nome = $1, descricao = $2, ativa = $3

WHERE id_categoria = $4 RETURNING \*\`,

\[dados.nome, dados.descricao, dados.ativa, id\]);

if (r.rowCount === 0) {

return res.status(404).json({ erro: 'Categoria não encontrada.' });

}

res.json(r.rows\[0\]);

} catch (e) { tratarErroBanco(e, res); }

});

/\* ---------- Produtos (RF08) ---------- \*/

router.get('/produtos', async (req, res) => {

const r = await db.query(

\`SELECT p.\*, c.nome AS categoria

FROM produtos p JOIN categorias c USING (id_categoria)

ORDER BY p.nome\`);

res.json(r.rows);

});

router.post('/produtos', async (req, res) => {

const { dados, erros, valido } = validarProduto(req.body || {});

if (!valido) return recusar(res, erros);

try {

const r = await db.query(

\`INSERT INTO produtos

(id_categoria, nome, descricao, imagem_url, ativo)

VALUES ($1, $2, $3, $4, $5) RETURNING \*\`,

\[dados.id_categoria, dados.nome, dados.descricao,

dados.imagem_url, dados.ativo\]);

res.status(201).json(r.rows\[0\]);

} catch (e) { tratarErroBanco(e, res); }

});

router.put('/produtos/:id', async (req, res) => {

const id = lerId(req.params.id);

const { dados, erros, valido } = validarProduto(req.body || {});

if (!id) return res.status(400).json({ erro: 'Produto inválido.' });

if (!valido) return recusar(res, erros);

try {

const r = await db.query(

\`UPDATE produtos SET id_categoria = $1, nome = $2, descricao = $3,

imagem_url = $4, ativo = $5

WHERE id_produto = $6 RETURNING \*\`,

\[dados.id_categoria, dados.nome, dados.descricao,

dados.imagem_url, dados.ativo, id\]);

if (r.rowCount === 0) {

return res.status(404).json({ erro: 'Produto não encontrado.' });

}

res.json(r.rows\[0\]);

} catch (e) { tratarErroBanco(e, res); }

});

// Inativação lógica: o produto deixa de aparecer, mas não é apagado

router.delete('/produtos/:id', async (req, res) => {

const id = lerId(req.params.id);

if (!id) return res.status(400).json({ erro: 'Produto inválido.' });

const r = await db.query(

'UPDATE produtos SET ativo = FALSE WHERE id_produto = $1', \[id\]);

if (r.rowCount === 0) {

return res.status(404).json({ erro: 'Produto não encontrado.' });

}

res.json({ mensagem: 'Produto inativado.' });

});

/\* ---------- Mensagens de contato (RF09) ---------- \*/

router.get('/mensagens', async (req, res) => {

const r = await db.query(

'SELECT \* FROM mensagens_contato ORDER BY lida, criada_em DESC');

res.json(r.rows);

});

router.put('/mensagens/:id/lida', async (req, res) => {

const id = lerId(req.params.id);

if (!id) return res.status(400).json({ erro: 'Mensagem inválida.' });

const r = await db.query(

'UPDATE mensagens_contato SET lida = TRUE WHERE id_mensagem = $1', \[id\]);

if (r.rowCount === 0) {

return res.status(404).json({ erro: 'Mensagem não encontrada.' });

}

res.json({ mensagem: 'Mensagem marcada como lida.' });

});

module.exports = router;

Fonte: elaborado pelo autor (2026).

#### Back-end: servidor e criação do administrador

**src/server.js:** ponto de entrada do sistema. Configura os cabeçalhos de segurança, o recebimento de JSON, a entrega dos arquivos do front-end, as rotas da API e o tratamento de exceções, que devolve ao visitante uma mensagem genérica sem expor detalhes internos.

Código 11 – src/server.js – inicialização do servidor

require('dotenv').config();

const path = require('path');

const express = require('express');

const helmet = require('helmet');

const cookieParser = require('cookie-parser');

const catalogo = require('./routes/catalogo');

const contato = require('./routes/contato');

const auth = require('./routes/auth');

const admin = require('./routes/admin');

if (!process.env.JWT_SECRET || !process.env.DATABASE_URL) {

console.error('Defina DATABASE_URL e JWT_SECRET no arquivo .env');

process.exit(1);

}

const app = express();

app.set('trust proxy', 1); // necessário atrás do proxy do Render (HTTPS)

app.disable('x-powered-by');

// Cabeçalhos de segurança; imagens externas (https) são permitidas no catálogo

app.use(helmet({

contentSecurityPolicy: {

directives: {

...helmet.contentSecurityPolicy.getDefaultDirectives(),

'img-src': \["'self'", 'data:', 'https:'\],

},

},

}));

app.use(express.json({ limit: '20kb' }));

app.use(cookieParser());

// Front-end estático (HTML, CSS e JavaScript)

app.use(express.static(path.join(\__dirname, '..', 'public')));

// API

app.use('/api', catalogo);

app.use('/api/contato', contato);

app.use('/api/auth', auth);

app.use('/api/admin', admin);

app.use('/api', (req, res) => {

res.status(404).json({ erro: 'Rota não encontrada.' });

});

// Tratamento de exceções: o visitante nunca recebe detalhes internos

app.use((err, req, res, next) => {

if (err.type === 'entity.parse.failed') {

return res.status(400).json({ erro: 'Requisição inválida.' });

}

console.error(err);

res.status(500).json({

erro: 'Não foi possível concluir a solicitação. Tente novamente.',

});

});

const porta = process.env.PORT || 3000;

app.listen(porta, () => console.log(\`Servidor em http://localhost:${porta}\`));

Fonte: elaborado pelo autor (2026).

**scripts/criar-admin.js:** cadastra o usuário administrador gravando somente o hash da senha (RNF04).

Código 12 – scripts/criar-admin.js – criação do administrador

// Uso: npm run criar-admin -- "Nome" email@exemplo.com "SenhaForte123"

require('dotenv').config();

const bcrypt = require('bcryptjs');

const db = require('../src/db');

async function main() {

const \[nome, email, senha\] = process.argv.slice(2);

if (!nome || !email || !senha || senha.length < 8) {

console.error('Informe nome, e-mail e senha (mínimo de 8 caracteres).');

process.exit(1);

}

const hash = await bcrypt.hash(senha, 12); // a senha nunca é gravada pura

await db.query(

\`INSERT INTO usuarios (nome, email, senha_hash) VALUES ($1, $2, $3)\`,

\[nome, email.toLowerCase(), hash\]);

console.log('Administrador criado com sucesso.');

process.exit(0);

}

main().catch((e) => {

console.error('Erro ao criar administrador:', e.message);

process.exit(1);

});

Fonte: elaborado pelo autor (2026).

#### Front-end: página pública

**public/index.html:** estrutura da página com apresentação da consultora, catálogo por categorias, formulário de contato, janela de detalhes do produto e link para o Instagram @taniaaquilco (RF01 e RF06). Os campos têm rótulos associados e mensagens de erro vinculadas, em atenção à acessibilidade (RNF02).

Código 13 – public/index.html – página pública

&lt;!DOCTYPE html&gt;

&lt;html lang="pt-BR"&gt;

&lt;head&gt;

&lt;meta charset="UTF-8"&gt;

&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;

&lt;title&gt;Tania Cotta | Consultora de Beleza Mary Kay&lt;/title&gt;

&lt;meta name="description" content="Catálogo de produtos Mary Kay por categoria."&gt;

&lt;link rel="stylesheet" href="/css/estilo.css"&gt;

&lt;/head&gt;

&lt;body&gt;

&lt;a class="pular" href="#catalogo"&gt;Ir para o catálogo&lt;/a&gt;

&lt;header class="topo"&gt;

&lt;strong&gt;Tania Cotta&lt;/strong&gt;

&lt;nav aria-label="Principal"&gt;

&lt;a href="#inicio"&gt;Início&lt;/a&gt;

&lt;a href="#catalogo"&gt;Catálogo&lt;/a&gt;

&lt;a href="#contato"&gt;Contato&lt;/a&gt;

&lt;/nav&gt;

&lt;/header&gt;

&lt;main&gt;

&lt;section id="inicio" class="hero"&gt;

&lt;h1&gt;Tania Cotta&lt;/h1&gt;

&lt;p&gt;Consultora de Beleza e Bem-Estar Mary Kay. Conheça as linhas de

cuidados com a pele, cuidados corporais, fragrâncias e maquiagem.&lt;/p&gt;

&lt;a class="botao" href="#catalogo"&gt;Ver catálogo&lt;/a&gt;

&lt;/section&gt;

&lt;section id="catalogo" aria-labelledby="t-catalogo"&gt;

&lt;h2 id="t-catalogo"&gt;Catálogo de produtos&lt;/h2&gt;

<div id="categorias" class="categorias" role="group"

aria-label="Categorias">&lt;/div&gt;

&lt;p id="aviso-catalogo" role="status" aria-live="polite"&gt;&lt;/p&gt;

&lt;div id="produtos" class="grade"&gt;&lt;/div&gt;

&lt;/section&gt;

&lt;section id="contato" aria-labelledby="t-contato"&gt;

&lt;h2 id="t-contato"&gt;Fale com a consultora&lt;/h2&gt;

&lt;form id="form-contato" novalidate&gt;

&lt;div class="campo"&gt;

&lt;label for="nome"&gt;Nome&lt;/label&gt;

<input id="nome" name="nome" maxlength="120" required

autocomplete="name" aria-describedby="erro-nome">

&lt;span id="erro-nome" class="erro"&gt;&lt;/span&gt;

&lt;/div&gt;

&lt;div class="campo"&gt;

&lt;label for="email"&gt;E-mail&lt;/label&gt;

<input id="email" name="email" type="email" maxlength="254"

required autocomplete="email" aria-describedby="erro-email">

&lt;span id="erro-email" class="erro"&gt;&lt;/span&gt;

&lt;/div&gt;

&lt;div class="campo"&gt;

&lt;label for="assunto"&gt;Assunto&lt;/label&gt;

<input id="assunto" name="assunto" maxlength="150" required

aria-describedby="erro-assunto">

&lt;span id="erro-assunto" class="erro"&gt;&lt;/span&gt;

&lt;/div&gt;

&lt;div class="campo"&gt;

&lt;label for="mensagem"&gt;Mensagem&lt;/label&gt;

<textarea id="mensagem" name="mensagem" rows="5" maxlength="2000"

required aria-describedby="erro-mensagem">&lt;/textarea&gt;

&lt;span id="erro-mensagem" class="erro"&gt;&lt;/span&gt;

&lt;/div&gt;

&lt;button class="botao" type="submit"&gt;Enviar mensagem&lt;/button&gt;

&lt;p id="retorno-contato" role="status" aria-live="polite"&gt;&lt;/p&gt;

&lt;/form&gt;

&lt;/section&gt;

&lt;/main&gt;

&lt;dialog id="detalhe" aria-labelledby="det-nome"&gt;

&lt;img id="det-imagem" alt=""&gt;

&lt;h3 id="det-nome"&gt;&lt;/h3&gt;

&lt;p id="det-categoria" class="etiqueta"&gt;&lt;/p&gt;

&lt;p id="det-descricao"&gt;&lt;/p&gt;

&lt;button class="botao" id="det-fechar" type="button"&gt;Fechar&lt;/button&gt;

&lt;/dialog&gt;

&lt;footer class="rodape"&gt;

&lt;p&gt;Instagram:

<a href="https://www.instagram.com/taniaaquilco" target="\_blank"

rel="noopener noreferrer">@taniaaquilco&lt;/a&gt;&lt;/p&gt;

&lt;/footer&gt;

&lt;script src="/js/app.js"&gt;&lt;/script&gt;

&lt;/body&gt;

&lt;/html&gt;

Fonte: elaborado pelo autor (2026).

**public/css/estilo.css:** estilos do site. O layout é responsivo (grade que se adapta à largura da tela), os botões e links mantêm contraste adequado e o foco do teclado é visível (RNF01 e RNF02). Campos inválidos recebem borda e fundo destacados.

Código 14 – public/css/estilo.css – estilos responsivos

:root {

\--rosa: #b0285c;

\--rosa-escuro: #8a1d48;

\--fundo: #fff8fa;

\--texto: #2b2b2b;

\--borda: #e6cdd6;

}

\* { box-sizing: border-box; }

body {

margin: 0; font-family: Arial, Helvetica, sans-serif;

color: var(--texto); background: var(--fundo); line-height: 1.5;

}

.pular { position: absolute; left: -999px; }

.pular:focus { left: 8px; top: 8px; background: #fff; padding: 8px; }

.topo {

display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: center;

justify-content: space-between; padding: 12px 5vw;

background: #fff; border-bottom: 1px solid var(--borda);

}

.topo nav a { margin-right: 16px; color: var(--rosa-escuro); }

main { padding: 0 5vw 32px; max-width: 1100px; margin: 0 auto; }

.hero { text-align: center; padding: 48px 0 32px; }

.hero h1 { color: var(--rosa-escuro); margin-bottom: 8px; }

h2 { color: var(--rosa-escuro); margin-top: 40px; }

a { color: var(--rosa-escuro); }

a:focus-visible, button:focus-visible, input:focus-visible,

textarea:focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }

.botao {

display: inline-block; background: var(--rosa); color: #fff; border: 0;

padding: 10px 20px; border-radius: 6px; cursor: pointer;

font-size: 1rem; text-decoration: none;

}

.botao:hover { background: var(--rosa-escuro); }

.categorias { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }

.categorias button {

background: #fff; color: var(--rosa-escuro); border: 2px solid var(--rosa);

padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 1rem;

}

.categorias button\[aria-pressed="true"\] { background: var(--rosa); color: #fff; }

.grade {

display: grid; gap: 16px;

grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

}

.cartao {

background: #fff; border: 1px solid var(--borda); border-radius: 8px;

padding: 12px; text-align: left; cursor: pointer; font: inherit;

}

.cartao img {

width: 100%; height: 160px; object-fit: cover; border-radius: 6px;

background: #f3e6eb;

}

.cartao h3 { margin: 8px 0 4px; font-size: 1.05rem; }

.campo { margin-bottom: 14px; display: flex; flex-direction: column; }

label { font-weight: bold; margin-bottom: 4px; }

input, textarea {

padding: 10px; border: 1px solid #8c6b78; border-radius: 6px; font: inherit;

}

input\[aria-invalid="true"\], textarea\[aria-invalid="true"\] {

border: 2px solid #b00020; background: #fff0f2;

}

.erro { color: #b00020; font-size: 0.9rem; min-height: 1.2em; }

dialog { max-width: 480px; border: 1px solid var(--borda); border-radius: 8px; }

dialog img { max-width: 100%; border-radius: 6px; }

dialog::backdrop { background: rgba(0, 0, 0, 0.5); }

.etiqueta { color: var(--rosa-escuro); font-weight: bold; }

.rodape { text-align: center; padding: 24px; border-top: 1px solid var(--borda); }

@media (max-width: 600px) {

.grade { grid-template-columns: 1fr 1fr; }

.cartao img { height: 120px; }

}

Fonte: elaborado pelo autor (2026).

**public/js/app.js:** carrega as categorias, exibe os produtos da categoria escolhida, abre os detalhes do produto e valida o formulário antes do envio. Os textos recebidos da API são inseridos com textContent, e não como HTML, o que evita a execução de código malicioso (XSS). Quando a API está indisponível, o visitante é orientado a tentar novamente ou a usar o Instagram.

Código 15 – public/js/app.js – catálogo e formulário de contato

const $ = (seletor) => document.querySelector(seletor);

const CAMPOS = \['nome', 'email', 'assunto', 'mensagem'\];

const EMAIL_RE = /^\[^\\s@\]+@\[^\\s@\]+\\.\[^\\s@\]+$/;

const IMAGEM_PADRAO = 'data:image/svg+xml;utf8,' + encodeURIComponent(

'&lt;svg xmlns="http://www.w3.org/2000/svg" width="200" height="160"&gt;' +

'&lt;rect width="100%" height="100%" fill="#f3e6eb"/&gt;&lt;/svg&gt;');

// Chamada genérica à API; transforma respostas de erro em exceções

async function api(url, opcoes) {

const resposta = await fetch(url, opcoes);

const dados = await resposta.json().catch(() => ({}));

if (!resposta.ok) {

const erro = new Error(dados.erro || 'Não foi possível concluir.');

erro.campos = dados.campos || {};

throw erro;

}

return dados;

}

// Os textos são inseridos com textContent (nunca innerHTML): evita XSS

function criar(tag, texto, classe) {

const el = document.createElement(tag);

if (texto) el.textContent = texto;

if (classe) el.className = classe;

return el;

}

/\* ---------- Catálogo (RF02, RF03, RF04) ---------- \*/

async function carregarCategorias() {

try {

const categorias = await api('/api/categorias');

const area = $('#categorias');

categorias.forEach((cat) => {

const botao = criar('button', cat.nome);

botao.type = 'button';

botao.setAttribute('aria-pressed', 'false');

botao.addEventListener('click', () => selecionarCategoria(cat, botao));

area.appendChild(botao);

});

if (categorias.length === 0) {

$('#aviso-catalogo').textContent = 'Nenhuma categoria disponível.';

}

} catch (e) {

$('#aviso-catalogo').textContent =

'Não foi possível carregar o catálogo. Tente novamente ou visite o ' +

'Instagram @taniaaquilco.';

}

}

async function selecionarCategoria(categoria, botao) {

document.querySelectorAll('#categorias button')

.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));

const aviso = $('#aviso-catalogo');

const grade = $('#produtos');

grade.replaceChildren();

aviso.textContent = 'Carregando produtos...';

try {

const url = \`/api/categorias/${categoria.id_categoria}/produtos\`;

const produtos = await api(url);

aviso.textContent = produtos.length === 0

? 'Ainda não há produtos ativos nesta categoria.' : '';

produtos.forEach((p) => grade.appendChild(criarCartao(p)));

} catch (e) {

aviso.textContent = 'Não foi possível carregar os produtos. Tente novamente.';

}

}

function criarCartao(produto) {

const cartao = criar('button', '', 'cartao');

cartao.type = 'button';

const img = criar('img');

img.src = produto.imagem_url || IMAGEM_PADRAO;

img.alt = produto.nome;

img.loading = 'lazy';

cartao.append(img, criar('h3', produto.nome));

cartao.addEventListener('click', () => abrirDetalhe(produto.id_produto));

return cartao;

}

async function abrirDetalhe(id) {

try {

const p = await api(\`/api/produtos/${id}\`);

$('#det-imagem').src = p.imagem_url || IMAGEM_PADRAO;

$('#det-imagem').alt = p.nome;

$('#det-nome').textContent = p.nome;

$('#det-categoria').textContent = p.categoria;

$('#det-descricao').textContent = p.descricao || 'Sem descrição.';

$('#detalhe').showModal();

} catch (e) {

$('#aviso-catalogo').textContent = e.message;

}

}

/\* ---------- Formulário de contato (RF05) ---------- \*/

function mostrarErro(campo, mensagem) {

const entrada = $('#' + campo);

$('#erro-' + campo).textContent = mensagem || '';

if (mensagem) entrada.setAttribute('aria-invalid', 'true');

else entrada.removeAttribute('aria-invalid');

}

// Primeira camada de validação (a API repete a verificação no servidor)

function validarFormulario() {

const erros = {};

CAMPOS.forEach((c) => {

if (!$('#' + c).value.trim()) erros\[c\] = 'Preencha este campo.';

});

const email = $('#email').value.trim();

if (email && !EMAIL_RE.test(email)) erros.email = 'Informe um e-mail válido.';

CAMPOS.forEach((c) => mostrarErro(c, erros\[c\]));

const primeiro = CAMPOS.find((c) => erros\[c\]);

if (primeiro) $('#' + primeiro).focus(); // destaca o campo com problema

return !primeiro;

}

async function enviarContato(evento) {

evento.preventDefault();

const retorno = $('#retorno-contato');

retorno.textContent = '';

if (!validarFormulario()) return;

const corpo = {};

CAMPOS.forEach((c) => { corpo\[c\] = $('#' + c).value; });

try {

await api('/api/contato', {

method: 'POST',

headers: { 'Content-Type': 'application/json' },

body: JSON.stringify(corpo),

});

$('#form-contato').reset();

retorno.textContent = 'Mensagem enviada com sucesso. Obrigada pelo contato!';

} catch (e) {

CAMPOS.forEach((c) => mostrarErro(c, e.campos\[c\]));

retorno.textContent = e.message + ' Se preferir, fale pelo Instagram.';

}

}

$('#form-contato').addEventListener('submit', enviarContato);

$('#det-fechar').addEventListener('click', () => $('#detalhe').close());

carregarCategorias();

Fonte: elaborado pelo autor (2026).

#### Front-end: área administrativa

**public/admin.html e public/js/admin.js:** tela de login e painel para cadastrar, editar e inativar produtos e consultar as mensagens de contato. Ao abrir a página, o código verifica se já existe uma sessão válida; sem ela, apenas o formulário de login é exibido.

Código 16 – public/admin.html – página da área administrativa

&lt;!DOCTYPE html&gt;

&lt;html lang="pt-BR"&gt;

&lt;head&gt;

&lt;meta charset="UTF-8"&gt;

&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;

&lt;meta name="robots" content="noindex"&gt;

&lt;title&gt;Área administrativa | Tania Cotta&lt;/title&gt;

&lt;link rel="stylesheet" href="/css/estilo.css"&gt;

&lt;/head&gt;

&lt;body&gt;

&lt;header class="topo"&gt;

&lt;strong&gt;Área administrativa&lt;/strong&gt;

&lt;button id="sair" class="botao" type="button" hidden&gt;Sair&lt;/button&gt;

&lt;/header&gt;

&lt;main&gt;

&lt;section id="painel-login"&gt;

&lt;h2&gt;Entrar&lt;/h2&gt;

&lt;form id="form-login"&gt;

&lt;div class="campo"&gt;

&lt;label for="login-email"&gt;E-mail&lt;/label&gt;

&lt;input id="login-email" type="email" autocomplete="username" required&gt;

&lt;/div&gt;

&lt;div class="campo"&gt;

&lt;label for="login-senha"&gt;Senha&lt;/label&gt;

<input id="login-senha" type="password"

autocomplete="current-password" required>

&lt;/div&gt;

&lt;button class="botao" type="submit"&gt;Entrar&lt;/button&gt;

&lt;p id="retorno-login" role="alert"&gt;&lt;/p&gt;

&lt;/form&gt;

&lt;/section&gt;

&lt;section id="painel-admin" hidden&gt;

&lt;h2&gt;Produtos&lt;/h2&gt;

&lt;form id="form-produto"&gt;

&lt;input type="hidden" id="prod-id"&gt;

&lt;div class="campo"&gt;&lt;label for="prod-nome"&gt;Nome&lt;/label&gt;

&lt;input id="prod-nome" maxlength="150" required&gt;&lt;/div&gt;

&lt;div class="campo"&gt;&lt;label for="prod-categoria"&gt;Categoria&lt;/label&gt;

&lt;select id="prod-categoria" required&gt;&lt;/select&gt;&lt;/div&gt;

&lt;div class="campo"&gt;&lt;label for="prod-imagem"&gt;Endereço da imagem&lt;/label&gt;

&lt;input id="prod-imagem" maxlength="500"&gt;&lt;/div&gt;

&lt;div class="campo"&gt;&lt;label for="prod-descricao"&gt;Descrição&lt;/label&gt;

&lt;textarea id="prod-descricao" rows="3" maxlength="2000"&gt;&lt;/textarea&gt;&lt;/div&gt;

&lt;div class="campo"&gt;&lt;label&gt;&lt;input id="prod-ativo" type="checkbox" checked&gt;

Exibir no catálogo&lt;/label&gt;&lt;/div&gt;

&lt;button class="botao" type="submit"&gt;Salvar produto&lt;/button&gt;

&lt;p id="retorno-admin" role="status" aria-live="polite"&gt;&lt;/p&gt;

&lt;/form&gt;

&lt;ul id="lista-produtos"&gt;&lt;/ul&gt;

&lt;h2&gt;Mensagens recebidas&lt;/h2&gt;

&lt;ul id="lista-mensagens"&gt;&lt;/ul&gt;

&lt;/section&gt;

&lt;/main&gt;

&lt;script src="/js/admin.js"&gt;&lt;/script&gt;

&lt;/body&gt;

&lt;/html&gt;

Fonte: elaborado pelo autor (2026).

Código 17 – public/js/admin.js – lógica da área administrativa

const $ = (s) => document.querySelector(s);

const json = { 'Content-Type': 'application/json' };

async function api(url, opcoes) {

const r = await fetch(url, opcoes);

const dados = await r.json().catch(() => ({}));

if (!r.ok) throw new Error(dados.erro || 'Não foi possível concluir.');

return dados;

}

function item(texto, ...botoes) {

const li = document.createElement('li');

li.append(texto + ' ', ...botoes);

return li;

}

function botao(rotulo, acao) {

const b = document.createElement('button');

b.type = 'button';

b.textContent = rotulo;

b.addEventListener('click', acao);

return b;

}

function mostrarPainel(logado) {

$('#painel-login').hidden = logado;

$('#painel-admin').hidden = !logado;

$('#sair').hidden = !logado;

}

async function carregarTudo() {

const \[categorias, produtos, mensagens\] = await Promise.all(\[

api('/api/admin/categorias'),

api('/api/admin/produtos'),

api('/api/admin/mensagens'),

\]);

const select = $('#prod-categoria');

select.replaceChildren();

categorias.forEach((c) => select.append(new Option(c.nome, c.id_categoria)));

const lista = $('#lista-produtos');

lista.replaceChildren();

produtos.forEach((p) => {

const estado = p.ativo ? '' : ' (inativo)';

lista.append(item(\`${p.nome} - ${p.categoria}${estado}\`,

botao('Editar', () => editarProduto(p)),

botao('Inativar', () => inativarProduto(p.id_produto))));

});

const caixa = $('#lista-mensagens');

caixa.replaceChildren();

mensagens.forEach((m) => {

const marca = m.lida ? '' : '\[nova\] ';

const texto = \`${marca}${m.nome} &lt;${m.email}&gt; - ${m.assunto}: ${m.mensagem}\`;

caixa.append(item(texto, m.lida ? '' : botao('Marcar como lida', async () => {

await api(\`/api/admin/mensagens/${m.id_mensagem}/lida\`, { method: 'PUT' });

carregarTudo();

})));

});

}

function editarProduto(p) {

$('#prod-id').value = p.id_produto;

$('#prod-nome').value = p.nome;

$('#prod-categoria').value = p.id_categoria;

$('#prod-imagem').value = p.imagem_url || '';

$('#prod-descricao').value = p.descricao || '';

$('#prod-ativo').checked = p.ativo;

$('#prod-nome').focus();

}

async function inativarProduto(id) {

await api(\`/api/admin/produtos/${id}\`, { method: 'DELETE' });

carregarTudo();

}

$('#form-login').addEventListener('submit', async (e) => {

e.preventDefault();

try {

await api('/api/auth/login', {

method: 'POST', headers: json,

body: JSON.stringify({

email: $('#login-email').value, senha: $('#login-senha').value,

}),

});

$('#login-senha').value = '';

$('#retorno-login').textContent = '';

mostrarPainel(true);

carregarTudo();

} catch (erro) {

$('#retorno-login').textContent = erro.message;

}

});

$('#form-produto').addEventListener('submit', async (e) => {

e.preventDefault();

const id = $('#prod-id').value;

const corpo = {

id_categoria: $('#prod-categoria').value,

nome: $('#prod-nome').value,

descricao: $('#prod-descricao').value,

imagem_url: $('#prod-imagem').value,

ativo: $('#prod-ativo').checked,

};

try {

await api(id ? \`/api/admin/produtos/${id}\` : '/api/admin/produtos', {

method: id ? 'PUT' : 'POST', headers: json, body: JSON.stringify(corpo),

});

e.target.reset();

$('#prod-id').value = '';

$('#retorno-admin').textContent = 'Produto salvo com sucesso.';

carregarTudo();

} catch (erro) {

$('#retorno-admin').textContent = erro.message;

}

});

$('#sair').addEventListener('click', async () => {

await api('/api/auth/logout', { method: 'POST' });

mostrarPainel(false);

});

// Ao abrir a página, verifica se já existe uma sessão válida

api('/api/auth/sessao')

.then(() => { mostrarPainel(true); carregarTudo(); })

.catch(() => mostrarPainel(false));

Fonte: elaborado pelo autor (2026).

#### Correspondência entre requisitos e código

O Quadro 12 relaciona os requisitos definidos no Quadro 6 aos trechos do código que os atendem.

Quadro 12 – Requisitos atendidos e arquivos responsáveis

| **Requisito** | **Onde é atendido** |
| --- | --- |
| RF01 | public/index.html (seção início) |
| RF02 | GET /api/categorias – catalogo.js; app.js |
| RF03 | GET /api/categorias/:id/produtos – catalogo.js; app.js |
| RF04 | GET /api/produtos/:id – catalogo.js; app.js (janela de detalhes) |
| RF05 | POST /api/contato – contato.js, validacao.js; formulário em index.html e app.js |
| RF06 | Link para o Instagram no rodapé de index.html |
| RF07 | POST /api/auth/login – auth.js; admin.html e admin.js |
| RF08 | Rotas de categorias e produtos – admin.js; painel em public/js/admin.js |
| RF09 | GET /api/admin/mensagens e PUT /api/admin/mensagens/:id/lida – admin.js |
| RNF01 | estilo.css (grade responsiva e media query) e meta viewport |
| RNF02 | Rótulos, aria-describedby, foco visível e contraste em index.html e estilo.css |
| RNF03 | validacao.js (servidor) e validarFormulario em app.js (navegador) |
| RNF04 | bcryptjs em auth.js e criar-admin.js; auth.js (middleware); banco acessado só pelo servidor |
| RNF05 | trust proxy e cookie secure em produção (server.js, auth.js); HTTPS fornecido pelo Render |
| RNF06 | Formulário e tabela mensagens_contato guardam apenas nome, e-mail, assunto e mensagem |

Fonte: elaborado pelo autor (2026).

Nota de escopo: este documento apresenta a Etapa A1 e inclui, para atender ao roteiro solicitado, os artefatos de planejamento TAP, EAP e BPMN adaptados ao projeto, o protótipo das interfaces de entrada e saída, os diagramas UML e a modelagem do banco de dados (conceitual, lógica e física) e a implementação do software, com a apresentação do código de programação. Testes detalhados de execução não estão incluídos nesta versão.

# CONSIDERAÇÕES FINAIS

Este Projeto Integrador transformou uma necessidade real em uma solução documentada e implementada. A consultora Tania Cotta divulga seus produtos Mary Kay principalmente pelo Instagram e precisava de um ambiente próprio, organizado por categorias e com um canal de contato. A partir da mini entrevista, foram definidos os requisitos, a lógica de programação, a estrutura do banco de dados, os protótipos das interfaces e os diagramas UML, que serviram de base para a implementação do website.

O sistema desenvolvido reúne a apresentação da consultora, o catálogo de produtos por categoria (cuidados com a pele, cuidados corporais, fragrâncias e maquiagem), a página de detalhes de cada produto, o formulário de contato com validação no navegador e no servidor e uma área administrativa com login, na qual a consultora pode cadastrar, editar e inativar produtos e consultar as mensagens recebidas. Desde o planejamento, foram consideradas boas práticas de segurança, acessibilidade e privacidade, como o armazenamento das senhas somente em hash, o uso de consultas parametrizadas, a inativação lógica de produtos, o tratamento de exceções e a coleta apenas dos dados necessários para responder ao visitante.

Algumas limitações devem ser registradas. O escopo não contempla venda eletrônica, pagamento on-line, controle de estoque nem exibição de preços. As descrições e as imagens dos produtos dependem de confirmação da cliente e de conferência em fonte oficial da Mary Kay antes da publicação. Além disso, os testes detalhados de execução e a validação final do sistema com a cliente não estão incluídos nesta versão.

Como próximos passos, recomenda-se executar os testes previstos nos critérios de verificação da seção 1.2.6, validar o catálogo e as interfaces com a cliente e publicar o sistema no Render com comunicação por HTTPS. Do ponto de vista acadêmico e pessoal, o trabalho permitiu integrar levantamento de requisitos, programação, banco de dados e segurança da informação em um único projeto, o que contribui diretamente para o Projeto de Vida profissional de atuar no desenvolvimento de soluções digitais seguras, úteis e acessíveis.

# REFERÊNCIAS

CENTRO UNIVERSITÁRIO SALESIANO DE SÃO PAULO (UNISAL). Orientações da atividade Projeto Integrador: Etapa A1 – Projeto Integrador e Engenharia de Requisitos. Material acadêmico fornecido na disciplina. 2026.

MARY KAY. Site institucional e informações oficiais da marca. As informações comerciais e imagens específicas de produtos deverão ser consultadas e conferidas em fonte oficial antes de sua inclusão no website. Disponível em: https://www.marykay.com.br/. Acesso em: 28 out. 2026.