export class Usuario {
    #nombre             // String
    #email              // String
    #tipo               // TipoUsuario
    #notificaciones     //Lista de mensajes de notificacion
 

    constructor(nombre, email, tipo) {
        this.#nombre            = nombre
        this.#email             = email
        this.#tipo              = tipo
        this.#notificaciones = [] //Ver logica de agregar las notis que le llegan a la lista
    }

    agregarNotificacion(Notificacion) {
        this.#notificaciones.add(Notificacion)
    }

    get nombre() {
        return this.#nombre
    }
    get email() {
        return this.#email
    }
    get tipo() {
        return this.#tipo
    }
}