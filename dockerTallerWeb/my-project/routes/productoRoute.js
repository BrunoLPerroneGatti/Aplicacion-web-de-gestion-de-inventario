var express = require('express');
var router = express.Router();
var productoController = require('../controllers/productoController');

router.get('/', productoController.getProducts);
router.get('/:nombre', productoController.getProduct);
router.post('/', productoController.createProduct);
router.put('/:nombre', productoController.updateProduct);
router.delete('/:nombre', productoController.deleteProduct);

module.exports = router;