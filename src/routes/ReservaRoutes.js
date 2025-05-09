import { ReservaController } from "../controllers/ReservaController.js";
import express from "express";
import {reservaErrorHandler} from "../middlewares/reservaMiddleware.js";
import {ReservaRepository} from "../models/repository/ReservaRepository.js";
import {ReservaService} from "../services/ReservaService.js";

// Configuración de dependencias de Reserva
const reservaRepo = new ReservaRepository();
const reservaService = new ReservaService(reservaRepo);
const reservaController = new ReservaController(reservaService);

export function reservaRoutes() {
    const router = express.Router();

    // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
    router.post("/reserva", async (req, res, next) => {
        try {
          await reservaController.create(req, res);
        } catch (err) {
          next(err);
        }
      });

    // Cancelación de una reserva antes de su fecha de inicio.
    router.post("/reserva/:id/cancelar", async (req, res, next) => {
        try {
           await reservaController.cancelarReserva(req, res);
        } catch (err) {
          next(err);
        }
      }); // Es un post porque hay que instanciar una reserva

    // Consulta del historial de reservas de un usuario.
    router.get("/reserva/historial/:userId", async (req, res, next) => {
        try {
            await reservaController.findAllByUser(req, res)
        } catch (err) {
            next(err)
        }
    })

    // Modificación de una reserva dentro de las reglas establecidas por el Sistema
    // (por ejemplo, cambios de fechas si el alojamiento sigue disponible).
    router.put("/reserva/:id", async (req, res, next) => {
        try {
            await reservaController.update(req, res)
        } catch (err) {
            next(err)
        }
    })

    router.use(reservaErrorHandler)
    return router
}