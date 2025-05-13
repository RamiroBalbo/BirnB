import { AlojamientoController } from '../controllers/AlojamientoController.js';

export default function registerAlojamientoRoutes(app, getController) {

    // app.get("/alojamientos/:id", (req, res, next) =>
    //     getController(AlojamientoController).findById(req, res, next)
    // );

    app.post("/alojamientos", (req, res, next) =>
        getController(AlojamientoController).create(req, res, next)
    );

   app.get("/alojamientos", (req, res, next) => {
    if (req.query.min || req.query.max) {
        return getController(AlojamientoController).findByRangoPrecio(req, res, next);
    }
    if (req.query.cantidad) {
        return getController(AlojamientoController).findByCantHuespedesMax(req, res, next);
    }
    if (req.query.caracteristicas) {
        return getController(AlojamientoController).findByCaracteristicas(req, res, next);
    }
    if (req.query.ciudadId || req.query.paisId) {
            return getController(AlojamientoController).findByUbicacion(req, res, next);
    }
    return getController(AlojamientoController).findAll(req, res, next);
});

    // app.delete("/alojamientos/:id", (req, res, next) =>
    //     getController(AlojamientoController).delete(req, res, next)
    // );
} 