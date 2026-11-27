const express = require('express');
const router = express.Router();

// GET /autores
router.get('/', async (req, res) => {
  const [rows] = await req.app.locals.db.execute(
    'SELECT id_autor, nome FROM Autor ORDER BY nome'
  );
  return res.json(rows);
});

// GET /autores/:id/livros
router.get('/:id/livros', async (req, res) => {
  const autorId = Number(req.params.id);
  if (!Number.isSafeInteger(autorId) || autorId <= 0) {
    return res.status(400).json({ erro: 'ID inválido' });
  }

  const [autores] = await req.app.locals.db.execute(
    'SELECT id_autor, nome FROM Autor WHERE id_autor = ?',
    [autorId]
  );
  if (!autores.length) {
    return res.status(404).json({ erro: 'Autor não encontrado' });
  }

  const [livros] = await req.app.locals.db.execute(
    `SELECT l.id_livro, l.titulo, l.ano, l.lido, a.nome AS autor
     FROM Livro l
     INNER JOIN Autor a ON a.id_autor = l.autor_id
     WHERE l.autor_id = ?
     ORDER BY l.id_livro`,
    [autorId]
  );
  return res.json({ autor: autores[0], livros });
});

module.exports = router;