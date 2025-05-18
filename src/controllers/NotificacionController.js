export class NotificacionController {
    constructor(notiService) {
        this.notiService = notiService
    }

    findById = async (req, res) => {
        const notiId = Number(req.params.notiId)

        if (typeof notiId !== "number") {
            return res.status(400).json({ error: "El parametro ID es requerido" })
        }

        const notificacion = await this.notiService.findById(notiId)
        res.status(200).json(notificacion)
    }

    findByUser = async (req, res) => {
        const userId = Number(req.params.userId)
        const notiId = Number(req.params.notiId)

        if ((typeof userId !== "number") || (typeof notiId !== "number")) {
            return res.status(400).json({ error: "Los parametros userId y notiId son requeridos" })
        }

        const notificacion = await this.notiService.findByUser(userId, notiId)
        res.status(200).json(notificacion)
    }

    findAllByUser = async (req, res) => {
        //const userId = Number(req.params.userId)
        const userId = req.params.userId

        const { page, limit } = req.query

        // if (typeof userId !== "number") {
        //     return res.status(400).json({ error: "Los parametros userId y notiId son requeridos" })
        // }

        const notificaciones = await this.notiService.findAllByUser(userId, page, limit)
        res.status(200).json(notificaciones)
    }

    findLeidasByUser  = async (req, res) => {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query

        if (typeof userId !== "number") {
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }

        const notisLeidasDelUsuario = await this.notiService.findLeidasByUser(userId, page, limit)
        return res.status(201).json(notisLeidasDelUsuario)
    }

    findNoLeidasByUser = async (req, res) => {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query

        if (typeof userId !== "number") {
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }

        const notisNoLeidasDelUsuario = await this.notiService.findNoLeidasByUser(userId, page, limit)
        return res.status(201).json(notisNoLeidasDelUsuario)
    }

    crearNotificacion = async (req, res) => {
        const data = req.body

        const notificacion = await this.notiService.create(data.mensaje, data.usuario)
        return res.status(201).json(notificacion)
    }

    marcarNotificacionComoLeida = async (req, res) => {
        const userId = Number(req.params.userId)
        const notiId = Number(req.params.notiId)

        if ((typeof userId !== "number") || (typeof notiId !== "number")) {
            return res.status(400).json({ error: "Los parametros userId y notiId son requeridos" })
        }

        const notificacionMarcada = await this.notiService.marcarNotificacionComoLeida(userId, notiId)
        return res.status(200).json(notificacionMarcada)
    }
}