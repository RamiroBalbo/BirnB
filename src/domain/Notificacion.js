export class Notificacion {
    #mensaje        // String
    #usuario        // Usuario
    #fechaAlta      // Date
    #leida          // boolean
    #fechaLeida     // Date

    constructor(mensaje, usuario) {
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = new Date()
        this.#leida = false
        this.#fechaLeida = null
        usuario.serNotificado(this)
    }

    marcarComoLeida() {
        if(this.#leida) {
            throw new Error("La notificación ya fue marcada como leída.");
        }

        this.#leida         = true
        this.#fechaLeida    = new Date()
        console.log(this.#fechaLeida)        
    }

    get mensaje() {
        return this.#mensaje
    }
    get usuario() {
        return this.#usuario
    }
    get fechaAlta() {
        return this.#fechaAlta
    }
    get leida() {
        return this.#leida
    }
    get fechaLeida() {
        return this.#fechaLeida
    }
}
