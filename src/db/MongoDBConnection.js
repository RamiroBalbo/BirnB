import mongoose from "mongoose"
  
export class MongoDBConnection {
    uri
    dbName

    constructor(uri, dbName) {
        this.dbName = dbName ?? "birbnb"
        this.uri = uri ?? `mongodb://localhost:27017/${this.dbName}`
    }


    async connect() {
        if (mongoose.connection.readyState === 1) {
            console.log("🔁 Ya estás conectado a MongoDB")
            return mongoose
        }

        try {
            const connection = await mongoose.connect(this.uri)
            console.log(`✅ Conectado a MongoDB (${this.dbName})`)
            return connection
        } catch (err) {
            console.error("❌ Error al conectar a MongoDB:", err)
            throw err
        }
    }

    async disconnect() {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect()
            console.log("🔌 Desconectado de MongoDB")
        }
    }
}
