export class NotificacionController {
    constructor(notiService) {
        this.notiService = notiService
    }

    async findAll(req, res) {
        const {page = 1, limit = 10} = req.query
        const notificacionesPaginadas = await this.notiService.findAll({page, limit})
        res.status(200).json(notificacionesPaginadas)
    }

    async findAnUserNotification(req, res) {
        const userId = Number(req.params.userId)
        const notiId = Number(req.params.notiId)

        if((typeof userId !== "number") || (typeof notiId !== "number")) { 
            return res.status(400).json({ error: "Los parametros userId y notiId son requeridos" })
        }

        notificacion = await this.notiService.findByUserAndId(userId, notiId)
        res.status(200).json(notificacion)
    }

    async obtenerNotisLeidasDeUnUsuario(req, res) {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query

        if(typeof userId !== "number") { 
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }

        notisLeidasDelUsuario = await this.notiService.obtenerNotisLeidasDeUnUsuario(userId, {page, limit})
        return res.status(200).json(notisLeidasDelUsuario)
    }

    async obtenerNotisNoLeidasDeUnUsuario(req, res) {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query

        if(typeof userId !== "number") {
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }

        notisNoLeidasDelUsuario = await this.notiService.obtenerNotisNoLeidasDeUnUsuario(userId, {page, limit})
        return res.status(201).json(notisNoLeidasDelUsuario)
    }

    async marcarNotificacionComoLeida(req, res) {
        const userId = Number(req.params.userId)
        const notificacion = req.body
        const { mensaje, usuario } = notificacion

        if (!mensaje || !usuario || typeof userId !== "number") {
            return res.status(400).json({ error: "Datos invalidos" })
        }

        try {
            notificacionMarcada = await this.notiService.marcarNotificacionComoLeidaDeUnUsuario({userId, notificacion})
            return res.status(200).json(notificacionMarcada)
        }
        catch (error) { 
            throw error
        }
    }
}