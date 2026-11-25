import { openDb, ftsQuery } from './lib/db.js';

const input = process.argv.slice(2).filter(v => v !== '--').join(' ').trim();
if (!input) {
  console.error('Uso: pnpm search "data table filtros"');
  process.exit(1);
}
const query = ftsQuery(input);
if (!query) {
  console.error('A busca precisa ter letras ou números.');
  process.exit(1);
}
const db = openDb();
try {
  const rows = db.prepare(`SELECT r.id,r.nome,r.tipo,r.fonte,r.modo,r.descricao,r.ponteiro,
    snippet(records_fts,1,'[',']',' … ',18) AS trecho
    FROM records_fts JOIN records r ON r.rowid=records_fts.rowid
    WHERE records_fts MATCH ? ORDER BY bm25(records_fts) LIMIT 20`).all(query);
  console.log(JSON.stringify({ consulta: input, resultados: rows.length, itens: rows }, null, 2));
} finally { db.close(); }
