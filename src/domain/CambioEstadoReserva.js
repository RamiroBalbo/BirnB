class CambioEstadoReserva {
    #fecha          // Date
    #estado         // EstadoReserva
    #reserva        // Reserva
    #motivo         // String
    #usuario        // Usuario

    constructor({ fecha, estado, reserva, motivo, usuario }) {
        this.#fecha     = fecha
        this.#estado    = estado
        this.#reserva   = reserva
        this.#motivo    = motivo
        this.#usuario   = usuario
    }
}