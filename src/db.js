const { Pool } = require('pg');

// A conexão usa apenas variáveis de ambiente: nenhuma credencial fica no código.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

// Consultas parametrizadas ($1, $2...) evitam SQL Injection.
function query(texto, parametros) {
  return pool.query(texto, parametros);
}

module.exports = { query };
