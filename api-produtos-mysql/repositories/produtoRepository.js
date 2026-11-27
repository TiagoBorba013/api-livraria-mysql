const pool = require('../database/connection');

const COLUNAS = `l.id_livro, l.titulo, l.ano, l.lido, l.autor_id, a.nome AS autor`;
const JOIN = `FROM Livro l INNER JOIN Autor a ON a.id_autor = l.autor_id`;

async function listar(autorId = null) {
  const filtro = autorId === null ? '' : ' WHERE l.autor_id = ?';
  const parametros = autorId === null ? [] : [autorId];
  const [rows] = await pool.execute(
    `SELECT ${COLUNAS} ${JOIN}${filtro} ORDER BY l.id_livro`,
    parametros
  );
  return rows;
}

async function buscar(id) {
  const [rows] = await pool.execute(
    `SELECT ${COLUNAS} ${JOIN} WHERE l.id_livro = ?`,
    [id]
  );
  return rows[0] || null;
}

async function criar({ id_livro, titulo, ano, lido, autor_id }) {
  await pool.execute(
    `INSERT INTO Livro (id_livro, titulo, ano, lido, autor_id)
     VALUES (?, ?, ?, ?, ?)`,
    [id_livro, titulo, ano, lido, autor_id]
  );
  // Como id_livro não tem AUTO_INCREMENT no seu SQL, buscamos pelo próprio id_livro enviado
  return buscar(id_livro);
}

async function atualizar(id, { titulo, ano, lido, autor_id }) {
  const [result] = await pool.execute(
    `UPDATE Livro SET titulo = ?, ano = ?, lido = ?, autor_id = ?
     WHERE id_livro = ?`,
    [titulo, ano, lido, autor_id, id]
  );
  return result.affectedRows;
}

async function excluir(id) {
  const [result] = await pool.execute(
    'DELETE FROM Livro WHERE id_livro = ?',
    [id]
  );
  return result.affectedRows;
}

async function atualizarLido(id, lido) {
  const [result] = await pool.execute(
    'UPDATE Livro SET lido = ? WHERE id_livro = ?',
    [lido, id]
  );
  return result.affectedRows;
}

module.exports = {
  listar, buscar, criar, atualizar, excluir, atualizarLido
};