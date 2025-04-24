export class NotificacionController {
    constructor(notiService) {
        this.notiService = notiService
    }

    obtenerNotificacionesLeidasDeUnUsuario(req, res) {
        const { usuario } = req.params
        if(usuario !== typeof Usuario) { //Hay que ver si es necesario pasar el usuario completo o seria mejor agregarle
                                         //un atributo ID al usuario y pasar eso, ya que la info completa del usuario
                                         //no es requerida
            return res.status(400).json({ error: 'El parametro Usuario es requerido.' })
        }

        notisLeidasDelUsuario = this.notiService.obtenerNotisLeidasDeUnUsuario(usuario)
        return res.status(201).json({
            //devolver notificaciones leidas en paginas
        })
    }

    obtenerNotificacionesNoLeidasDeUnUsuario(req, res) {
        const { usuario } = req.params
        if(usuario !== typeof Usuario) { //Hay que ver si es necesario pasar el usuario completo o seria mejor agregarle
                                         //un atributo ID al usuario y pasar eso, ya que la info completa del usuario
                                         //no es requerida
            return res.status(400).json({ error: 'El parametro Usuario es requerido.' })
        }

        notisNoLeidasDelUsuario = this.notiService.obtenerNotisNoLeidasDeUnUsuario(usuario)
        return res.status(201).json({
            //devolver notificaciones no leidas en paginas
        })
    }

    marcarNotificacionComoLeida(req, res) {
        const { usuario, notificacion } = req.params

        if(usuario !== typeof Usuario || notificacion !== typeof Notificacion) {
            return res.status(400).json({ error: 'Los parametros Usuario y Notificacion son requeridos'})
        }
        
        try {
            this.notiService.marcarNotificacionComoLeidaDeUnUsuario({usuario, notificacion})
            return res.status(200).json({ message: 'Notificacion marcada como leida exitosamente'})
        }
        catch (error) {
            res.status(400).json({ error: error.message}) //Ver el tema de los nros de error, xq no creo que sea
                                                          //lo mismo los dos tipos de errores
        }
    }

    obtenerTodasLasNotificaciones(req, res) {
        const notificaciones = this.notiService.obtenerTodasLasNotificaciones()

        return res.status(201).json({
            //devolver todas las notificaciones en paginas
        })
    }
}