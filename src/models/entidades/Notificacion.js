import { NotificationAlreadyReadError } from "../../exceptions/notificationException/notificationAlreadyRead"

export class Notificacion {

    #id             // Integer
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
            throw new NotificationAlreadyReadError(this.id); //Hacer try and catch en la parte de service
        }

        this.#leida = true
        this.#fechaLeida = new Date()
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

    set id(id) {
        this.#id = id
    }

    get id() {
        return this.#id
    }
}
