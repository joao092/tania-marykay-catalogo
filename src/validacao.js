const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROLE_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

// Remove caracteres de controle, apara espaços e limita o tamanho do texto.
function limpar(valor, max) {
  return String(valor ?? '').replace(CONTROLE_RE, '').trim().slice(0, max);
}

function resultado(dados, erros) {
  return { dados, erros, valido: Object.keys(erros).length === 0 };
}

function validarContato(corpo) {
  const dados = {
    nome: limpar(corpo.nome, 120),
    email: limpar(corpo.email, 254).toLowerCase(),
    assunto: limpar(corpo.assunto, 150),
    mensagem: limpar(corpo.mensagem, 2000),
  };
  const erros = {};
  if (!dados.nome) erros.nome = 'Informe o seu nome.';
  if (!dados.email) erros.email = 'Informe o seu e-mail.';
  else if (!EMAIL_RE.test(dados.email)) erros.email = 'Informe um e-mail válido.';
  if (!dados.assunto) erros.assunto = 'Informe o assunto.';
  if (!dados.mensagem) erros.mensagem = 'Escreva a sua mensagem.';
  return resultado(dados, erros);
}

function validarCategoria(corpo) {
  const dados = {
    nome: limpar(corpo.nome, 80),
    descricao: limpar(corpo.descricao, 500) || null,
    ativa: corpo.ativa === undefined ? true : Boolean(corpo.ativa),
  };
  const erros = {};
  if (!dados.nome) erros.nome = 'Informe o nome da categoria.';
  return resultado(dados, erros);
}

function validarProduto(corpo) {
  const dados = {
    id_categoria: Number.parseInt(corpo.id_categoria, 10),
    nome: limpar(corpo.nome, 150),
    descricao: limpar(corpo.descricao, 2000) || null,
    imagem_url: limpar(corpo.imagem_url, 500) || null,
    ativo: corpo.ativo === undefined ? true : Boolean(corpo.ativo),
  };
  const erros = {};
  if (!Number.isInteger(dados.id_categoria) || dados.id_categoria < 1)
    erros.id_categoria = 'Escolha uma categoria.';
  if (!dados.nome) erros.nome = 'Informe o nome do produto.';
  if (dados.imagem_url && !/^(https?:\/\/|\/(?!\/))/i.test(dados.imagem_url))
    erros.imagem_url = 'Use um endereço iniciado por http://, https:// ou /.';
  return resultado(dados, erros);
}

// Aceita apenas números inteiros positivos (rejeita "1;DROP", "-1", "abc")
function lerId(valor) {
  if (!/^\d{1,9}$/.test(String(valor))) return null;
  const id = Number(valor);
  return id > 0 ? id : null;
}

module.exports = {
  limpar, validarContato, validarCategoria, validarProduto, lerId,
};
