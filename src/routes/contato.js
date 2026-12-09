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
    `INSERT INTO mensagens_contato (nome, email, assunto, mensagem)
     VALUES ($1, $2, $3, $4)`,
    [dados.nome, dados.email, dados.assunto, dados.mensagem]);
  res.status(201).json({ mensagem: 'Mensagem enviada com sucesso.' });
});

module.exports = router;
