# Arquitetura do Sistema — Website Institucional e Catálogo de Produtos (Tania Cotta)

Documento técnico elaborado a partir do arquivo `Projeto_VII_E3.docx` (Projeto Integrador VII — Engenharia da Computação, UNISAL) e da análise das **35 imagens** extraídas para `docs/imagens_word/`.

- **Cliente:** Tania Cotta — consultora de Beleza e Bem-Estar Mary Kay (`@taniaaquilco`)
- **Objetivo:** apresentar a consultora, organizar o catálogo por categorias e oferecer canal de contato
- **Escopo:** divulgação e consulta. **Não** inclui venda on-line, pagamento, estoque nem exibição de preços

---

## 1. Mapeamento das imagens

As figuras abaixo correspondem, na ordem, às seções 1.1 a 1.2.19 do documento Word. A pasta contém 14 imagens genéricas, 11 protótipos (`image_p*`), 7 diagramas UML (`image_uml*`) e 3 diagramas de banco (`image_db*`).

### 1.1 Identificação, entrevista e referências visuais

| Arquivo | Figura | O que representa | Onde se encaixa no projeto |
|---|---|---|---|
| `image1.png` | — | Logotipo do UNISAL — Centro Universitário Salesiano de São Paulo | Identidade institucional do relatório acadêmico (capa / contexto) |
| `image2.jpg` | Figura 1 | Print de WhatsApp: conversa com Tania e envio do link da reunião Google Meet | Evidência da mini entrevista (seção 1.2.1 — coleta de dados) |
| `image3.jpg` | Figura 1 (complemento) | Print do convite "Pedir para entrar" no Google Meet e mensagem da consultora | Comprova a realização da videochamada de levantamento de requisitos |
| `image4.jpeg` | Figura 2 | Blushes líquidos Mary Kay AT PLAY (maquiagem) | Referência visual autorizada para a categoria **Maquiagem** |
| `image5.jpeg` | Figura 3 | Linha Clearproof (limpeza de pele) | Referência visual para **Cuidados com a pele** |
| `image6.jpeg` | Figura 4 | Géis de banho Lavender & Coconut e Apple & Almond | Referência visual para **Cuidados corporais** |
| `image7.png` | Figura 5 | Demaquilante area dos olhos Mary Kay (oil-free) | Referência visual para **Cuidados com a pele**; produto exibido no protótipo de detalhes |
| `image8.png` | Figura 6 | Pó compacto facial Mary Kay (três tons) | Referência visual para **Maquiagem**; produto do catálogo prototipado |
| `image9.png` | Figura 7 | Corretivo para a região dos olhos Mary Kay | Referência visual para **Maquiagem**; produto do catálogo prototipado |
| `image10.jpeg` | Figura 8 | Fragrâncias AT PLAY pink e AT PLAY | Referência visual para **Fragrâncias** |

### 1.2 Diagramas de fluxo, planejamento e processos

| Arquivo | Figura | O que representa | Onde se encaixa no projeto |
|---|---|---|---|
| `image11.png` | Figura 9 | **Fluxograma lógico** — navegação, consulta ao catálogo e contato (início → exibe página/categorias → escolhe ação: Catálogo / Detalhes / Contato → valida campos) | Seção 1.2.6 — lógica da programação; base para os fluxos do sistema |
| `image12.png` | Figura 10 | **Wireframes de baixa fidelidade** — 4 telas: (1) página inicial, (2) catálogo, (3) detalhes e contato, (4) área administrativa (proposta futura) | Seção 1.2.8 — estrutura inicial das interfaces de I/O |
| `image13.png` | Figura 11 | **EAP** — Estrutura Analítica do Projeto: 1.1 Planejamento e requisitos; 1.2 Conteúdo e catálogo; 1.3 Interface web; 1.4 Aplicação e dados | Seção 1.2.14 — gestão do projeto (decomposição do escopo) |
| `image14.png` | Figura 12 | **BPMN** — consulta ao catálogo e contato com a consultora, com 3 raias (Visitante, Website, Consultora) e gateway "Deseja contato?" | Seção 1.2.15 — modelagem de processos de negócio |

### 1.3 Protótipos das interfaces de I/O (alta fidelidade)

| Arquivo | Figura | O que representa | Onde se encaixa no projeto |
|---|---|---|---|
| `image_p1.png` | Figura 13 | Página inicial do protótipo: hero "Beleza e bem-estar", botões "Conheça o catálogo" e "Instagram @taniaaquilco", 4 cards de categorias | RF01, RF02, RF06 — entrada (cliques) e saída (apresentação) |
| `image_p2.png` | Figura 14 | Catálogo: campo "Buscar produto", filtro "Filtrar por categoria" e grade de cartões com "Ver detalhes" | RF02, RF03 — lista de produtos ativos, sem preços |
| `image_p3.png` | Figura 15 | Detalhes do produto + formulário "Fale com a consultora" (Nome, E-mail, Assunto, Mensagem) | RF04, RF05 — saída de detalhes e entrada de contato |
| `image_p4.png` | Figura 16 | Página "Sobre a consultora" com link `@taniaaquilco` e atalhos para catálogo e contato | RF01, RF06 — interface institucional de saída |
| `image_p5.png` | Figura 17 | Formulário de contato com **alerta de dado inválido** (e-mail, assunto e mensagem destacados) | RF05, RNF03, UC12 — validação no front-end |
| `image_p6.png` | Figura 18 | Confirmação "Mensagem enviada" e botão "Enviar outra mensagem" | RF05 — saída após registro (estado "Nova" da mensagem) |
| `image_p7.png` | Figura 19 | Tela de login da área administrativa (e-mail, senha, botão "Entrar") | RF07 — acesso restrito; credencial de demo removida na versão final (RNF04) |
| `image_p8.png` | Figura 20 | Gerenciamento de produtos e categorias: tabelas com situação (Ativo/Ativa), ações Editar/Inativar, botões "Novo produto" e "Nova categoria" | RF08 — inativação lógica em vez de exclusão |
| `image_p9.png` | Figura 21 | Formulário de cadastro/edição de produto: Nome, Categoria, Descrição, Endereço da imagem, checkbox "Publicado no catálogo", Salvar/Cancelar | RF08 — entradas de cadastro e edição |
| `image_p10.png` | Figura 22 | Consulta de mensagens recebidas (assunto, nome, e-mail, data/hora, texto) com botão "Marcar como lida" | RF09 — transição Nova → Lida |
| `image_p11.png` | Figura 23 | Catálogo em tela de smartphone: coluna única, campos empilhados, cartões verticalizados | RNF01 — responsividade |

### 1.4 Diagramas UML

| Arquivo | Figura | O que representa | Onde se encaixa no projeto |
|---|---|---|---|
| `image_uml1.png` | Figura 24 | **Diagrama de Classes**: entidades (Categoria, Produto, MensagemContato, Usuario), controladores (CatalogoController, ContatoController, AuthController, AdminController) e AuthMiddleware | Seção 1.2.17 — estrutura estática do sistema |
| `image_uml2.png` | Figura 25 | **Diagrama de Caso de Uso**: atores Visitante, Administradora e Instagram (sistema externo); UC01–UC12 com `<<include>>` e `<<extend>>` | Seção 1.2.17 — funcionalidades por ator (RF01–RF09) |
| `image_uml3.png` | Figura 26 | **Diagrama de Sequência**: 3 cenários (consulta ao catálogo, envio de mensagem, login + cadastro) com 40 mensagens e códigos HTTP | Seção 1.2.17 — interação Front-end/API/PostgreSQL |
| `image_uml4.png` | Figura 27 | **Diagrama de Estado**: Produto (Ativo ↔ Inativo) e Mensagem (Nova → Lida) | Seção 1.2.17 — ciclo de vida dos objetos |
| `image_uml5.png` | Figura 28 | **Diagrama de Atividade**: raias Visitante e Sistema; decisões "Há produtos ativos?" e "Dados inválidos?" | Seção 1.2.17 — fluxo de navegação e contato |
| `image_uml6.png` | Figura 29 | **Diagrama de Componentes**: Front-end (Páginas, Módulo Catálogo/Formulários/Administrativo, Cliente HTTP), Back-end (Rotas, Controllers, Middleware, Validação, Driver PG), link externo Instagram | Seção 1.2.17 — organização modular |
| `image_uml7.png` | Figura 30 | **Diagrama de Implantação**: computador de desenvolvimento → GitHub → Render (Web Service Node.js + PostgreSQL gerenciado) → navegador do usuário via HTTPS | Seção 1.2.17 — arquitetura física e deploy |

### 1.5 Modelagem do banco de dados

| Arquivo | Figura | O que representa | Onde se encaixa no projeto |
|---|---|---|---|
| `image_db1.png` | Figura 31 | **Modelo conceitual** (notação Chen): entidades CATEGORIA, PRODUTO, MENSAGEM_CONTATO, USUARIO e relacionamento 1:N "possui" | Seção 1.2.18 — modelo sem tecnologia |
| `image_db2.png` | Figura 32 | **Modelo lógico** (pé-de-galinha): tabelas, PK, FK, UQ, cardinalidade 1:N e tipos genéricos | Seção 1.2.18 — modelo relacional |
| `image_db3.png` | Figura 33 | **Modelo físico** (PostgreSQL): `GENERATED ALWAYS AS IDENTITY`, defaults, `ON UPDATE CASCADE / ON DELETE RESTRICT`, índices `idx_produtos_categoria_ativo` e `idx_mensagens_lida_criada` | Seção 1.2.18 — base do `banco.sql` |

---

## 2. Regras de negócio e fluxos BPMN

### 2.1 Atores e sistemas

| Ator | Papel no fluxo |
|---|---|
| **Visitante / potencial cliente** | Acessa o site, navega pelas categorias, consulta detalhes, preenche o formulário e recebe a resposta |
| **Website (sistema)** | Exibe catálogo, valida campos, registra/encaminha mensagem, autentica e gerencia conteúdo |
| **Consultora Tania Cotta (administradora)** | Recebe e analisa a solicitação, responde pelo canal informado, atualiza catálogo e mensagens |
| **Instagram `@taniaaquilco`** | Sistema externo acessado por link; não há integração com API |

### 2.2 Fluxo BPMN (Figura 12 / `image14.png`)

**Raia Visitante/potencial cliente:** `Início` → `Acessa o website` → `Escolhe categoria ou produto` → `Consulta detalhes` → **Gateway: "Deseja contato?"**

- **Não:** continua navegando / encerra a consulta.
- **Sim:** preenche o formulário (Nome, E-mail, Assunto, Mensagem).

**Raia Website:** `Exibe informações do catálogo` → `Valida os campos do formulário` → **Gateway de validação**:
- Campos inválidos → alerta e destaque do campo para correção (UC12).
- Campos válidos → `Registra e encaminha mensagem` (grava em `mensagens_contato`, resposta `201 Created`).

**Raia Consultora Tania Cotta:** `Recebe a solicitação` → `Analisa a mensagem` → `Retorna ao interessado pelo canal informado` → fim.

**Fluxograma lógico (Figura 9 / `image11.png`):** início → exibe página inicial e categorias → visitante escolhe uma ação:
- **Catálogo:** consultar e filtrar por categoria → exibir lista de produtos;
- **Detalhes:** abrir detalhes de um produto → exibir informações;
- **Contato:** preencher formulário → validar campos obrigatórios.

### 2.3 Casos de uso (Figura 25 / `image_uml2.png`)

| Código | Caso de uso | Ator | Req. |
|---|---|---|---|
| UC01 | Visualizar página inicial | Visitante | RF01 |
| UC02 | Consultar categorias | Visitante | RF02 |
| UC03 | Listar produtos da categoria | Visitante (`include` UC02) | RF03 |
| UC04 | Ver detalhes do produto | Visitante | RF04 |
| UC05 | Enviar mensagem de contato | Visitante (`include` UC07) | RF05 |
| UC06 | Acessar perfil no Instagram | Visitante → sistema externo | RF06 |
| UC07 | Validar campos do formulário | Visitante | RNF03 |
| UC08 | Autenticar administradora | Administradora (`include` em UC09/UC10/UC11) | RF07 |
| UC09 | Gerenciar categorias | Administradora | RF08 |
| UC10 | Gerenciar produtos (cadastrar, editar, inativar) | Administradora | RF08 |
| UC11 | Consultar mensagens recebidas | Administradora | RF09 |
| UC12 | Exibir alerta de dado inválido | Visitante (`extend` de UC07) | RNF03 |

### 2.4 Estados (Figura 27 / `image_uml4.png`)

**Produto:** estado inicial `Ativo` (`ativo = true`, exibido no catálogo público) — evento `inativar` → `Inativo` (`ativo = false`, oculto, preservado no banco) — evento `reativar` → `Ativo`.

**Mensagem de contato:** estado inicial `Nova` (`lida = false`) — evento "administradora consulta / marca como lida" → `Lida` (`lida = true`) → fim.

### 2.5 Regras de negócio consolidadas

1. Somente **produtos ativos** e de **categorias ativas** aparecem no catálogo público.
2. Todo produto deve estar vinculado a uma **categoria existente** (`id_categoria NOT NULL`, FK com `ON DELETE RESTRICT`).
3. Produtos e categorias são **inativados, nunca excluídos** (integridade e histórico).
4. Campos obrigatórios são validados **no navegador e no servidor**; e-mail deve ter formato válido.
5. Textos recebidos são **limpos** (remoção de caracteres de controle, `trim`, limite de tamanho) antes de gravar ou exibir.
6. Senhas são armazenadas **somente como hash bcrypt**; nunca em texto puro.
7. Rotas administrativas respondem **apenas a usuários autenticados** (token JWT em cookie `httpOnly`, `401` sem sessão válida).
8. Login permite no máximo **10 tentativas a cada 15 minutos**; resposta inválida é a mesma para e-mail inexistente e senha errada (hash fictício).
9. Mensagens válidas entram como **Nova** (`lida = false`); a administradora passa para **Lida**.
10. Categoria sem produtos ativos exibe **mensagem informativa**.
11. Falhas de API/banco geram mensagem genérica ao visitante, sem detalhes internos, com orientação para tentar novamente ou usar o Instagram.
12. Não há preços, venda, pagamento nem controle de estoque; imagens/descrições dependem de autorização da cliente.
13. URLs de imagem aceitas apenas no formato `http://`, `https://` ou caminho absoluto iniciado por `/`.
14. Dados coletados no contato limitam-se a nome, e-mail, assunto e mensagem (privacidade).

### 2.6 Sequência e comunicação (Figura 26 / `image_uml3.png`)

- **Cenário 1 — Consulta:** `GET /categorias/{id}/produtos` → `SELECT ... WHERE ativo = TRUE` → `200 OK` (lista) ou `200 OK` (lista vazia) → detalhes via `GET /produtos/{id}`.
- **Cenário 2 — Contato:** validação no front-end → `POST /contato` → validação no servidor → `400 Bad Request` (campos inválidos) ou `INSERT` + `201 Created`.
- **Cenário 3 — Login/cadastro:** `POST /login` → busca de usuário + comparação de hash → `401 Unauthorized` ou `200 OK` com token → `POST /admin/produtos` autenticado → `201 Created`.

---

## 3. Telas e componentes (Wireframes/Protótipos)

### 3.1 Página inicial — `image12` (wireframe 1), `image_p1.png`

- **Navegação:** logotipo "Tania Cotta"; menu `Início | Produtos | Sobre | Contato`.
- **Saída:** título "Beleza e bem-estar"; texto institucional; imagens ilustrativas de produtos; seção "Categorias" com 4 cards (Cuidados com a pele, Cuidados corporais, Fragrâncias, Maquiagem).
- **Entradas/ações:** botão **"Conheça o catálogo"** (leva ao catálogo); botão/link **"Instagram @taniaaquilco"** (abre perfil externo); clique em uma categoria (abre catálogo já filtrado).
- **Rodapé:** aviso acadêmico ("Protótipo acadêmico... Sem preços, venda on-line ou estoque") e link "Acesso restrito" para administração.
- **Implementação:** `public/index.html` (`#inicio`, `#catalogo`, `#contato`) + `app.js`.

### 3.2 Catálogo de produtos — `image12` (wireframe 2), `image_p2.png`, `image_p11.png` (mobile)

- **Entradas:** campo de texto **"Buscar produto"**; selector **"Filtrar por categoria"** (opção padrão "Todas").
- **Saída:** grade de cartões com imagem, nome, categoria, descrição curta e botão **"Ver detalhes"**; mensagem informativa quando não há produtos.
- **Navegação:** "Ver detalhes" abre o detalhe do produto; em smartphone os cartões são empilhados em uma coluna (RNF01).
- **Implementação:** as categorias são renderizadas como botões com `aria-pressed`; a grade é um `grid` responsivo; os textos são inseridos com `textContent` (previne XSS).

### 3.3 Detalhes do produto + contato — `image12` (wireframe 3), `image_p3.png`

- **Saída:** imagem do produto, nome, etiqueta de categoria, descrição e aviso de que as informações dependem de confirmação da cliente; link "Voltar ao catálogo".
- **Formulário "Fale com a consultora":** campos **Nome**, **E-mail**, **Assunto**, **Mensagem**; aviso de privacidade; botão **"Enviar mensagem"**.
- **Implementação final:** janela `<dialog id="detalhe">` com imagem, nome, categoria, descrição e botão "Fechar" (o protótipo usava uma página separada).

### 3.4 Sobre a consultora — `image_p4.png`

- **Saída:** texto institucional (atuação Mary Kay, divulgação pelo `@taniaaquilco`); link externo para o Instagram.
- **Ações:** atalhos **"Conheça o catálogo"** e **"Contato"**.
- **Implementação:** seção `#inicio` da página pública, com link no rodapé.

### 3.5 Contato e validação — `image_p5.png`

- **Campos:** Nome, E-mail, Assunto, Mensagem (todos obrigatórios).
- **Validação:** mensagens de erro abaixo dos campos — "Informe um e-mail válido, como nome@exemplo.com", "Informe o assunto", "Escreva sua mensagem"; campo inválido recebe borda/fundo destacados e o foco é movido para ele.
- **Ações:** botão "Enviar mensagem" e link alternativo para o Instagram.
- **Implementação:** `validarFormulario()` em `app.js` + `validarContato()` em `src/validacao.js`, com `aria-invalid`, `aria-describedby` e mensagens em `aria-live`.

### 3.6 Confirmação de envio — `image_p6.png`

- **Saída:** aviso **"Mensagem enviada. A consultora retornará pelo canal informado."**
- **Ações:** botão **"Enviar outra mensagem"**; link para o Instagram.
- **Estado da entidade:** mensagem registrada com `lida = false` (Nova).

### 3.7 Login administrativo — `image12` (wireframe 4), `image_p7.png`

- **Entradas:** **E-mail** e **Senha**.
- **Ação:** botão **"Entrar"**.
- **Saída de erro:** "E-mail ou senha inválidos".
- **Segurança:** a credencial de demonstração exibida no protótipo (`admin@taniadigital.com / admin123`) **não** aparece na versão final; o acesso é criado via `npm run criar-admin`.
- **Implementação:** `public/admin.html` + `POST /api/auth/login`.

### 3.8 Gerenciamento de produtos e categorias — `image_p8.png`

- **Ações principais:** botões **"Gerenciar categorias e produtos"**, **"Consultar mensagens recebidas (N nova)"** e **"Sair"**.
- **Tabela Produtos:** colunas Produto, Categoria, Situação (Ativo/Inativo) e Ações (**Editar**, **Inativar**); botão **"Novo produto"**.
- **Tabela Categorias:** colunas Categoria, Situação (Ativa/Inativa) e Ações (**Editar**, **Inativar**); botão **"Nova categoria"**.
- **Aviso:** "Produtos são inativados, nunca excluídos, para manter a consistência dos dados."

### 3.9 Cadastro/edição de produto — `image_p9.png`

- **Campos:** **Nome** (obrigatório), **Categoria** (select das categorias existentes), **Descrição**, **Endereço da imagem** (opcional) e checkbox **"Publicado no catálogo"** (`ativo = true` por padrão).
- **Ações:** **"Salvar produto"** (POST para criar / PUT para editar) e **"Cancelar"**.
- **Validação:** nome vazio ou categoria inexistente bloqueia o salvamento e exibe mensagem de erro.

### 3.10 Mensagens recebidas — `image_p10.png`

- **Saída:** lista de mensagens com assunto, nome, e-mail, data/hora e texto; mensagens novas destacadas.
- **Ação:** botão **"Marcar como lida"** (transição `lida: false → true`).

### 3.11 Componentes comuns

- Cabeçalho com marca e navegação; rodapé com aviso acadêmico e link de acesso restrito.
- Botões primários em rosa (`--rosa: #b0285c`) e secundários contornados; foco visível; contraste adequado.
- Campos com `<label>` associado, `maxlength`, `autocomplete`, mensagens de erro por campo e estados `aria-invalid`.
- Administração com `<meta name="robots" content="noindex">`.
- Cliente HTTP via `fetch`; sessão verificada ao abrir `/admin.html` (`GET /api/auth/sessao`).

---

## 4. Plano técnico de desenvolvimento

### 4.1 Estrutura de pastas (implementada)

```text
.
├── banco.sql                 # DDL PostgreSQL + carga das 4 categorias (idempotente)
├── scripts/
│   ├── init-db.js            # Executa banco.sql via DATABASE_URL (build no Render)
│   └── criar-admin.js        # Cria administrador com hash bcrypt
├── src/
│   ├── db.js                 # Pool pg + query() parametrizada
│   ├── validacao.js          # limpar, validarContato, validarCategoria, validarProduto, lerId
│   ├── server.js             # Express, helmet, cookie-parser, estáticos, API, erros
│   ├── middleware/auth.js    # exigirAdmin (JWT no cookie httpOnly)
│   └── routes/
│       ├── catalogo.js       # GET /categorias, /categorias/:id/produtos, /produtos/:id
│       ├── contato.js        # POST /contato
│       ├── auth.js           # POST /login, /logout; GET /sessao
│       └── admin.js          # CRUD categorias/produtos + mensagens (autenticado)
├── public/
│   ├── index.html            # Página pública
│   ├── admin.html            # Login + painel
│   ├── css/estilo.css        # Layout responsivo e acessível
│   └── js/{app.js,admin.js}  # Lógica das interfaces
├── docs/
│   ├── ARQUITETURA.md        # Este documento
│   └── imagens_word/         # 35 figuras extraídas do Word
├── .env.example
├── .gitignore
├── render.yaml               # Blueprint: Web Service + PostgreSQL
└── package.json
```

### 4.2 Banco de dados / entidades

| Tabela | Campos principais | Restrições |
|---|---|---|
| `categorias` | `id_categoria` PK identity, `nome` VARCHAR(80), `descricao` TEXT, `ativa` BOOLEAN | `nome` UNIQUE; `ativa DEFAULT TRUE` |
| `produtos` | `id_produto` PK identity, `id_categoria` FK, `nome` VARCHAR(150), `descricao` TEXT, `imagem_url` VARCHAR(500), `ativo` BOOLEAN | FK `ON UPDATE CASCADE ON DELETE RESTRICT`; `ativo DEFAULT TRUE`; índice `(id_categoria, ativo)` |
| `mensagens_contato` | `id_mensagem` PK identity, `nome` VARCHAR(120), `email` VARCHAR(254), `assunto` VARCHAR(150), `mensagem` TEXT, `lida` BOOLEAN, `criada_em` TIMESTAMP | `lida DEFAULT FALSE`; `criada_em DEFAULT CURRENT_TIMESTAMP`; índice `(lida, criada_em DESC)` |
| `usuarios` | `id_usuario` PK identity, `nome` VARCHAR(120), `email` VARCHAR(254), `senha_hash` VARCHAR(255), `criado_em` TIMESTAMP | `email` UNIQUE; senha apenas hash |

Relacionamento: `categorias` **1:N** `produtos`. `mensagens_contato` e `usuarios` não se relacionam com as demais (visantes sem cadastro; usuários apenas para acesso restrito). Modelo na 3ª forma normal. Carga inicial: 4 categorias da entrevista.

### 4.3 Ordem de implementação

1. **Banco de dados:** `banco.sql` (3 modelos: conceitual → lógico → físico) e `scripts/init-db.js`.
2. **Acesso a dados:** `src/db.js` com pool e consultas parametrizadas.
3. **Validação:** `src/validacao.js` (limpeza, e-mail, IDs positivos, URL de imagem).
4. **Autenticação:** `src/middleware/auth.js` e `src/routes/auth.js` (bcrypt, JWT, cookie `httpOnly`, rate limit).
5. **Rotas públicas:** `src/routes/catalogo.js` (somente ativos) e `src/routes/contato.js`.
6. **Rotas administrativas:** `src/routes/admin.js` (categorias, produtos, mensagens) protegidas por `exigirAdmin`.
7. **Servidor:** `src/server.js` (helmet com CSP para imagens HTTPS, JSON, cookie-parser, estáticos, 404/500 genéricos, `trust proxy`).
8. **Front-end público:** `index.html`, `estilo.css`, `app.js` (catálogo, dialog de detalhes, formulário com validação).
9. **Front-end administrativo:** `admin.html`, `admin.js` (login, listas, cadastro/edição, inativação, marcar como lida).
10. **Operação:** `scripts/criar-admin.js`, `.env.example`, `.gitignore`, `render.yaml`, `README.md`.
11. **Verificação:** critérios da seção 1.2.6 e conferência com o cliente.
12. **Publicação:** `git push` → deploy contínuo no Render (Blueprint) → criação do administrador no ambiente de produção.

### 4.4 API REST

| Método | Rota | Auth | Finalidade |
|---|---|:---:|---|
| GET | `/api/categorias` | não | Categorias ativas |
| GET | `/api/categorias/:id/produtos` | não | Produtos ativos da categoria |
| GET | `/api/produtos/:id` | não | Detalhe do produto ativo |
| POST | `/api/contato` | não | Registrar mensagem |
| POST | `/api/auth/login` | não | Login (cookie JWT, 2 h) |
| POST | `/api/auth/logout` | não | Encerrar sessão |
| GET | `/api/auth/sessao` | sim | Verificar sessão |
| GET/POST | `/api/admin/categorias` | sim | Listar / cadastrar |
| PUT | `/api/admin/categorias/:id` | sim | Editar / inativar |
| GET/POST | `/api/admin/produtos` | sim | Listar / cadastrar |
| PUT | `/api/admin/produtos/:id` | sim | Editar |
| DELETE | `/api/admin/produtos/:id` | sim | Inativar (lógico) |
| GET | `/api/admin/mensagens` | sim | Listar (não lidas primeiro) |
| PUT | `/api/admin/mensagens/:id/lida` | sim | Marcar como lida |

### 4.5 Segurança e qualidade

- Consultas parametrizadas (`$1, $2...`) contra SQL Injection; `lerId()` aceita apenas inteiros positivos.
- `helmet` com CSP (imagens `self`, `data:` e `https:`), `express.json({ limit: '20kb' })` e `trust proxy` para HTTPS atrás do Render.
- Hash bcrypt (salto 12) e comparação com hash fictício para e-mails inexistentes.
- Rate limit de login; cookie `httpOnly`, `sameSite: strict` e `secure` em produção.
- Sanitização de textos e inserção via `textContent` no front-end (XSS).
- Erros traduzidos do PostgreSQL (`23503` categoria inexistente, `23505` nome duplicado); demais erros genéricos.
- Acessibilidade: `pular para o conteúdo`, rótulos, `aria-describedby`, `aria-live`, foco visível e contraste.

### 4.6 Critérios de verificação

- Categorias levam à listagem correta; apenas produtos ativos são exibidos.
- A página de detalhes corresponde ao item selecionado.
- O formulário rejeita campos vazios e e-mails inválidos (front-end e servidor).
- Rotas administrativas bloqueiam acesso sem login (`401`).
- Produto inativado desaparece do catálogo, mas permanece no banco.
- Mensagem enviada aparece como nova e pode ser marcada como lida.
- Layout responsivo em computador, tablet e smartphone; navegação por teclado funcional.

---

## Referência entre artefatos e código

| Artefato (imagem) | Código correspondente |
|---|---|
| `image12` / `image_p1`–`image_p6` | `public/index.html`, `public/css/estilo.css`, `public/js/app.js`, `src/routes/catalogo.js`, `src/routes/contato.js` |
| `image_p7`–`image_p10` | `public/admin.html`, `public/js/admin.js`, `src/routes/auth.js`, `src/routes/admin.js`, `src/middleware/auth.js` |
| `image13` (EAP) | Escopo e ordem de implementação (seção 4.3) |
| `image14` (BPMN), `image11`, `image_uml5` | Regras de negócio e fluxos (seção 2) |
| `image_uml1`–`image_uml7` | Estrutura de pastas, API, autenticação e implantação (seções 4.1, 4.4, 4.5) |
| `image_db1`–`image_db3` | `banco.sql` e `scripts/init-db.js` (seção 4.2) |
