const mongoose = require('mongoose');
const Product = require('../models/Producto');


// Obetener todos los productos
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


// Obtener un producto por su nombre
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findOne({ nombre: req.params.nombre });
        if (!product) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

// Crear un nuevo producto
exports.createProduct = async (req, res) => {
    const producto = new Product(req.body);
    try {
        const nuevoProducto = await producto.save();
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Actualizar un producto por su nombre
exports.updateProduct = async (req, res) => {
    try {
        const producto = await Product.findOne({ nombre: req.params.nombre });
        if (!producto) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        Object.assign(producto, req.body);
        await producto.save();
        res.status(200).json(producto);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Borrar un producto por su nombre
exports.deleteProduct = async (req, res) => {
    try {
        const producto = await Product.findOneAndDelete({ nombre: req.params.nombre });
        if (!producto) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        res.status(200).json({ message: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};