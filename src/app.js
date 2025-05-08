import express from 'express'
import "dotenv/config"

import healthRouter from './routes/health.js' 
import notificacionRouter from './routes/notificacionRouter.js'

import healthRouter from './routes/health.js'
import { Server } from "./server.js";

import { ReservaRepository } from "./models/repository/ReservaRepository.js";
import { ReservaService } from "./services/ReservaService.js";
import { ReservaController } from "./controllers/ReservaController.js";
import {routes} from "./routes/Routes.js";


const app = express()
const port = process.env.SERVER_PORT ?? 3000
const server = new Server(app, port);

// creo q es opcional: app.use(express.json())   // parsea los body a JSON de todas las peticiones automaticamente
app.use('/health', healthRouter)
app.use('/notificacion', notificacionRouter)

// Configuración de dependencias de Reserva
const reservaRepo = new ReservaRepository();
const reservaService = new ReservaService(reservaRepo);
const reservaController = new ReservaController(reservaService);

// Registro del controlador en el servidor
server.setController(ReservaController, reservaController);

// Configuración de rutas y lanzamiento
routes.forEach(r => {
    server.addRoute(r)
})

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();