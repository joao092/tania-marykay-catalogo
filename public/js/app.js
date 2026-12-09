const $ = (seletor) => document.querySelector(seletor);
const CAMPOS = ['nome', 'email', 'assunto', 'mensagem'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IMAGEM_PADRAO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160">' +
  '<rect width="100%" height="100%" fill="#f3e6eb"/></svg>');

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

/* ---------- Catálogo (RF02, RF03, RF04) ---------- */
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
    const url = `/api/categorias/${categoria.id_categoria}/produtos`;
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
    const p = await api(`/api/produtos/${id}`);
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

/* ---------- Formulário de contato (RF05) ---------- */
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
    if (!$('#' + c).value.trim()) erros[c] = 'Preencha este campo.';
  });
  const email = $('#email').value.trim();
  if (email && !EMAIL_RE.test(email)) erros.email = 'Informe um e-mail válido.';
  CAMPOS.forEach((c) => mostrarErro(c, erros[c]));
  const primeiro = CAMPOS.find((c) => erros[c]);
  if (primeiro) $('#' + primeiro).focus(); // destaca o campo com problema
  return !primeiro;
}

async function enviarContato(evento) {
  evento.preventDefault();
  const retorno = $('#retorno-contato');
  retorno.textContent = '';
  if (!validarFormulario()) return;
  const corpo = {};
  CAMPOS.forEach((c) => { corpo[c] = $('#' + c).value; });
  try {
    await api('/api/contato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    });
    $('#form-contato').reset();
    retorno.textContent = 'Mensagem enviada com sucesso. Obrigada pelo contato!';
  } catch (e) {
    CAMPOS.forEach((c) => mostrarErro(c, e.campos[c]));
    retorno.textContent = e.message + ' Se preferir, fale pelo Instagram.';
  }
}

$('#form-contato').addEventListener('submit', enviarContato);
$('#det-fechar').addEventListener('click', () => $('#detalhe').close());
carregarCategorias();
