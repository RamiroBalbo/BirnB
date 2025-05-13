import { NotificationAlreadyReadError } from "../../exceptions/notificationException/notificationAlreadyRead"

export class Notificacion {

    id             // Integer
    mensaje        // String
    usuario        // Usuario
    fechaAlta      // Date
    leida          // boolean
    fechaLeida     // Date

    constructor(mensaje, usuario) {
        this.mensaje = mensaje
        this.usuario = usuario
        this.fechaAlta = new Date()
        this.leida = false
        this.fechaLeida = null
    }

    marcarComoLeida() {
        if(this.leida) {
            throw new NotificationAlreadyReadError(this.id)
        }

        this.leida = true
        this.fechaLeida = new Date()      
    }
}
