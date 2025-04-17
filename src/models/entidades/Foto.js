export class Foto {

    #descripcion        // String
    #path               // String

    constructor(descripcion, path) {
        this.#descripcion   = descripcion
        this.#path          = path
    }

    get descripcion() {
        return this.#descripcion
    }
    get path() {
        return this.#path
    }
}