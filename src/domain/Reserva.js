import { factoryNotificacion } from "./factories/FactoryNotificacion"
import { Caracteristica } from './enums/EstadoReserva'
class Reserva {
    #fechaAlta          // Date
    #huespedReservador  // Usuario
    #cantHuespedes      // Number
    #alojamiento        // Alojamiento
    #rangoFechas        // RangoFEchas
    #estado             // EstadoReserva
    #precioPorNoche     // Double


    constructor({ fechaAlta, huespedReservador, cantHuespedes, alojamiento
            , rangoFechas, precioPorNoche } ) {
                
        this.#alojamiento           = alojamiento
        this.#cantHuespedes         = cantHuespedes
        this.#fechaAlta             = fechaAlta
        this.#huespedReservador     = huespedReservador
        this.#precioPorNoche        = precioPorNoche
        this.#rangoFechas           = rangoFechas
        this.#estado                = Caracteristica.PENDIENTE
        this.#fechaAlta             = Date().now()
        

        //? Interpretamos que FactoryNotificacion crea la notificacion 
        //? de que se ha creado una reserva para el Anfitrion del Alojamiento
        factoryNotificacion.crearSegunReserva(this)
    }

    // TODO
    actualizarEstado(estadoReserva) {
        this.#estado    = estadoReserva
        //? crear un CambioEstadoReserva
        //? Enviar a factoryNotificacion
    }

    ocupaElRango(rangoFechas) {
        return this.#rangoFechas.seSolapaCon(rangoFechas)
    }


    get alojamiento() {
        return this.#alojamiento
    }

    get rangoFechas() {
        return this.#rangoFechas
    }

    get huespedReservador() {
        return this.#huespedReservador
    }

    get fechaAlta() {
        return this.#fechaAlta
    }


    get cantHuespedes() {
        return this.#cantHuespedes
    }


    get estado() {
        return this.#estado
    }

    get precioPorNoche() {
        return this.#precioPorNoche
    }




}