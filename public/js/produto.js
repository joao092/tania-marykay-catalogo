const $ = (s) => document.querySelector(s);
const CAMPOS = ['nome', 'email', 'assunto', 'mensagem'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ERROS = {
  nome: 'Informe o seu nome.',
  email: 'Informe um e-mail válido, como nome@exemplo.com.',
  assunto: 'Informe o assunto.',
  mensagem: 'Escreva sua mensagem.',
};

async function carregarProduto() {
  const id = new URLSearchParams(location.search).get('id');
  if (!id) return;
  try {
    const r = await fetch(`/api/produtos/${encodeURIComponent(id)}`, { cache: 'no-store' });
    if (!r.ok) throw new Error('falha');
    const p = await r.json();
    $('#det-nome').textContent = p.nome;
    $('#det-categoria').textContent = p.categoria || '';
    $('#det-descricao').textContent = p.descricao || 'Descrição a ser confirmada com a cliente.';
    const img = $('#det-imagem');
    img.src = p.imagem_url || '/imagens/clearproof.jpeg';
    img.alt = p.nome;
    const assunto = $('#assunto');
    if (!assunto.value) assunto.value = `Interesse em ${p.nome}`;
  } catch (e) {
    $('#det-nome').textContent = 'Produto não encontrado';
  }
}

function mostrarErro(campo, mensagem) {
  $('#erro-' + campo).textContent = mensagem || '';
  if (mensagem) $('#' + campo).setAttribute('aria-invalid', 'true');
  else $('#' + campo).removeAttribute('aria-invalid');
}

function validar() {
  let primeiro = null;
  CAMPOS.forEach((c) => {
    const valor = $('#' + c).value.trim();
    let erro = '';
    if (!valor) erro = ERROS[c];
    else if (c === 'email' && !EMAIL_RE.test(valor)) erro = ERROS.email;
    mostrarErro(c, erro);
    if (erro && !primeiro) primeiro = c;
  });
  if (primeiro) $('#' + primeiro).focus();
  return !primeiro;
}

$('#form-contato').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validar()) return;
  const corpo = {};
  CAMPOS.forEach((c) => { corpo[c] = $('#' + c).value.trim(); });
  try {
    const r = await fetch('/api/contato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    });
    const dados = await r.json().catch(() => ({}));
    if (!r.ok) {
      Object.keys(dados.campos || {}).forEach((c) => mostrarErro(c, dados.campos[c]));
      return;
    }
    $('#form-contato').reset();
    $('#formulario').hidden = true;
    $('#confirmacao').hidden = false;
  } catch (erro) {
    const aviso = document.createElement('p');
    aviso.className = 'aviso';
    aviso.textContent = 'Não foi possível enviar. Tente novamente ou fale pelo Instagram.';
    $('#form-contato').appendChild(aviso);
  }
});

$('#outra-mensagem').addEventListener('click', () => {
  $('#confirmacao').hidden = true;
  $('#formulario').hidden = false;
  $('#nome').focus();
});

carregarProduto();
