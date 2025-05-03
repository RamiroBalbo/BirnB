import express from 'express';
import 'dotenv/config';
import healthRouter from './routes/health.js'
// import { errorHandler } from './config/errorHandler.js';
import alojamientoRouter from './routes/alojamientoRouter.js';
import { setupSwagger } from './config/swagger.config.js';

const app = express();

// Middlewares
app.use(express.json()); // Para parsear JSON en las requests

// Routes
app.use('/health', healthRouter)
app.use('/alojamiento', alojamientoRouter); // Todas las rutas de alojamientos

// Swagger (Documentación API)
setupSwagger(app);

// Manejo de errores (debe ir al final)
// app.use(errorHandler);

// Iniciar servidor
const port = process.env.SERVER_port ?? 3000;
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
  console.log(`Documentación Swagger: http://localhost:${port}/api-docs`);
});
