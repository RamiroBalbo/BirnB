import express from 'express';
import 'dotenv/config';
import healthRouter from './routes/health.js'
import alojamientoRouter from './routes/alojamientoRouter.js';
import  swaggerRouter from './routes/swaggerRoutes.js';

const app = express();

app.use(express.json()); // Para parsear JSON en las requests

// Routes
app.use('/health', healthRouter)
app.use('/alojamiento', alojamientoRouter);
app.use('/api-docs', swaggerRouter); 

// Iniciar servidor
const port = process.env.SERVER_port ?? 3000;
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
