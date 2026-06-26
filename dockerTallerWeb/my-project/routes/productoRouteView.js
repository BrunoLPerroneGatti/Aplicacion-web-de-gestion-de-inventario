var express = require('express');
var router = express.Router();
const productViewController = require('../controllers/productoControllerView');

router.get('/', productViewController.getProducts);

router.get('/detalles/:nombre', productViewController.getProductDetails);

router.get('/add', productViewController.renderAddProductForm);
router.post('/add', productViewController.addProduct);

router.delete('/:nombre', productViewController.deleteProduct);

router.get('/:nombre/edit', productViewController.getEditProduct);
router.put('/:nombre', productViewController.updateProduct);

module.exports = router;
