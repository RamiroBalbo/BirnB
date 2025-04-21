import express from 'express'
import "dotenv/config"
import healthRouter from './routes/health.js' 
import notificacionRouter from './routes/notificacionRouter.js'

const app = express()
const port = process.env.SERVER_port ?? 3000

// creo q es opcional: app.use(express.json())   // parsea los body a JSON de todas las peticiones automaticamente
app.use('/health', healthRouter)
app.use('/notificacion', notificacionRouter)


app.listen(port, () => console.log(`Server running on port ${port}`))