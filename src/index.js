import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { Server } from "./megasuper/server/server.js";
import { MongoDBClient } from "./megasuper/config/database.js";
import { AlojamientoController } from "./megasuper/controllers/AlojamientoController.js";
import { AlojamientoService } from "./megasuper/services/AlojamientoService.js";
import { AlojamientoRepositorioMemoria } from "./megasuper/models/repository/AlojamientoRepositorioMemoria.js";

import { AlojamientoMongoRepository } from "./megasuper/models/repository/AlojamientoMongoRepository.js";
import { ReservaController } from "./controllers/ReservaController.js";
import { ReservaService } from "./services/ReservaService.js";

import { ReservaConflict } from "./exceptions/reservaConflict.js";

import { NotificacionRepositorio } from "./models/repository/NotificacionRepositorio.js";
import { NotificacionService } from "./services/NotificacionService.js";
import { NotificacionController } from "./controllers/NotificacionController.js";

const app = express();
const port = process.env.PORT || 3000;
const server = new Server(app, port);

MongoDBClient.connect();

// Configuración de dependencias

// const alojamientoRepository = new AlojamientoMongoRepository();
const alojamientoRepository = new AlojamientoRepositorioMemoria();
const alojamientoService = new AlojamientoService(alojamientoRepository);
const alojamientoController = new AlojamientoController(alojamientoService);

const alojamientoMongoRepository = new AlojamientoMongoRepository();
const reservaService = new ReservaService(alojamientoMongoRepository);
const reservaController = new ReservaController(reservaService);

const notificacionRepositorio = new NotificacionRepositorio();
const notificacionService = new NotificacionService(notificacionRepositorio);
const notificacionController = new NotificacionController(notificacionService);
// Registro de controladores en el servidor
server.setController(AlojamientoController, alojamientoController);
server.setController(AlojamientoMongoRepository, reservaController);
server.setController(NotificacionController, notificacionController);
//TODO: agregar sus respectivos repositorios, servicios y controladores

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();
