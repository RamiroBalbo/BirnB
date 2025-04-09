export class Pais {
    #nombre     // String

    constructor(nombre) {
        this.#nombre = nombre
    }
    get nombre() {
        return this.#nombre
    }
}