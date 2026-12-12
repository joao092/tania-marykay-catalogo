# Tania Cotta | Beleza e Bem-Estar Mary Kay

Website institucional e catálogo de produtos da consultora Tania Cotta (Mary Kay), desenvolvido como Projeto Integrador VII da UNISAL.

- **Site publicado:** https://tania-marykay-swp5.onrender.com
- **Painel administrativo:** `/admin.html`

> Protótipo acadêmico. Produtos, textos e imagens são ilustrativos e dependem de confirmação da cliente. Não há preços, venda on-line ou estoque nesta etapa.

## Funcionalidades

- Página inicial com apresentação da consultora, vitrine e categorias do catálogo.
- Catálogo com busca por nome e filtro por categoria (somente produtos ativos).
- Página de detalhes do produto com formulário "Fale com a consultora".
- Página institucional "Sobre" e página de contato com confirmação de envio.
- Link para o Instagram [@taniaaquilco](https://www.instagram.com/taniaaquilco).
- Área administrativa com login, cadastro/edição/inativação de categorias e produtos e consulta das mensagens recebidas.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Front-end | HTML5, CSS3 e JavaScript |
| Back-end | Node.js com Express.js |
| Banco de dados | PostgreSQL |
| Autenticação | JWT em cookie `httpOnly` + bcrypt |
| Deploy | Render (Web Service + PostgreSQL) e GitHub |

## Estrutura do projeto

```
.
├── src/
│   ├── server.js              # Configuração do Express e das rotas
│   ├── db.js                  # Conexão com o PostgreSQL
│   ├── validacao.js           # Validação e limpeza dos dados no servidor
│   ├── middleware/auth.js     # Proteção das rotas administrativas
│   └── routes/
│       ├── catalogo.js        # Rotas públicas do catálogo
│       ├── contato.js         # Recebimento das mensagens de contato
│       ├── auth.js            # Login, logout e sessão
│       └── admin.js           # Categorias, produtos e mensagens (restrito)
├── public/
│   ├── index.html             # Página inicial
│   ├── catalogo.html          # Catálogo com busca e filtro
│   ├── produto.html           # Detalhes do produto + contato
│   ├── sobre.html             # Sobre a consultora
│   ├── contato.html           # Contato e confirmação
│   ├── admin.html             # Login e painel administrativo
│   ├── css/estilo.css         # Estilos responsivos e acessíveis
│   ├── js/
│   │   ├── app.js             # Utilitários comuns às páginas
│   │   ├── home.js
│   │   ├── catalogo.js
│   │   ├── produto.js
│   │   ├── contato.js
│   │   └── admin.js
│   └── imagens/               # Fotos ilustrativas dos produtos
├── scripts/
│   ├── init-db.js             # Aplica o banco.sql (idempotente)
│   └── criar-admin.js         # Cadastra o administrador (hash bcrypt)
├── banco.sql                  # Script físico do banco de dados
├── render.yaml                # Blueprint de deploy (Render)
├── .env.example               # Modelo das variáveis de ambiente
└── package.json
```

## Banco de dados

Tabelas: `categorias`, `produtos`, `mensagens_contato` e `usuarios`.
O script `banco.sql` cria a estrutura, os índices e os dados iniciais; pode ser executado mais de uma vez sem duplicar registros.

## Como executar localmente

Pré-requisitos: Node.js 18 ou superior e PostgreSQL em execução.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o banco e configure as variáveis de ambiente:

   ```bash
   cp .env.example .env
   ```

   Edite o `.env`:

   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL=postgresql://usuario:senha@localhost:5432/site_tania
   DB_SSL=false
   JWT_SECRET=troque-por-um-segredo-longo-e-aleatorio
   ```

3. Crie a estrutura e os dados iniciais:

   ```bash
   npm run db:init
   ```

4. Cadastre o administrador:

   ```bash
   npm run criar-admin -- "Tania Cotta" tania@exemplo.com "UmaSenhaForte123"
   ```

5. Inicie o servidor:

   ```bash
   npm start
   ```

   Acesse http://localhost:3000 e o painel em http://localhost:3000/admin.html.

## API

Rotas públicas:

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categorias` | Categorias ativas |
| GET | `/api/categorias/:id/produtos` | Produtos ativos da categoria |
| GET | `/api/produtos` | Todos os produtos ativos |
| GET | `/api/produtos/:id` | Detalhes de um produto ativo |
| POST | `/api/contato` | Registra uma mensagem de contato |

Autenticação:

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Login do administrador |
| POST | `/api/auth/logout` | Encerra a sessão |
| GET | `/api/auth/sessao` | Verifica a sessão atual |

Rotas administrativas (exigem login):

| Método | Rota | Descrição |
|---|---|---|
| GET/POST | `/api/admin/categorias` | Lista / cadastra categorias |
| PUT | `/api/admin/categorias/:id` | Edita ou inativa uma categoria |
| GET/POST | `/api/admin/produtos` | Lista / cadastra produtos |
| PUT | `/api/admin/produtos/:id` | Edita um produto |
| DELETE | `/api/admin/produtos/:id` | Inativa um produto (exclusão lógica) |
| GET | `/api/admin/mensagens` | Lista as mensagens recebidas |
| PUT | `/api/admin/mensagens/:id/lida` | Marca a mensagem como lida |

## Segurança

- Senhas gravadas somente como hash bcrypt.
- Sessão em token JWT com cookie `httpOnly`.
- Validação dos dados no navegador e novamente no servidor.
- Cabeçalhos de segurança com Helmet e limite de tentativas de login.
- Credenciais apenas em variáveis de ambiente (o `.env` não é versionado).

## Deploy

O arquivo `render.yaml` descreve o Web Service e o PostgreSQL. O build executa `npm install && npm run db:init` e o start executa `npm start`. O deploy é feito a partir do repositório GitHub na branch `main`.

---

Projeto Integrador VII (UNISAL) - Tania Cotta | Beleza e Bem-Estar Mary Kay.
