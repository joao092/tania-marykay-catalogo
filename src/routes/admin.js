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

/* ---------- Categorias (RF08) ---------- */
router.get('/categorias', async (req, res) => {
  const r = await db.query('SELECT * FROM categorias ORDER BY nome');
  res.json(r.rows);
});

router.post('/categorias', async (req, res) => {
  const { dados, erros, valido } = validarCategoria(req.body || {});
  if (!valido) return recusar(res, erros);
  try {
    const r = await db.query(
      `INSERT INTO categorias (nome, descricao, ativa)
       VALUES ($1, $2, $3) RETURNING *`,
      [dados.nome, dados.descricao, dados.ativa]);
    res.status(201).json(r.rows[0]);
  } catch (e) { tratarErroBanco(e, res); }
});

router.put('/categorias/:id', async (req, res) => {
  const id = lerId(req.params.id);
  const { dados, erros, valido } = validarCategoria(req.body || {});
  if (!id) return res.status(400).json({ erro: 'Categoria inválida.' });
  if (!valido) return recusar(res, erros);
  try {
    const r = await db.query(
      `UPDATE categorias SET nome = $1, descricao = $2, ativa = $3
        WHERE id_categoria = $4 RETURNING *`,
      [dados.nome, dados.descricao, dados.ativa, id]);
    if (r.rowCount === 0) {
      return res.status(404).json({ erro: 'Categoria não encontrada.' });
    }
    res.json(r.rows[0]);
  } catch (e) { tratarErroBanco(e, res); }
});

/* ---------- Produtos (RF08) ---------- */
router.get('/produtos', async (req, res) => {
  const r = await db.query(
    `SELECT p.*, c.nome AS categoria
       FROM produtos p JOIN categorias c USING (id_categoria)
      ORDER BY p.nome`);
  res.json(r.rows);
});

router.post('/produtos', async (req, res) => {
  const { dados, erros, valido } = validarProduto(req.body || {});
  if (!valido) return recusar(res, erros);
  try {
    const r = await db.query(
      `INSERT INTO produtos
         (id_categoria, nome, descricao, imagem_url, ativo)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [dados.id_categoria, dados.nome, dados.descricao,
       dados.imagem_url, dados.ativo]);
    res.status(201).json(r.rows[0]);
  } catch (e) { tratarErroBanco(e, res); }
});

router.put('/produtos/:id', async (req, res) => {
  const id = lerId(req.params.id);
  const { dados, erros, valido } = validarProduto(req.body || {});
  if (!id) return res.status(400).json({ erro: 'Produto inválido.' });
  if (!valido) return recusar(res, erros);
  try {
    const r = await db.query(
      `UPDATE produtos SET id_categoria = $1, nome = $2, descricao = $3,
              imagem_url = $4, ativo = $5
        WHERE id_produto = $6 RETURNING *`,
      [dados.id_categoria, dados.nome, dados.descricao,
       dados.imagem_url, dados.ativo, id]);
    if (r.rowCount === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado.' });
    }
    res.json(r.rows[0]);
  } catch (e) { tratarErroBanco(e, res); }
});

// Inativação lógica: o produto deixa de aparecer, mas não é apagado
router.delete('/produtos/:id', async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'Produto inválido.' });
  const r = await db.query(
    'UPDATE produtos SET ativo = FALSE WHERE id_produto = $1', [id]);
  if (r.rowCount === 0) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }
  res.json({ mensagem: 'Produto inativado.' });
});

/* ---------- Mensagens de contato (RF09) ---------- */
router.get('/mensagens', async (req, res) => {
  const r = await db.query(
    'SELECT * FROM mensagens_contato ORDER BY lida, criada_em DESC');
  res.json(r.rows);
});

router.put('/mensagens/:id/lida', async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'Mensagem inválida.' });
  const r = await db.query(
    'UPDATE mensagens_contato SET lida = TRUE WHERE id_mensagem = $1', [id]);
  if (r.rowCount === 0) {
    return res.status(404).json({ erro: 'Mensagem não encontrada.' });
  }
  res.json({ mensagem: 'Mensagem marcada como lida.' });
});

module.exports = router;
