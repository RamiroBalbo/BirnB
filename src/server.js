import express from "express";
import { reservaRoutes } from "./routes/ReservaRoutes.js";

export class Server {
    #controllers = {}
    #routes = []
    #app; // express

    constructor(app, port = 3000) {
        this.#app = app;
        this.port = port;
        this.#app.use(express.json());
    }

    get app() {
        return this.#app;
    }

    // Setea el controlador en #controllers
    setController(controllerClass, controller) {
        this.#controllers[controllerClass.name] = controller;
    }

    // Trae un controlador de #controllers
    getController(controllerClass) {
        const controller = this.#controllers[controllerClass.name];
        if (!controller) {
            throw new Error("Controller missing for the given route.");
        }
        return controller;
    }

    addRoute(route) {
        this.#routes.push(route)
    }

    // Inicia todas las funciones con sus respectivos endpoints
    configureRoutes() {
        reservaRoutes(this.app, this.getController.bind(this));
    }

    // Levanta el servidor
    launch() {
        this.app.listen(this.port, () => {
            console.log("Server running on port " + this.port);
        });
    }
}