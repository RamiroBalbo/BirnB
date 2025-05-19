import mongoose from "mongoose"
  
export class MongoDBConnection {
    
    static async connect() {
        if (mongoose.connection.readyState === 1) {
            console.log("🔁 Ya estás conectado a MongoDB")
            return mongoose
        }

        try {
            const dbUri = process.env.DB_URI || 'mongodb+srv://admin:admin@birbnb.s4wmc4k.mongodb.net/?retryWrites=true&w=majority&appName=birbnb';
            const dbName = process.env.DB_NAME || 'birbnb';
            const fullUri = `${dbUri}/${dbName}`;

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
