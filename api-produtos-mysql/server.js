require('dotenv').config();
const express = require('express');
const pool = require('./database/connection');
const produtosRoutes = require('./routes/produtos');
const categoriasRoutes = require('./routes/livro');

const app = express();
app.use(express.json());
app.locals.db = pool;
app.use('/livros', produtosRoutes);
app.use('/autores', categoriasRoutes);

// Tratamento de erros e app.listen() serão adicionados no slide 41.

app.use((req, res) => {
  return res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ erro: 'ID do livro já cadastrado' });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ erro: 'Autor informado não existe' });
  }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ erro: 'Registro possui vínculos' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido' });
  }
  return res.status(500).json({ erro: 'Erro interno do servidor' });
});

async function iniciar() {
  await pool.query('SELECT 1'); // Verifica a conexão antes de abrir a API
  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
}

iniciar().catch(err => { console.error('Falha ao iniciar:', err); process.exit(1); });