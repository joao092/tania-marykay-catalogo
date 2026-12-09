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
      'img-src': ["'self'", 'data:', 'https:'],
    },
  },
}));
app.use(express.json({ limit: '20kb' }));
app.use(cookieParser());

// Front-end estático (HTML, CSS e JavaScript)
app.use(express.static(path.join(__dirname, '..', 'public')));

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
app.listen(porta, () => console.log(`Servidor em http://localhost:${porta}`));
