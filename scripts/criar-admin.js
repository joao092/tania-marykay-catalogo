// Uso: npm run criar-admin -- "Nome" email@exemplo.com "SenhaForte123"
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../src/db');

async function main() {
  const [nome, email, senha] = process.argv.slice(2);
  if (!nome || !email || !senha || senha.length < 8) {
    console.error('Informe nome, e-mail e senha (mínimo de 8 caracteres).');
    process.exit(1);
  }
  const hash = await bcrypt.hash(senha, 12); // a senha nunca é gravada pura
  await db.query(
    `INSERT INTO usuarios (nome, email, senha_hash) VALUES ($1, $2, $3)`,
    [nome, email.toLowerCase(), hash]);
  console.log('Administrador criado com sucesso.');
  process.exit(0);
}

main().catch((e) => {
  console.error('Erro ao criar administrador:', e.message);
  process.exit(1);
});
