// Utilitários comuns a todas as páginas. Este arquivo é carregado antes do
// script específico de cada página (home, catálogo, produto, contato, admin).
const $ = (seletor) => document.querySelector(seletor);
const CAMPOS = ['nome', 'email', 'assunto', 'mensagem'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ERROS = {
  nome: 'Informe o seu nome.',
  email: 'Informe um e-mail válido, como nome@exemplo.com.',
  assunto: 'Informe o assunto.',
  mensagem: 'Escreva sua mensagem.',
};

// Exibe (ou limpa) a mensagem de erro de um campo do formulário de contato.
function mostrarErro(campo, mensagem) {
  $('#erro-' + campo).textContent = mensagem || '';
  if (mensagem) $('#' + campo).setAttribute('aria-invalid', 'true');
  else $('#' + campo).removeAttribute('aria-invalid');
}

// Primeira camada de validação do contato (a API repete a verificação no servidor).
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
