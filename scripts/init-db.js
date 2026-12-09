// Executa o script físico (banco.sql) no PostgreSQL definido em DATABASE_URL.
// É idempotente: pode ser chamado a cada deploy sem duplicar categorias.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('../src/db');

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('Defina DATABASE_URL no ambiente (ou no arquivo .env).');
    process.exit(1);
  }
  const sql = fs.readFileSync(path.join(__dirname, '..', 'banco.sql'), 'utf8');
  await db.query(sql);
  console.log('Banco de dados inicializado com sucesso.');
  process.exit(0);
}

main().catch((e) => {
  console.error('Erro ao inicializar o banco de dados:', e.message);
  process.exit(1);
});
