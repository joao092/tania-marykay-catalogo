# Tania Cotta | Beleza & Bem-Estar Mary Kay

Website institucional e catálogo de produtos desenvolvido para o **Projeto Integrador VII** (Engenharia da Computação - UNISAL). O sistema apresenta a consultora Tania Cotta, organiza o catálogo por categorias, oferece formulário de contato e área administrativa com login.

> **Escopo:** divulgação e consulta. Não há venda on-line, pagamento, controle de estoque nem exibição de preços.

## Funcionalidades

- Página inicial com apresentação da consultora, categorias e link para `@taniaaquilco`.
- Catálogo com categorias ativas (Cuidados com a pele, Cuidados corporais, Fragrâncias e Maquiagem) e produtos ativos.
- Detalhes do produto em janela modal (nome, categoria, imagem e descrição).
- Formulário de contato com validação no navegador **e** no servidor; mensagens gravadas no banco.
- Área administrativa com login: cadastrar, editar e inativar produtos; consultar mensagens e marcá-las como lidas.
- API REST em Node.js/Express e persistência em PostgreSQL.

## Requisitos atendidos

| Código | Requisito |
|---|---|
| RF01 | Página inicial com descrição institucional da consultora |
| RF02 | Listar categorias do catálogo |
| RF03 | Listar produtos ativos de cada categoria |
| RF04 | Exibir detalhes de um produto |
| RF05 | Formulário de contato com validação dos campos obrigatórios |
| RF06 | Link para o Instagram @taniaaquilco |
| RF07 | Login do administrador por e-mail e senha |
| RF08 | Cadastrar, editar e inativar categorias e produtos |
| RF09 | Consultar mensagens de contato recebidas |
| RNF01 | Interface responsiva (computador, tablet e smartphone) |
| RNF02 | Acessibilidade: contraste, rótulos e navegação por teclado |
| RNF03 | Validação no front-end e no servidor |
| RNF04 | Senhas em hash e acesso ao banco restrito ao servidor |
| RNF05 | Comunicação por HTTPS na publicação |
| RNF06 | Coleta apenas dos dados necessários para responder ao contato |

## Tecnologias

- **Front-end:** HTML5, CSS3, JavaScript (sem framework)
- **Back-end:** Node.js 18+, Express.js 5
- **Banco de dados:** PostgreSQL
- **Segurança:** helmet, JWT em cookie `httpOnly`, bcryptjs, rate limit, consultas parametrizadas

## Estrutura do projeto

```text
.
├── banco.sql                 # DDL PostgreSQL + carga das 4 categorias
├── scripts/
│   ├── init-db.js            # Executa banco.sql (idempotente, usado no deploy)
│   └── criar-admin.js        # Cria o usuário administrador com hash da senha
├── src/
│   ├── db.js                 # Pool PostgreSQL + consultas parametrizadas
│   ├── validacao.js          # Limpeza e validação no servidor
│   ├── server.js             # Servidor Express, estáticos e tratamento de erros
│   ├── middleware/
│   │   └── auth.js           # Proteção das rotas administrativas
│   └── routes/
│       ├── catalogo.js       # GET categorias/produtos (público)
│       ├── contato.js        # POST mensagem de contato
│       ├── auth.js           # Login, logout e sessão
│       └── admin.js          # Categorias, produtos e mensagens (autenticado)
├── public/
│   ├── index.html            # Página pública (início, catálogo, detalhes, contato)
│   ├── admin.html            # Login e painel administrativo
│   ├── css/estilo.css        # Estilos responsivos e acessíveis
│   └── js/
│       ├── app.js            # Catálogo, detalhes e formulário de contato
│       └── admin.js          # Login e gerenciamento administrativo
├── docs/
│   ├── ARQUITETURA.md        # Análise das imagens, regras e plano técnico
│   └── imagens_word/         # Figuras extraídas do documento Word
├── .env.example
├── .gitignore
├── render.yaml
└── package.json
```

## Como rodar localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) 18+
- [PostgreSQL](https://www.postgresql.org/) 14+

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
```powershell
# Windows (PowerShell)
Copy-Item .env.example .env
```
```bash
# Linux/macOS
cp .env.example .env
```

Edite `.env`: informe `DATABASE_URL`, `JWT_SECRET` (segredo longo e aleatório) e mantenha `DB_SSL=false` no local.

### 4. Criar banco, tabelas e administrador
```bash
# Crie o banco no PostgreSQL (ex.: site_tania) e depois:
npm run db:init
npm run criar-admin -- "Tania Cotta" email@exemplo.com "SenhaForte123"
```

> O `npm run db:init` é idempotente: cria as tabelas, índices e insere as 4 categorias apenas se ainda não existirem.

### 5. Iniciar o servidor
```bash
npm start
```

Acesse:
- Site público: **http://localhost:3000**
- Administração: **http://localhost:3000/admin.html**

## Publicar no GitHub

```bash
git init
git add .
git commit -m "feat: site institucional e catalogo Mary Kay - Projeto Integrador VII"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/tania-marykay-catalogo.git
git push -u origin main
```

> Não envie o `.env` (já está no `.gitignore`). Se o repositório já existir, apenas faça `git add .`, `git commit` e `git push`.

## Deploy no Render

O repositório inclui `render.yaml` (Blueprint). Passos:

1. Suba o projeto no GitHub.
2. No [Render](https://render.com), clique em **New +** > **Blueprint** e selecione o repositório.
3. O Render criará o **Web Service Node.js** e o **PostgreSQL**.
4. O `buildCommand` executa `npm install && npm run db:init` (tabelas e categorias são criadas automaticamente).
5. Após o deploy, crie o administrador. No Shell do Web Service no Render, execute:
   ```bash
   npm run criar-admin -- "Tania Cotta" email@exemplo.com "SenhaForte123"
   ```
6. Acesse a URL gerada pelo Render. O HTTPS é fornecido automaticamente.

### Variáveis de ambiente (Render)

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | Preenchida automaticamente pelo Blueprint |
| `DB_SSL` | `true` (Render exige SSL no PostgreSQL) |
| `NODE_ENV` | `production` |
| `JWT_SECRET` | Gerado automaticamente pelo Blueprint (`generateValue`) |

**Observações (plano gratuito):** o serviço hiberna após inatividade (o primeiro acesso pode demorar alguns segundos) e o PostgreSQL gratuito expira conforme a política do Render. Para uso contínuo, avalie um plano pago.

## API (resumo)

| Método | Rota | Auth | Descrição |
|---|---|:---:|---|
| GET | `/api/categorias` | não | Lista categorias ativas |
| GET | `/api/categorias/:id/produtos` | não | Lista produtos ativos da categoria |
| GET | `/api/produtos/:id` | não | Detalhe de produto ativo |
| POST | `/api/contato` | não | Envia mensagem de contato |
| POST | `/api/auth/login` | não | Login administrador |
| POST | `/api/auth/logout` | não | Encerra sessão |
| GET | `/api/auth/sessao` | sim | Verifica sessão ativa |
| GET/POST | `/api/admin/categorias` | sim | Listar/cadastrar categorias |
| PUT | `/api/admin/categorias/:id` | sim | Editar categoria |
| GET/POST | `/api/admin/produtos` | sim | Listar/cadastrar produtos |
| PUT | `/api/admin/produtos/:id` | sim | Editar produto |
| DELETE | `/api/admin/produtos/:id` | sim | Inativar produto (exclusão lógica) |
| GET | `/api/admin/mensagens` | sim | Listar mensagens |
| PUT | `/api/admin/mensagens/:id/lida` | sim | Marcar mensagem como lida |

## Autoria

Projeto acadêmico individual — João Gabriel Correa Cotta  
Engenharia da Computação (EAD) — UNISAL  
Cliente: Tania Cotta (Consultora de Beleza e Bem-Estar Mary Kay)
