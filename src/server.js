import express from "express";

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

    configureRoutes() {
        this.#routes.forEach((r) => {
            this.app.use(r)
        })
    }

    addRoute(route) {
        this.#routes.push(route)
    }

    // Levanta el servidor
    launch() {
        this.app.listen(this.port, () => {
            console.log("Server running on port " + this.port);
        });
    }
}