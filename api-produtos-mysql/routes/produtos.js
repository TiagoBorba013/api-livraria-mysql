const express = require('express');
const controller = require('../controllers/produtoController');
const router = express.Router();

router.get('/', controller.listar);
router.get('/:id', controller.buscar);
router.post('/', controller.criar);
router.put('/:id', controller.atualizar);
router.patch('/:id', controller.atualizarLido);
router.delete('/:id', controller.excluir);

module.exports = router;