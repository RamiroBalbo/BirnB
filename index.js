import dotenv from "dotenv/config";
import express from "express";
import { Server } from "./server.js";

import { ReservaRepository } from "./src/models/repository/ReservaRepository.js";
import { ReservaService } from "./src/services/ReservaService.js";
import { ReservaController } from "./src/controllers/ReservaController.js";

const app = express();
const port = process.env.SERVER_PORT || 3000;
const server = new Server(app, 3000);

// Configuración de dependencias
const reservaRepo = new ReservaRepository();
const reservaService = new ReservaService(reservaRepo);
const reservaController = new ReservaController(reservaService);

// Registro del controlador en el servidor
server.setController(ReservaController, reservaController);

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();