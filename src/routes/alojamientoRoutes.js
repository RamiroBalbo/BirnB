import { AlojamientoController } from '../controllers/AlojamientoController.js';

export default function registerAlojamientoRoutes(app, getController) {
    app.get("/alojamientos", (req, res, next) =>
        getController(AlojamientoController).findAll(req, res, next)
    );

    // app.get("/alojamientos/:id", (req, res, next) =>
    //     getController(AlojamientoController).findById(req, res, next)
    // );

    app.post("/alojamientos", (req, res, next) =>
        getController(AlojamientoController).create(req, res, next)
    );

    app.get("/alojamientos?precioMinimo=0&precioMaximo=100", (req, res, next) =>
        getController(AlojamientoController).findByRangoPrecio(req, res, next)
    );

    // app.delete("/alojamientos/:id", (req, res, next) =>
    //     getController(AlojamientoController).delete(req, res, next)
    // );
} 