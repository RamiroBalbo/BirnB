import validarReserva from "../middlewares/validarReserva.js"
export class ReservaController {
    constructor(reservaService) {
        this.reservaService = reservaService
    }
    
    create = async(req , res) => {
        const body = req.body
        //valida reserva usando zod(falta implementar)
        const resultBody = validarReserva.safeParse(body)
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

        // TODO: chequear que userId no sea Null
        // TODO: chequear que userId sea un valor correcto

        const reservasPaginadas = await this.reservaService.findAllByUser(userId, page, limit)

        // TODO: chequear reservasPaginadas no es null

        return res.status(200).json(reservasPaginadas)
    }

}