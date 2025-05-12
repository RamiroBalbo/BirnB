import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import { Server } from "./megasuper/server/server.js";
import { MongoDBClient } from "./megasuper/config/database.js";

import { AlojamientoController } from "./megasuper/controllers/AlojamientoController.js";
import { AlojamientoService } from "./megasuper/services/AlojamientoService.js";
import { AlojamientoMongoRepository } from "./megasuper/models/repository/AlojamientoMongoRepository.js";
import { AlojamientoRepositorioMemoria } from "./megasuper/models/repository/AlojamientoRepositorioMemoria.js";
import { ReservaConflict } from "./exceptions/reservaConflict.js";
import { ReservaController } from "./controllers/ReservaController.js";

const app = express();
const port = process.env.PORT || 3000;
const server = new Server(app, port);

MongoDBClient.connect();

// Configuración de dependencias

// const alojamientoRepository = new AlojamientoMongoRepository();
const alojamientoRepository = new AlojamientoRepositorioMemoria();
const alojamientoService = new AlojamientoService(alojamientoRepository);
const alojamientoController = new AlojamientoController(alojamientoService);

// Registro de controladores en el servidor
server.setController(AlojamientoController, alojamientoController);
//TODO: agregar sus respectivos repositorios, servicios y controladores

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();