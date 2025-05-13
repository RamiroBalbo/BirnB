import express from "express";
import { configureRoutes } from "../routes/index.js";
import { errorHandler } from "../middlewares/errorHandler.js";
import { AppError } from "../exceptions/AppError.js";

export class Server {
  #controllers = {};
  #app;

  constructor(app, port = 3000) {
    this.#app = app;
    this.port = port;
    this.#app.use(express.json());
  }

  get app() {
    return this.#app;
  }

  setController(controllerClass, controller) {
    this.#controllers[controllerClass.name] = controller;
  }

  getController(controllerClass) {
    const controller = this.#controllers[controllerClass.name];
    if (!controller) {
      throw new Error("Controller missing for the given route.");
    }
    return controller;
  }

  configureRoutes() {
    configureRoutes(this.app, this.getController.bind(this));
    //TODO: definir estrucutra de middlewares
    // try catchs van en el controller y NO en el router
    // 

    // Middleware para manejar rutas no encontradas
    this.#app.use((req, res, next) => {
      next(new AppError(`La ruta ${req.originalUrl} no existe`, 404));
    });

    // Middleware global de manejo de errores
    this.#app.use(errorHandler);
  }

  launch() {
    this.app.listen(this.port, () => {
      console.log("Server running on port " + this.port);
    });
  }
}