export class Ciudad {
    #nombre         // String
    #pais           // Pais

    constructor(nombre, pais) {
        this.#nombre    = nombre
        this.#pais      = pais
    }

    get nombre() {
        return this.#nombre
    }
    get pais() {
        return this.#pais
    }
}   