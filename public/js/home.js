const IMAGENS = {
  'Cuidados com a pele': '/imagens/clearproof.jpeg',
  'Cuidados corporais': '/imagens/corpo.jpeg',
  'Fragrâncias': '/imagens/fragrancias.jpeg',
  'Maquiagem': '/imagens/blush-at-play.jpeg',
};

async function carregarCategorias() {
  const area = document.querySelector('#categorias');
  try {
    const resposta = await fetch('/api/categorias', { cache: 'no-store' });
    if (!resposta.ok) throw new Error('falha');
    const categorias = await resposta.json();
    categorias.forEach((cat) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cartao-categoria';
      card.setAttribute('aria-label', `Ver produtos de ${cat.nome}`);
      const img = document.createElement('img');
      img.src = IMAGENS[cat.nome] || '/imagens/clearproof.jpeg';
      img.alt = '';
      const nome = document.createElement('strong');
      nome.textContent = cat.nome;
      card.append(img, nome);
      card.addEventListener('click', () => {
        location.href = `/catalogo.html?categoria=${cat.id_categoria}`;
      });
      area.appendChild(card);
    });
  } catch (e) {
    const aviso = document.createElement('p');
    aviso.className = 'aviso';
    aviso.textContent = 'Não foi possível carregar as categorias. Tente novamente.';
    area.appendChild(aviso);
  }
}

carregarCategorias();
