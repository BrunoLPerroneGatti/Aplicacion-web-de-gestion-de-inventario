const mongoose = require('mongoose')
const Producto = require('./Producto')
mongoose.connect('mongodb://mongodb:27017/test')

main()
async function main() {
    mongoose.connection.once('open', _ => {
        console.log('Database is connected');
    })
    // Buscar productos de la categoría "Comestibles" con vencimientos <= al 2024
    const productosComestibles = await Producto.find({ categoria: 'Comestibles',fecha_vencimiento: { $lte: new Date('2024-12-31') }});


    // Actualizar el precio de cada producto encontrado
    for (const producto of productosComestibles) {
        producto.actualizarPrecio();
    }
    
}
