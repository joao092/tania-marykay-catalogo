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
| RNF05 | Comunicação por HTTPS quando o website for publicado |
| RNF06 | Coleta apenas dos dados necessários para responder ao contato |

## Tecnologias

- **Front-end:** HTML5, CSS3, JavaScript (sem framework)
- **Back-end:** Node.js 18+, Express.js 5
- **Banco de dados:** PostgreSQL
- **Segurança:** helmet, JWT em cookie `httpOnly`, bcryptjs, rate limit, consultas parametrizadas

## Estrutura do projeto

```text
.
├── banco.sql                 # DDL PostgreSQL + carga das 4 categorias (idempotente)
├── scripts/
│   ├── init-db.js            # Executa banco.sql via DATABASE_URL (build no Render)
│   └── criar-admin.js        # Cria o administrador com hash bcrypt
├── src/
│   ├── db.js                 # Pool PostgreSQL + consultas parametrizadas
│   ├── validacao.js          # Limpeza e validação no servidor
│   ├── server.js             # Express, estáticos, API e tratamento de erros
│   ├── middleware/auth.js    # Proteção das rotas administrativas
│   └── routes/
│       ├── catalogo.js       # GET categorias/produtos (público)
│       ├── contato.js        # POST mensagem de contato
│       ├── auth.js           # Login, logout e sessão
│       └── admin.js          # Categorias, produtos e mensagens (autenticado)
├── public/
│   ├── index.html            # Página inicial (apresentação e categorias)
│   ├── catalogo.html         # Catálogo com busca e filtro por categoria
│   ├── produto.html          # Detalhes do produto + formulário de contato
│   ├── sobre.html            # Sobre a consultora
│   ├── contato.html          # Formulário de contato e confirmação
│   ├── admin.html            # Login e painel administrativo
│   ├── css/estilo.css        # Estilos responsivos e acessíveis
│   ├── js/{home,catalogo,produto,contato,admin}.js
│   └── imagens/              # Fotos dos produtos extraídas do Word
├── docs/                     # ARQUITETURA.md e imagens extraídas do Word
├── .env.example
├── .gitignore
├── render.yaml               # Blueprint: Web Service + PostgreSQL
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
Copy-Item .env.example .env
```
```bash
cp .env.example .env
```

Edite `.env`: informe `DATABASE_URL`, `JWT_SECRET` (segredo longo e aleatório) e mantenha `DB_SSL=false` no local.

### 4. Criar banco, tabelas e administrador
```bash
npm run db:init
npm run criar-admin -- "Tania Cotta" email@exemplo.com "SenhaForte123"
```

### 5. Iniciar o servidor
```bash
npm start
```
- Site público: **http://localhost:3000**
- Administração: **http://localhost:3000/admin.html**

## Publicar no GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/tania-marykay-catalogo.git
git push -u origin main
```
> O `.env` não é enviado (`.gitignore`). O repositório use formato SHA-256.

## Deploy no Render

Depois do push: **New + → Blueprint** → selecione o repositório. O `render.yaml` cria o Web Service Node.js e o PostgreSQL, roda `npm install && npm run db:init` no build e gera o `JWT_SECRET`.

Após o deploy, crie o administrador no **Shell** do Web Service:
```bash
npm run criar-admin -- "Tania Cotta" email@exemplo.com "SenhaForte123"
```

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | Preenchida pelo Blueprint |
| `DB_SSL` | `true` |
| `NODE_ENV` | `production` |
| `JWT_SECRET` | Gerado automaticamente |

## API (resumo)

| Método | Rota | Auth | Descrição |
|---|---|:---:|---|
| GET | `/api/categorias` | não | Categorias ativas |
| GET | `/api/produtos` | não | Todos os produtos ativos (busca/filtro do catálogo) |
| GET | `/api/categorias/:id/produtos` | não | Produtos ativos da categoria |
| GET | `/api/produtos/:id` | não | Detalhe do produto ativo |
| POST | `/api/contato` | não | Registrar mensagem |
| POST | `/api/auth/login` | não | Login (cookie JWT, 2 h) |
| GET | `/api/auth/sessao` | sim | Verificar sessão |
| POST | `/api/auth/logout` | não | Encerrar sessão |
| GET/POST | `/api/admin/categorias` | sim | Listar / cadastrar |
| PUT | `/api/admin/categorias/:id` | sim | Editar |
| GET/POST | `/api/admin/produtos` | sim | Listar / cadastrar |
| PUT | `/api/admin/produtos/:id` | sim | Editar |
| DELETE | `/api/admin/produtos/:id` | sim | Inativar (lógico) |
| GET | `/api/admin/mensagens` | sim | Listar mensagens |
| PUT | `/api/admin/mensagens/:id/lida` | sim | Marcar como lida |

## Autoria

Projeto acadêmico individual — João Gabriel Correa Cotta  
Engenharia da Computação (EAD) — UNISAL  
Cliente: Tania Cotta (Consultora de Beleza e Bem-Estar Mary Kay)
