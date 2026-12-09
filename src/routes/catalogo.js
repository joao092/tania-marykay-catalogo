const express = require('express');
const db = require('../db');
const { lerId } = require('../validacao');

const router = express.Router();

// RF02 - lista as categorias visíveis
router.get('/categorias', async (req, res) => {
  const r = await db.query(
    `SELECT id_categoria, nome, descricao
       FROM categorias WHERE ativa = TRUE ORDER BY nome`);
  res.json(r.rows);
});

// RF03 - lista somente os produtos ativos de uma categoria
router.get('/categorias/:id/produtos', async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'Categoria inválida.' });
  const r = await db.query(
    `SELECT p.id_produto, p.nome, p.descricao, p.imagem_url
       FROM produtos p
       JOIN categorias c ON c.id_categoria = p.id_categoria
      WHERE p.id_categoria = $1 AND p.ativo = TRUE AND c.ativa = TRUE
      ORDER BY p.nome`, [id]);
  res.json(r.rows);
});

// Lista todos os produtos ativos (catálogo com filtro "Todas" e busca)
router.get('/produtos', async (req, res) => {
  const r = await db.query(
    `SELECT p.id_produto, p.id_categoria, p.nome, p.descricao, p.imagem_url,
            c.nome AS categoria
       FROM produtos p
       JOIN categorias c ON c.id_categoria = p.id_categoria
      WHERE p.ativo = TRUE AND c.ativa = TRUE
      ORDER BY p.nome`);
  res.json(r.rows);
});

// RF04 - detalhes de um produto ativo
router.get('/produtos/:id', async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) return res.status(400).json({ erro: 'Produto inválido.' });
  const r = await db.query(
    `SELECT p.id_produto, p.nome, p.descricao, p.imagem_url,
            c.nome AS categoria
       FROM produtos p
       JOIN categorias c ON c.id_categoria = p.id_categoria
      WHERE p.id_produto = $1 AND p.ativo = TRUE AND c.ativa = TRUE`, [id]);
  if (r.rowCount === 0) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }
  res.json(r.rows[0]);
});

module.exports = router;
