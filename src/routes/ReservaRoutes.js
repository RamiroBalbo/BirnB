import { ReservaController } from "../controllers/ReservaController.js";
import { validarSchema } from "../middlewares/validarSchema.js";
import {crearReservaSchema, obtenerHistorialSchema} from "../schemas/reservaSchema.js";
import express from "express";

export function reservaRoutes(app, getController) {
    const router = express.Router();

    // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
    router.post("/reserva", validarSchema(crearReservaSchema), (req, res) => {
        getController(ReservaController).create(req,res)
    })

    // Cancelación de una reserva antes de su fecha de inicio.
    router.post("/reserva", (req, res) => {
        getController(ReservaController)
    }) // Es un post porque hay que instanciar una reserva

    // Consulta del historial de reservas de un usuario.
    router.get("/reserva/historial/:userId", validarSchema(obtenerHistorialSchema), (req, res, next) => {
        try {
            getController(ReservaController).findAllByUser(req, res)
        } catch (err) {
            next(err)
        }
    })

    // Modificación de una reserva dentro de las reglas establecidas por el Sistema
    // (por ejemplo, cambios de fechas si el alojamiento sigue disponible).
    router.patch("/reserva/:id", (req, res) => {
        getController(ReservaController)
    })

    //middleware para manejar los errores 404
    router.use()
}