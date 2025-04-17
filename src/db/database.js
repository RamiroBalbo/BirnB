import mongoose from "mongoose"
import "dotenv/config"
  
const uri = process.env.DB_URI ?? 'mongodb://localhost:27017/birbnb'

mongoose.connect(uri)
  .then(() => console.log("✅ Conectado a MongoDB con Mongoose"))
  .catch(err => console.error("❌ Error:", err))