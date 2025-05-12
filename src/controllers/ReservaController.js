import reservaSchema from "../schemas/reservaSchema.js"
import {paginacionSchema} from "../schemas/paginacionSchema.js";
import ReservaBadRequest from "../exceptions/reservaBadRequest.js";
import {idSchema} from "../schemas/idSchema.js";
import validarCambioEstado from "../schemas/cambioEstadoSchema.js";

export class ReservaController {
    constructor(reservaService) {
        this.reservaService = reservaService
    }
    
    create = async(req , res) => {
        const body = req.body
        //valida reserva usando zod(falta implementar)
        const resultBody = reservaSchema.safeParse(body)
        //valida si ocurrio algun error en los datos
        if(!resultBody.success){
            return res.status(400).json({
                detalle : resultBody.error.format()
                
            })
        }
          // Si la validación es exitosa, extrae los datos de la reserva
        const reserva = resultBody.data
        // Envío de los datos al servicio para la creación de la reserva
        const nuevaReserva = await this.reservaService.create(reserva)

        // Devuelve la nueva reserva con código 201
        return res.status(201).json(nuevaReserva)

    }

    cancelarReserva = async (req, res) => {
        const idReserva = Number(req.params.id);
        if (!idReserva) {
          return res.status(400).json({ error: "Debe ser un valor numerico" });
        }
    
        const resultBody = validarCambioEstado.safeParse(req.body);
    
        if (!resultBody.success) {
          return res.status(400).json({
            detalles: resultBody.error.format(),
          });
        }
    
        const cambioEstado = resultBody.data;
        const nuevaReserva = await this.reservaService.post(idReserva,cambioEstado);
    
        if (nuevaReserva.error) {
          return res.status(400).json({ message: nuevaReserva.error });
        }
    
        return res.status(201).json({
          message: "Reserva cancelada",
          nuevaReserva,
        });
      };

    findAllByUser = async (req , res, next) => {
        try {
            const userId = Number(req.params.id)
            const { page = 1, limit = 10 } = req.query;

            const resultUserId = idSchema.safeParse(userId)
            if (!resultUserId.success) { throw new ReservaBadRequest(resultUserId.error.issues) }

            const resultPage = paginacionSchema.safeParse({page, limit})
            if (!resultPage.success) { throw new ReservaBadRequest(resultPage.error.issues) }

            //TODO: Faltaria un middleware que manege los 404 (Not found), peor nose si el user tiene q

            const reservasPaginadas = await this.reservaService.findAllByUser(userId, {page, limit})

            if (!reservasPaginadas) { return res.status(204).json({ exception: "El ususario no tiene reservas hechas"}) }

            return res.status(200).json(reservasPaginadas)
        } catch (err) {
            next(err)
        }
    }

    update = async (req, res, next) => {
        try {
            const id = Number(req.params.id)

            const resultUserId = idSchema.safeParse(id)
            if (!resultUserId.success) { throw new ReservaBadRequest(resultUserId.error.issues) }

            const updateReservaSchema = reservaSchema.pick({cantHuespedes: true, rangoFechas: true }).partial()
            const resultBody = updateReservaSchema.safeParse(req.body)

            if (!resultBody.success) { throw new ReservaBadRequest(resultBody.error.issues)}

            const actualizado = await this.reservaService.update(id, req.body)
            if (!actualizado) { return {error: "No se pudo actualizar la reserva"} }

            res.json(actualizado)
        } catch (err) {
            next(err)
        }

    }

}