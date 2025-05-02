import { ReservaController } from "../controllers/ReservaController.js";
import { validarSchema } from "../middlewares/validarSchema.js";
import {crearReservaSchema, obtenerHistorialSchema} from "../schemas/reservaSchema.js";

export function reservaRoutes(app, getController) {
    // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
    app.post("/reserva", validarSchema(crearReservaSchema), (req, res) => {
        getController(ReservaController).create(req,res)
    })

    // Cancelación de una reserva antes de su fecha de inicio.
    app.post("/reserva", (req, res) => {
        getController(ReservaController)
    }) // Es un post porque hay que instanciar una reserva

    // Consulta del historial de reservas de un usuario.
    app.get("/reserva/historial/:userId", validarSchema(obtenerHistorialSchema), (req, res) => {
        getController(ReservaController).findAllByUser(req, res)
    })

    // Modificación de una reserva dentro de las reglas establecidas por el Sistema
    // (por ejemplo, cambios de fechas si el alojamiento sigue disponible).
    app.patch("/reserva/:id", (req, res) => {
        getController(ReservaController)
    })

}