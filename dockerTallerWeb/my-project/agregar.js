const mongoose = require('mongoose')
const Producto = require('./Producto')
mongoose.connect('mongodb://mongodb:27017/test')

main()
async function main() {
    mongoose.connection.once('open', _ => {
        console.log('Database is connected');
    })

    //agrego los productos
    
    const nuevoProducto = new Producto({
        categoria: 'Comestibles',
        nombre: 'Arroz',
        precio: 1.99,
        cantidad: 50,
        fecha_vencimiento: new Date('2025-01-01') 
    });
    const nuevoProducto2 = new Producto({
        categoria: "Comestibles",
        nombre: "Leche",
        precio: 2.49,
        cantidad: 30,
        fecha_vencimiento: new Date('2024-06-30')
    });
    const nuevoProducto3 = new Producto({
        categoria: "Comestibles",
        nombre: "Pan",
        precio: 1.99,
        cantidad: 40,
        fecha_vencimiento: new Date('2024-05-15')
    });
    const nuevoProducto4 = new Producto({
        categoria: "Comestibles",
        nombre: "Huevos",
        precio: 3.99,
        cantidad: 20,
        fecha_vencimiento: new Date('2024-05-10')
    });
    const nuevoProducto5 = new Producto({
        categoria: "Comestibles",
        nombre: "Fideos",
        precio: 1.49,
        cantidad: 40,
        fecha_vencimiento: new Date('2025-02-01')
    });
    const nuevoProducto6 = new Producto({
        categoria: "Comestibles",
        nombre: "Aceite de Oliva",
        precio: 4.99,
        cantidad: 20,
        fecha_vencimiento: new Date('2025-03-01')
    });
    const nuevoProducto7 = new Producto({
        categoria: "Artículos del hogar",
        nombre: "Detergente",
        precio: 3.99,
        cantidad: 30
    });
    const nuevoProducto8 = new Producto({
        categoria: "Artículos del hogar",
        nombre: "Servilletas",
        precio: 2.99,
        cantidad: 40
    });
    const nuevoProducto9 = new Producto({
        categoria: "Artículos del hogar",
        nombre: "Jabón para manos",
        precio: 1.99,
        cantidad: 25
    });
    
    await nuevoProducto.save();
    await nuevoProducto2.save();
    await nuevoProducto3.save();
    await nuevoProducto4.save();
    await nuevoProducto5.save();
    await nuevoProducto6.save();
    await nuevoProducto7.save();
    await nuevoProducto8.save();
    await nuevoProducto9.save();
}
