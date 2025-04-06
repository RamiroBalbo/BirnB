// app.js
import express from 'express'

// Se uncluyen los archivos de ./routes para manejar la logica segun la ruta a la que se acceda
import healthRouter from './routes/health.js'

const app = express();
app.use('/health', healthRouter)

app.listen(3000, () => console.log('Server running on port 3000'))

