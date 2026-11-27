const repo = require('../repositories/produtoRepository');

function livroValido({ id_livro, titulo, ano, lido, autor_id } = {}) {
  return Number.isSafeInteger(id_livro) && id_livro > 0 &&
    typeof titulo === 'string' && titulo.trim().length > 0 &&
    Number.isInteger(ano) &&
    typeof lido === 'boolean' &&
    Number.isSafeInteger(autor_id) && autor_id > 0;
}

function idValido(valor) {
  const n = Number(valor);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

async function listar(req, res) {
  let autorId = null;
  if (req.query.autor_id !== undefined) {
    autorId = idValido(req.query.autor_id);
    if (!autorId) return res.status(400).json({ erro: 'Autor inválido' });
  }
  const livros = await repo.listar(autorId);
  return res.json(livros);
}

async function buscar(req, res) {
  const id = idValido(req.params.id);
  if (!id) return res.status(400).json({ erro: 'ID inválido' });

  const livro = await repo.buscar(id);
  if (!livro) return res.status(404).json({ erro: 'Livro não encontrado' });
  return res.json(livro);
}

async function criar(req, res) {
  if (!livroValido(req.body)) {
    return res.status(400).json({ erro: 'Dados inválidos' });
  }
  const livro = await repo.criar(req.body);
  return res.status(201).json(livro);
}

async function atualizar(req, res) {
  const id = idValido(req.params.id);
  // No PUT, valida os campos atualizáveis sem exigir id_livro no body
  const { titulo, ano, lido, autor_id } = req.body || {};
  const dadosValidos = typeof titulo === 'string' && titulo.trim().length > 0 &&
    Number.isInteger(ano) &&
    typeof lido === 'boolean' &&
    Number.isSafeInteger(autor_id) && autor_id > 0;

  if (!id || !dadosValidos) {
    return res.status(400).json({ erro: 'ID ou dados inválidos' });
  }

  const afetados = await repo.atualizar(id, req.body);
  if (!afetados) return res.status(404).json({ erro: 'Livro não encontrado' });
  return res.json(await repo.buscar(id));
}

async function excluir(req, res) {
  const id = idValido(req.params.id);
  if (!id) return res.status(400).json({ erro: 'ID inválido' });

  const afetados = await repo.excluir(id);
  if (!afetados) return res.status(404).json({ erro: 'Livro não encontrado' });
  return res.status(204).send();
}

async function atualizarLido(req, res) {
  const id = idValido(req.params.id);
  const { lido } = req.body || {};

  if (!id || typeof lido !== 'boolean') {
    return res.status(400).json({ erro: 'ID inválido ou campo "lido" deve ser booleano' });
  }

  const afetados = await repo.atualizarLido(id, lido);
  if (!afetados) return res.status(404).json({ erro: 'Livro não encontrado' });
  return res.json(await repo.buscar(id));
}
module.exports = {
  listar, buscar, criar, atualizar, excluir, atualizarLido
};