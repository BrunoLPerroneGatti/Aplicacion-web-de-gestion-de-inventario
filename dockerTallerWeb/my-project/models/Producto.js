const mongoose = require('mongoose');

// Definir el esquema del producto
const productoSchema = new mongoose.Schema({
    categoria: String,
    nombre: String,
    precio: {
        type: Number,
        default: 0
    }, 
    cantidad: Number,
    fecha_vencimiento: { type: Date, required: false }
});

// Método de instancia para actualizar el precio reduciéndolo en 1
productoSchema.methods.actualizarPrecio = async function () {
    this.precio -= 1;
    await this.save();
};


// Método estático para encontrar productos por categoría
productoSchema.statics.buscarPorCategoria = async function (categoria) {
    return this.find({ categoria });
};

// Crear el modelo 'Producto' basado en el esquema

module.exports = mongoose.model('Productos', productoSchema);
