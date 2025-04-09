import { factoryNotificacion } from "./factories/FactoryNotificacion"
import { EstadoReserva } from './enums/EstadoReserva'
import { CambioEstadoReserva } from "./CambioEstadoReserva"
export class Reserva {
    #fechaAlta          // Date
    #huespedReservador  // Usuario
    #cantHuespedes      // Number
    #alojamiento        // Alojamiento
    #rangoFechas        // RangoFEchas
    #estado             // EstadoReserva
    #precioPorNoche     // Double
    #cambiosEstado


    constructor({ huespedReservador, cantHuespedes, alojamiento
            , rangoFechas, precioPorNoche } ) {
                
        this.#alojamiento           = alojamiento
        this.#cantHuespedes         = cantHuespedes
        this.#huespedReservador     = huespedReservador
        this.#precioPorNoche        = precioPorNoche
        this.#rangoFechas           = rangoFechas
        this.#estado                = EstadoReserva.PENDIENTE
        this.#fechaAlta             = new Date()
        this.#cambiosEstado = []

        

        //? Interpretamos que FactoryNotificacion crea la notificacion 
        //? de que se ha creado una reserva para el Anfitrion del Alojamiento
        factoryNotificacion.seCreoReserva(this)
    }

    actualizarEstado(nuevoEstado, usuario, motivo = null) {
        this.#estado = nuevoEstado

        const cambio = new CambioEstadoReserva({
            estado: nuevoEstado,
            reserva: this,
            motivo: motivo,
            usuario: usuario
        })
        this.#cambiosEstado.push(cambio)

        if (nuevoEstado === EstadoReserva.CONFIRMADA) {
            factoryNotificacion.seConfirmoReserva(this)
        }

        if (nuevoEstado === EstadoReserva.CANCELADA) {
            factoryNotificacion.seCanceloReserva(this, motivo)
        }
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