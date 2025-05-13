import mongoose from "mongoose"
  
export class MongoDBConnection {
    
    static async connect() {
        if (mongoose.connection.readyState === 1) {
            console.log("🔁 Ya estás conectado a MongoDB")
            return mongoose
        }

        try {
            const dbUri = process.env.DB_URI || 'mongodb://admin:admin@localhost:27017';
            const dbName = process.env.DB_NAME || 'birbnb';
            const fullUri = `${dbUri}/${dbName}?authSource=admin`;  // lo de auth es solo en caso de Nico

            const connection = await mongoose.connect(fullUri)
            console.log(`✅ Conectado a MongoDB (${connection.connection.host})`)
            // return connection
        } catch (err) {
            console.error("❌ Error al conectar a MongoDB:", err)
            process.exit(1)
        }
    }

    static async disconnect() {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect()
            console.log("🔌 Desconectado de MongoDB")
        }
    }
}
