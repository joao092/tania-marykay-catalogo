const $ = (s) => document.querySelector(s);
const json = { 'Content-Type': 'application/json' };

async function api(url, opcoes) {
  const r = await fetch(url, opcoes);
  const dados = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(dados.erro || 'Não foi possível concluir.');
  return dados;
}

function item(texto, ...botoes) {
  const li = document.createElement('li');
  li.append(texto + ' ', ...botoes);
  return li;
}

function botao(rotulo, acao) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = rotulo;
  b.addEventListener('click', acao);
  return b;
}

function mostrarPainel(logado) {
  $('#painel-login').hidden = logado;
  $('#painel-admin').hidden = !logado;
  $('#sair').hidden = !logado;
}

async function carregarTudo() {
  const [categorias, produtos, mensagens] = await Promise.all([
    api('/api/admin/categorias'),
    api('/api/admin/produtos'),
    api('/api/admin/mensagens'),
  ]);
  const select = $('#prod-categoria');
  select.replaceChildren();
  categorias.forEach((c) => select.append(new Option(c.nome, c.id_categoria)));

  const lista = $('#lista-produtos');
  lista.replaceChildren();
  produtos.forEach((p) => {
    const estado = p.ativo ? '' : ' (inativo)';
    lista.append(item(`${p.nome} - ${p.categoria}${estado}`,
      botao('Editar', () => editarProduto(p)),
      botao('Inativar', () => inativarProduto(p.id_produto))));
  });

  const caixa = $('#lista-mensagens');
  caixa.replaceChildren();
  mensagens.forEach((m) => {
    const marca = m.lida ? '' : '[nova] ';
    const texto = `${marca}${m.nome} <${m.email}> - ${m.assunto}: ${m.mensagem}`;
    caixa.append(item(texto, m.lida ? '' : botao('Marcar como lida', async () => {
      await api(`/api/admin/mensagens/${m.id_mensagem}/lida`, { method: 'PUT' });
      carregarTudo();
    })));
  });
}

function editarProduto(p) {
  $('#prod-id').value = p.id_produto;
  $('#prod-nome').value = p.nome;
  $('#prod-categoria').value = p.id_categoria;
  $('#prod-imagem').value = p.imagem_url || '';
  $('#prod-descricao').value = p.descricao || '';
  $('#prod-ativo').checked = p.ativo;
  $('#prod-nome').focus();
}

async function inativarProduto(id) {
  await api(`/api/admin/produtos/${id}`, { method: 'DELETE' });
  carregarTudo();
}

$('#form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/auth/login', {
      method: 'POST', headers: json,
      body: JSON.stringify({
        email: $('#login-email').value, senha: $('#login-senha').value,
      }),
    });
    $('#login-senha').value = '';
    $('#retorno-login').textContent = '';
    mostrarPainel(true);
    carregarTudo();
  } catch (erro) {
    $('#retorno-login').textContent = erro.message;
  }
});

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
      method: id ? 'PUT' : 'POST', headers: json, body: JSON.stringify(corpo),
    });
    e.target.reset();
    $('#prod-id').value = '';
    $('#retorno-admin').textContent = 'Produto salvo com sucesso.';
    carregarTudo();
  } catch (erro) {
    $('#retorno-admin').textContent = erro.message;
  }
});

$('#sair').addEventListener('click', async () => {
  await api('/api/auth/logout', { method: 'POST' });
  mostrarPainel(false);
});

// Ao abrir a página, verifica se já existe uma sessão válida
api('/api/auth/sessao')
  .then(() => { mostrarPainel(true); carregarTudo(); })
  .catch(() => mostrarPainel(false));
