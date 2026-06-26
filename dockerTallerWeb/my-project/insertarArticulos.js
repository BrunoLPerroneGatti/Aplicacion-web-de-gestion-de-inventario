const { MongoClient } = require("mongodb");
const dbName = 'test';
const uri = 'mongodb://mongodb:27017/myapp' + dbName ;
const client = new MongoClient(uri);

async function insertItems() {
    try {
        await client.connect();

        const database = client.db(dbName);
        const collection = database.collection('productos');

        // Insertar varios artículos
        await collection.insertMany([
            {
                categoria: "Comestibles",
                nombre: "Leche",
                precio: 2.49,
                cantidad: 30,
                fecha_vencimiento: "2024-06-30"
              },
              {
                categoria: "Comestibles",
                nombre: "Pan",
                precio: 1.99,
                cantidad: 40,
                fecha_vencimiento: "2024-05-15"
              },
              {
                categoria: "Comestibles",
                nombre: "Huevos",
                precio: 3.99,
                cantidad: 20,
                fecha_vencimiento: "2024-05-10"
              },
              {
                categoria: "Comestibles",
                nombre: "Arroz",
                precio: 2.99,
                cantidad: 50,
                fecha_vencimiento: "2025-01-01"
              },
              {
                categoria: "Comestibles",
                nombre: "Fideos",
                precio: 1.49,
                cantidad: 40,
                fecha_vencimiento: "2025-02-01"
              },
              {
                categoria: "Comestibles",
                nombre: "Aceite de Oliva",
                precio: 4.99,
                cantidad: 20,
                fecha_vencimiento: "2025-03-01"
              },
              {
                categoria: "Artículos del hogar",
                nombre: "Detergente",
                precio: 3.99,
                cantidad: 30
              },
              {
                categoria: "Artículos del hogar",
                nombre: "Servilletas",
                precio: 2.99,
                cantidad: 40
              },
              {
                categoria: "Artículos del hogar",
                nombre: "Jabón para manos",
                precio: 1.99,
                cantidad: 25
              }
        ]);

        // Mostrar los artículos insertados
        const insertedItems = await collection.find().toArray();
        console.log('Artículos insertados:', insertedItems);
    } finally {
        // Ensures that the client will close when you finish/error
        await client.close();
    }
}

insertItems().catch(console.error);
