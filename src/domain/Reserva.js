class Reserva {
    #fechaAlta          // Date
    #huespedReservador  // Usuario
    #cantHuespedes      // Number
    #alojamiento        // Alojamiento
    #rangoFechas        // RangoFEchas
    #estado             // EstadoReserva
    #precioPorNoche     // Double


    constructor({ fechaAlta, huespedReservador, cantHuespedes, alojamiento
            , rangoFechas, estado, precioPorNoche } ) {
                
        this.#alojamiento           = alojamiento
        this.#cantHuespedes         = cantHuespedes
        this.#fechaAlta             = fechaAlta
        this.#huespedReservador     = huespedReservador
        this.#precioPorNoche        = precioPorNoche
        this.#rangoFechas           = rangoFechas
        this.#estado                = estado

    }

    // TODO
    actualizarEstado(estadoReserva) {
        this.#estado    = estadoReserva
        //? crear un CambioEstadoReserva
        //? decirle a FactoryNotificacion que cree una notificacion
    }

    ocupaElRango(rangoFechas) {
        return this.#rangoFechas.seSolapaCon(rangoFechas)
    }
}