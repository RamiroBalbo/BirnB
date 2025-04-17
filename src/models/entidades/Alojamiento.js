import { between } from '../../utils/between'

export class Alojamiento {

    #anfitrion          // Usuario
    #nombre             // String
    #descripcion        // String
    #precioPorNoche     // Double
    #moneda             // Moneda
    #horarioCheckIn     // String
    #horarioCheckOut    // String
    #direccion          // Direccion
    #cantHuespedesMax   // number
    #caracteristicas    // Caracteristica[]
    #reservas           // Reserva[]
    #fotos              // Foto[]

    constructor({
        anfitrion, nombre, descripcion, precioPorNoche, moneda,
        horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax,
        caracteristicas, reservas, fotos
    }) {
        this.#anfitrion         = anfitrion
        this.#nombre            = nombre
        this.#descripcion       = descripcion
        this.#precioPorNoche    = precioPorNoche
        this.#moneda            = moneda
        this.#horarioCheckIn    = horarioCheckIn
        this.#horarioCheckOut   = horarioCheckOut
        this.#direccion         = direccion
        this.#cantHuespedesMax  = cantHuespedesMax
        this.#caracteristicas   = caracteristicas
        this.#reservas          = reservas
        this.#fotos             = fotos
    }


    estasDisponibleEn(rangoDeFechas) {
        return this.#reservas.every(reserva => ! reserva.ocupaElRango(rangoDeFechas))
    }

    // este metodo incluye las cotas inferiores
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return between(this.#precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        return this.#cantHuespedesMax >= cantHuespedes
    }


    get anfitrion() {
        return this.#anfitrion
    }

    get nombre() {
        return this.#nombre
    }

    get descripcion() {
        return this.#descripcion
    }

    get moneda() {
        return this.#moneda
    }

    get horarioCheckIn() {
        return this.#horarioCheckIn
    }

    get horarioCheckOut() {
        return this.#horarioCheckOut
    }

    get direccion() {
        return this.#direccion
    }

    get fotos() {
        return this.#fotos
    }
    get precioPorNoche() {
        return this.#precioPorNoche
    }


}
