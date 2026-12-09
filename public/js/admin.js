const $ = (s) => document.querySelector(s);
const JSON_HEADERS = { 'Content-Type': 'application/json' };

async function api(url, opcoes) {
  const r = await fetch(url, opcoes || { cache: 'no-store' });
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(dados.erro || 'Não foi possível concluir.');
  return dados;
}

function mostrarPainel(logado) {
  $('#painel-login').hidden = logado;
  $('#painel-admin').hidden = !logado;
}

function mostrarArea(area) {
  $('#area-gerenciar').hidden = area !== 'gerenciar';
  $('#area-mensagens').hidden = area !== 'mensagens';
}

function dataHora(valor) {
  if (!valor) return '';
  const d = new Date(valor);
  return d.toLocaleString('pt-BR');
}

function linha(celulas, acoes) {
  const tr = document.createElement('tr');
  celulas.forEach((texto) => {
    const td = document.createElement('td');
    td.textContent = texto;
    tr.appendChild(td);
  });
  const tdAcoes = document.createElement('td');
  tdAcoes.className = 'acoes';
  acoes.forEach((a) => tdAcoes.appendChild(a));
  tr.appendChild(tdAcoes);
  return tr;
}

function botaoAcao(rotulo, acao) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = rotulo;
  b.addEventListener('click', acao);
  return b;
}

function estado(texto) {
  const span = document.createElement('span');
  span.className = 'estado';
  span.textContent = texto;
  return span;
}

let categoriasCache = [];

async function carregarTudo() {
  const [categorias, produtos, mensagens] = await Promise.all([
    api('/api/admin/categorias'),
    api('/api/admin/produtos'),
    api('/api/admin/mensagens'),
  ]);
  categoriasCache = categorias;

  const select = $('#prod-categoria');
  select.replaceChildren();
  categorias.forEach((c) => select.append(new Option(c.nome, c.id_categoria)));

  const tabelaProdutos = $('#lista-produtos');
  tabelaProdutos.replaceChildren();
  produtos.forEach((p) => {
    tabelaProdutos.appendChild(linha([p.nome, p.categoria || '', p.ativo ? 'Ativo' : 'Inativo'], [
      botaoAcao('Editar', () => editarProduto(p)),
      botaoAcao('Inativar', async () => {
        await api(`/api/admin/produtos/${p.id_produto}`, { method: 'DELETE' });
        carregarTudo();
      }),
    ]));
  });

  const tabelaCategorias = $('#lista-categorias');
  tabelaCategorias.replaceChildren();
  categorias.forEach((c) => {
    tabelaCategorias.appendChild(linha([c.nome, c.ativa ? 'Ativa' : 'Inativa'], [
      botaoAcao('Editar', () => editarCategoria(c)),
      botaoAcao('Inativar', async () => {
        await api(`/api/admin/categorias/${c.id_categoria}`, {
          method: 'PUT', headers: JSON_HEADERS,
          body: JSON.stringify({ nome: c.nome, descricao: c.descricao, ativa: false }),
        });
        carregarTudo();
      }),
    ]));
  });

  const caixa = $('#lista-mensagens');
  caixa.replaceChildren();
  const novas = mensagens.filter((m) => !m.lida).length;
  $('#aba-mensagens').textContent = `Consultar mensagens recebidas (${novas} ${novas === 1 ? 'nova' : 'novas'})`;
  mensagens.forEach((m) => {
    const div = document.createElement('div');
    div.className = 'mensagem' + (m.lida ? '' : ' nova');
    const titulo = document.createElement('strong');
    titulo.textContent = m.assunto;
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.append(document.createTextNode(`${m.nome} · `));
    const link = document.createElement('a');
    link.href = `mailto:${m.email}`;
    link.textContent = m.email;
    meta.append(link, document.createTextNode(` · ${dataHora(m.criada_em)}`));
    const texto = document.createElement('p');
    texto.textContent = m.mensagem;
    div.append(titulo, meta, texto);
    if (!m.lida) {
      div.appendChild(botaoAcao('Marcar como lida', async () => {
        await api(`/api/admin/mensagens/${m.id_mensagem}/lida`, { method: 'PUT' });
        carregarTudo();
      }));
    }
    caixa.appendChild(div);
  });
}

function editarProduto(p) {
  $('#prod-id').value = p.id_produto;
  $('#prod-nome').value = p.nome;
  $('#prod-categoria').value = p.id_categoria;
  $('#prod-descricao').value = p.descricao || '';
  $('#prod-imagem').value = p.imagem_url || '';
  $('#prod-ativo').checked = p.ativo;
  $('#titulo-produto').textContent = 'Editar produto';
  $('#form-produto').hidden = false;
  $('#prod-nome').focus();
}

function editarCategoria(c) {
  $('#cat-id').value = c.id_categoria;
  $('#cat-nome').value = c.nome;
  $('#cat-descricao').value = c.descricao || '';
  $('#cat-ativa').checked = c.ativa;
  $('#titulo-categoria').textContent = 'Editar categoria';
  $('#form-categoria').hidden = false;
  $('#cat-nome').focus();
}

$('#form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/auth/login', {
      method: 'POST', headers: JSON_HEADERS,
      body: JSON.stringify({ email: $('#login-email').value, senha: $('#login-senha').value }),
    });
    $('#login-senha').value = '';
    $('#retorno-login').textContent = '';
    mostrarPainel(true);
    await carregarTudo();
  } catch (erro) {
    $('#retorno-login').textContent = erro.message;
  }
});

$('#sair').addEventListener('click', async () => {
  await api('/api/auth/logout', { method: 'POST' });
  mostrarPainel(false);
});

$('#aba-gerenciar').addEventListener('click', () => mostrarArea('gerenciar'));
$('#aba-mensagens').addEventListener('click', () => mostrarArea('mensagens'));

$('#novo-produto').addEventListener('click', () => {
  $('#form-produto').reset();
  $('#prod-id').value = '';
  $('#titulo-produto').textContent = 'Novo produto';
  $('#form-produto').hidden = false;
  $('#prod-nome').focus();
});
$('#cancelar-produto').addEventListener('click', () => { $('#form-produto').hidden = true; });

$('#nova-categoria').addEventListener('click', () => {
  $('#form-categoria').reset();
  $('#cat-id').value = '';
  $('#titulo-categoria').textContent = 'Nova categoria';
  $('#form-categoria').hidden = false;
  $('#cat-nome').focus();
});
$('#cancelar-categoria').addEventListener('click', () => { $('#form-categoria').hidden = true; });

$('#form-produto').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = $('#prod-id').value;
  const corpo = {
    id_categoria: $('#prod-categoria').value,
    nome: $('#prod-nome').value,
    descricao: $('#prod-descricao').value,
    imagem_url: $('#prod-imagem').value,
    ativo: $('#prod-ativo').checked,
  };
  try {
    await api(id ? `/api/admin/produtos/${id}` : '/api/admin/produtos', {
      method: id ? 'PUT' : 'POST', headers: JSON_HEADERS, body: JSON.stringify(corpo),
    });
    $('#form-produto').hidden = true;
    $('#retorno-admin').textContent = 'Produto salvo com sucesso.';
    carregarTudo();
  } catch (erro) {
    $('#retorno-admin').textContent = erro.message;
  }
});

$('#form-categoria').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = $('#cat-id').value;
  const corpo = {
    nome: $('#cat-nome').value,
    descricao: $('#cat-descricao').value,
    ativa: $('#cat-ativa').checked,
  };
  try {
    await api(id ? `/api/admin/categorias/${id}` : '/api/admin/categorias', {
      method: id ? 'PUT' : 'POST', headers: JSON_HEADERS, body: JSON.stringify(corpo),
    });
    $('#form-categoria').hidden = true;
    $('#retorno-categoria').textContent = 'Categoria salva com sucesso.';
    carregarTudo();
  } catch (erro) {
    $('#retorno-categoria').textContent = erro.message;
  }
});

api('/api/auth/sessao')
  .then(() => { mostrarPainel(true); return carregarTudo(); })
  .catch(() => mostrarPainel(false));
