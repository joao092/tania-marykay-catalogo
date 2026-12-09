const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const db = require('../db');
const { limpar } = require('../validacao');
const { exigirAdmin } = require('../middleware/auth');

const router = express.Router();
const DUAS_HORAS = 2 * 60 * 60 * 1000;

// Limita tentativas de login para dificultar ataques de força bruta
const limitarLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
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
    [email]);
  const usuario = r.rows[0];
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
