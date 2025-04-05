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
    }

    marcarComoLeida() {
        if(this.#leida) {
            throw new Error("La notificación ya fue marcada como leída.");
        }

        this.#leida         = true
        this.#fechaLeida    = new Date()
        console.log(this.#fechaLeida)        
    }
}
