const axios = require('axios');

// lista de productos
exports.getProducts = async (req, res, next) => {
  try {
    const response = await axios.get('http://localhost:3000/productos');
    res.render('../views/products', { products: response.data });
  } catch (error) {
    next(error);
  }
};

// detalles de un producto
exports.getProductDetails = async (req, res, next) => {
  try {
    const response = await axios.get(`http://localhost:3000/productos/${req.params.nombre}`);
    res.render('../views/productDetails', { product: response.data });
  } catch (error) {
    next(error);
  }
};


exports.renderAddProductForm = (req, res) => {
    res.render('../views/addProduct');
};
  
// añadir un producto
exports.addProduct = async (req, res) => {
    try {
      await axios.post('http://localhost:3000/productos', req.body);
      res.redirect('/productosVista');
    } catch (error) {
      console.error(error);
      res.render('error', { message: 'Error adding product', error });
    }
};

// eliminar producto
exports.deleteProduct = async (req, res, next) => {
  try {
    await axios.delete(`http://localhost:3000/productos/${req.params.nombre}`);
    res.redirect('/productosVista');
  } catch (error) {
    next(error);
  }
};


exports.getEditProduct = async (req, res, next) => {
  try {
    const response = await axios.get(`http://localhost:3000/productos/${req.params.nombre}`);
    res.render('../views/editProduct', { product: response.data });
  } catch (error) {
    next(error);
  }
};

// actualizar un producto
exports.updateProduct = async (req, res, next) => {
  try {
    await axios.put(`http://localhost:3000/productos/${req.params.nombre}`, req.body);
    res.redirect(`/productosVista/detalles/${req.params.nombre}`);
  } catch (error) {
    next(error);
  }
};