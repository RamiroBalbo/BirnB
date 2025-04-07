import express from 'express'
import healthRouter from './routes/health.js'  // Se uncluyen los archivos de ./routes para manejar la logica segun la ruta a la que se acceda


const app = express();
const port = 3000


app.use('/health', healthRouter)

app.listen(port, () => console.log(`Server running on port ${port}`))

