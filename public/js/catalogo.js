const CORES = ['rosa', 'salmao', 'rosa', 'salmao'];

async function carregar() {
  try {
    const catResp = await fetch('/api/categorias', { cache: 'no-store' });
    if (!catResp.ok) throw new Error('falha');
    const categorias = await catResp.json();
    // Reúne os produtos ativos de cada categoria (rotas públicas do Word).
    const listas = await Promise.all(categorias.map(async (c) => {
      const r = await fetch(`/api/categorias/${c.id_categoria}/produtos`, { cache: 'no-store' });
      if (!r.ok) throw new Error('falha');
      const lista = await r.json();
      return lista.map((p) => ({ ...p, id_categoria: c.id_categoria, categoria: c.nome }));
    }));
    const produtos = listas.flat();
    const filtro = $('#filtro');
    categorias.forEach((c) => filtro.append(new Option(c.nome, c.id_categoria)));

    const params = new URLSearchParams(location.search);
    const inicial = params.get('categoria');
    if (inicial && categorias.some((c) => String(c.id_categoria) === inicial)) {
      filtro.value = inicial;
    }

    function renderizar() {
      const termo = $('#busca').value.trim().toLowerCase();
      const cat = filtro.value;
      const lista = produtos.filter((p) =>
        (!cat || String(p.id_categoria) === cat) &&
        (!termo || p.nome.toLowerCase().includes(termo) || (p.categoria || '').toLowerCase().includes(termo))
      );
      const grade = $('#produtos');
      grade.replaceChildren();
      $('#aviso').textContent = lista.length === 0 ? 'Nenhum produto encontrado.' : '';
      lista.forEach((p, i) => grade.appendChild(criarCartao(p, i)));
    }

    $('#busca').addEventListener('input', renderizar);
    filtro.addEventListener('change', renderizar);
    renderizar();
  } catch (e) {
    $('#aviso').textContent = 'Não foi possível carregar o catálogo. Tente novamente ou visite o Instagram @taniaaquilco.';
  }
}

function criarCartao(p, i) {
  const card = document.createElement('article');
  card.className = 'cartao';
  const moldura = document.createElement('div');
  moldura.className = `moldura ${CORES[i % CORES.length]}`;
  const img = document.createElement('img');
  img.src = p.imagem_url || '/imagens/clearproof.jpeg';
  img.alt = p.nome;
  img.loading = 'lazy';
  moldura.appendChild(img);
  const titulo = document.createElement('h3');
  titulo.textContent = p.nome;
  const cat = document.createElement('p');
  cat.className = 'cat';
  cat.textContent = p.categoria || '';
  const desc = document.createElement('p');
  desc.className = 'desc';
  desc.textContent = p.descricao || 'Descrição a ser confirmada com a cliente.';
  const botao = document.createElement('a');
  botao.className = 'botao-contorno';
  botao.href = `/produto.html?id=${p.id_produto}`;
  botao.textContent = 'Ver detalhes';
  card.append(moldura, titulo, cat, desc, botao);
  return card;
}

carregar();
