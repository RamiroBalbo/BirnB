export class CambioEstadoReserva {
    #fecha          // Date
    #estado         // EstadoReserva
    #reserva        // Reserva
    #motivo         // String
    #usuario        // Usuario

    constructor({ estado, reserva, motivo, usuario }) {
        this.#fecha     = Date().now()
        this.#estado    = estado
        this.#reserva   = reserva
        this.#motivo    = motivo
        this.#usuario   = usuario
    }

    get fecha() {
        return this.#fecha
    }

    get estado() {
        return this.#estado
    }

    get motivo() {
        return this.#motivo
    }

    get reserva() {
        return this.#reserva
    }

    get usuario() {
        return this.#usuario
    }
}