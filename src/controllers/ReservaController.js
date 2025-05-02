import reservaSchema from "../schemas/reservaSchema.js"
import pageSchema from "../schemas/pageSchema.js";

import {z} from "zod";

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

    findAllByUser = async (req , res) => {
        const { userId } = req.params
        const { page = 1, limit = 10 } = req.query;

        const idSchema = z.coerce.number().int().positive()

        const resultId = idSchema.safeParse(req.params)
        if (!resultId.success) { return res.status(400).json({ error: resultId.error.errors }) }

        const resultPage = pageSchema.safeParse(req.query)
        if (!resultPage.success) { return res.status(400).json({ error: resultPage.error.errors }) }

        //TODO: Faltaria chequear si el usuario existe, pero nose si es una busqueda necesaria en la BD

        const reservasPaginadas = await this.reservaService.findAllByUser(userId, page, limit)

        if (!reservasPaginadas) { return res.status(204).json({ exception: "El ususario no tiene reservas hechas"}) }

        return res.status(200).json(reservasPaginadas)
    }

}