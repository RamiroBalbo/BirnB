export class NotificacionService {

    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    obtenerTodasLasNotificaciones() {
        return this.notificacionRepo.findAll()
    }

    obtenerNotisLeidasDeUnUsuario(usuario) { //Hacer tema de paginado
       const notificacionesDeUsuario =  this.notificacionRepo.findByUsuario(usuario)
       return notificacionesDeUsuario.filter(n => n.leida)
    }

    obtenerNotisNoLeidasDeUnUsuario(usuario) { //Hacer tema de paginado 
        const notificacionesDeUsuario = this.notificacionRepo.findByUsuario(usuario)
        return notificacionesDeUsuario.filter(n => !n.leida)
    }

    marcarNotificacionComoLeidaDeUnUsuario({usuario, notificacion}) {
        const notisNoLeidasDeUnUsuario = this.obtenerNotisNoLeidasDeUnUsuario(usuario)
        if(notisNoLeidasDeUnUsuario.includes(notificacion)) {
           try {
            notificacion.marcarComoLeida()
           }
           catch (error) {
            throw error //Este error es de que ya fue leida la notificacion
                        //revisar si esta bien retornar el mismo error o si es necesario 
                        // crear otro aunque sea el mismo msj
           }
        }
        throw new Error("La notificacion no pertenece a este usuario")
    }
}   

