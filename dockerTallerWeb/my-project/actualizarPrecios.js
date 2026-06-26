const { MongoClient } = require("mongodb");
const dbName = 'test';
const uri = 'mongodb://mongodb:27017/myapp' + dbName ;
const client = new MongoClient(uri);

async function insertItems() {
    try {
        await client.connect();
        const database = client.db(dbName);
        const collection = database.collection('inventario');

        // Actualizar precios de comestibles que se vencen en el 2024
        await collection.updateMany(
            { categoria: 'Comestibles', fecha_vencimiento: { $regex: '2024' } },
            { $inc: { precio: -1 } }
        );

        // Mostrar los comestibles actualizados
        const updatedComestibles = await collection.find({ categoria: 'Comestibles' }).toArray();
        console.log('Comestibles actualizados:', updatedComestibles);
    } finally {
        // Ensures that the client will close when you finish/error
        await client.close();
    }
}
insertItems().catch(console.error);
