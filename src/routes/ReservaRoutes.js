import { ReservaController } from "../controllers/ReservaController.js";
import express from "express";
import {reservaErrorHandler} from "../middlewares/reservaMiddleware.js";

export function reservaRoutes(getController) {
    const router = express.Router();

    // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
    router.post("/reserva", async (req, res, next) => {
        try {
          await getController(ReservaController).create(req, res);
        } catch (err) {
          next(err);
        }
      });

    // Cancelación de una reserva antes de su fecha de inicio.
    router.post("/reserva/:id/cancelar", async (req, res, next) => {
        try {
           await getController(ReservaController).cancelarReserva(req, res);
        } catch (err) {
          next(err);
        }
      }); // Es un post porque hay que instanciar una reserva

    // Consulta del historial de reservas de un usuario.
    router.get("/reserva/historial/:userId", (req, res, next) => {
        try {
            getController(ReservaController).findAllByUser(req, res)
        } catch (err) {
            next(err)
        }
    })

    // Modificación de una reserva dentro de las reglas establecidas por el Sistema
    // (por ejemplo, cambios de fechas si el alojamiento sigue disponible).
    router.put("/reserva/:id", (req, res, next) => {
        try {
            getController(ReservaController)
        } catch (err) {
            next(err)
        }
    })

    //middleware para manejar los errores 404
    router.use(reservaErrorHandler)
    return router
}