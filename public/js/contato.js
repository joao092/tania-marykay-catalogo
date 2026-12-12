function mostrarConfirmacao() {
  $('#formulario').hidden = true;
  $('#confirmacao').hidden = false;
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
    mostrarConfirmacao();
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
