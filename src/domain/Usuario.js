export class Usuario {
    #nombre             // String
    #email              // String
    #tipo               // TipoUsuario


    constructor(nombre, email, tipo) {
        this.#nombre            = nombre
        this.#email             = email
        this.#tipo              = tipo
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