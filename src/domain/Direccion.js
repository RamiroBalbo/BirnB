export class Direccion {
    #calle          // String
    #altura         // String
    #ciudad         // Ciudad
    #lat            // String
    #long           // String

    
    constructor({ calle, altura, ciudad, lat, long }) {
        this.#altura    = altura
        this.#calle     = calle
        this.#ciudad    = ciudad
        this.#lat       = lat
        this.#long      = long
    }

    get calle() {
        return this.#calle
    }
    get altura() {
        return this.#altura
    }
    get ciudad() {
        return this.#ciudad
    }
    get lat() {
        return this.#lat
    }
    get long() {
        return this.#long
    }
    
}