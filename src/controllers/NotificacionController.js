import { z } from "zod"

const notificacionSchema = z.object({
    mensaje: z.string().min(1),
    usuario: z.object({
        nombre: z.string().min(1),
        email: z.string().min(1),
        tipo: z.enum(['HUESPED', 'ANFITRION'])
    }),
    fechaAlta: z.date(),
    leida: z.boolean(),
    fechaLeida: z.date()
})

export class NotificacionController {
    constructor(notiService) {
        this.notiService = notiService
    }

    findAll = async (req, res) => {
        const { page = 1, limit = 10 } = req.query
        const notificacionesPaginadas = await this.notiService.findAll({ page, limit })
        res.status(200).json(notificacionesPaginadas)
    }

    findById = async (req, res) => {
        const notiId = Number(req.params.id)

        if(typeof notiId !== "number") {
            return res.status(400).json({ error: "El parametro ID es requerido" })
        }

        const notificacion = await this.notiService.findById(notiId)
        res.status(200).json(notificacion)
    }
    
    findAnUserNotification = async (req, res) => {
        const userId = Number(req.params.userId)
        const notiId = Number(req.params.notiId)
    
        if ((typeof userId !== "number") || (typeof notiId !== "number")) {
            return res.status(400).json({ error: "Los parametros userId y notiId son requeridos" })
        }
    
        const notificacion = await this.notiService.findByUserAndId(userId, notiId)
        res.status(200).json(notificacion)
    }
    
    obtenerNotisLeidasDeUnUsuario = async (req, res) => {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query
    
        if (typeof userId !== "number") {
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }
    
        const notisLeidasDelUsuario = await this.notiService.obtenerNotisLeidasDeUnUsuario(userId, { page, limit })
        return res.status(200).json(notisLeidasDelUsuario)
    }
    
    obtenerNotisNoLeidasDeUnUsuario = async (req, res) => {
        const userId = Number(req.params.userId)
        const { page, limit } = req.query
    
        if (typeof userId !== "number") {
            return res.status(400).json({ error: "El parametro ID de usuario es requerido" })
        }
    
        const notisNoLeidasDelUsuario = await this.notiService.obtenerNotisNoLeidasDeUnUsuario(userId, { page, limit })
        return res.status(201).json(notisNoLeidasDelUsuario)
    }
    
    marcarNotificacionComoLeida = async (req, res) => {
        const userId = Number(req.params.userId)
        const notificacion = req.body
        const { mensaje, usuario } = notificacion
    
        if (!mensaje || !usuario || typeof userId !== "number") {
            return res.status(400).json({ error: "Datos invalidos" })
        }
    
        try {
            const notificacionMarcada = await this.notiService.marcarNotificacionComoLeidaDeUnUsuario({ userId, notificacion })
            return res.status(200).json(notificacionMarcada)
        } catch (error) {
            throw error
        }
    }
    
}