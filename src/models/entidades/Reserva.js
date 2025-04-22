import { factoryNotificacion } from "./factories/FactoryNotificacion"
import { EstadoReserva } from "./enums/EstadoReserva"
import { minutosEntre } from "../../utils/minutosEntre"

export class Reserva {
    #fechaAlta          // Date
    #huespedReservador  // Usuario
    #cantHuespedes      // Number
    #alojamiento        // Alojamiento
    #rangoFechas        // RangoFEchas
    #estado             // EstadoReserva
    #precioPorNoche     // Double
    #notifChecksEnviada = false //Boolean


    constructor({ huespedReservador, cantHuespedes, alojamiento
            , rangoFechas, precioPorNoche } ) {
                
        this.#alojamiento           = alojamiento
        this.#cantHuespedes         = cantHuespedes
        this.#huespedReservador     = huespedReservador
        this.#precioPorNoche        = precioPorNoche
        this.#rangoFechas           = rangoFechas
        this.#estado                = EstadoReserva.PENDIENTE
        this.#fechaAlta             = new Date()

        factoryNotificacion.crearReserva(this)  
                                               
    }


    /**
     * ⚠️ El estado de la reserva NO debe actualizarse directamente.
     * Para eso se debe crear una instancia de CambioEstadoReserva,
     * que actualiza el estado, registra el cambio y lanza notificaciones.
     */
    _actualizarEstado(nuevoEstado, motivo) {
        if(this.#estado === nuevoEstado) throw new Error("La reserva ya tenia ese estado")
        this.#estado = nuevoEstado


        // podria borrarse todo esto y que el mensaje a factory se haga en el service
        if (nuevoEstado === EstadoReserva.CONFIRMADA) {
            factoryNotificacion.seConfirmoReserva(this)
        }

        if (nuevoEstado === EstadoReserva.CANCELADA) {
            factoryNotificacion.seCanceloReserva(this, motivo)
        }

        if (nuevoEstado == EstadoReserva.RECHAZADA) {
            factoryNotificacion.seRechazoReserva(this, motivo)
        }
    }
    
    
    ocupaElRango(rangoFechas) {
        return this.#rangoFechas.seSolapaCon(rangoFechas)
    }

    revisarCheckInYCheckOut() {
        const ahora = new Date()
        const checkIn = this.#alojamiento.horarioCheckIn()
        const checkOut = this.#alojamiento.horarioCheckOut()

        if (minutosEntre(ahora, checkIn) < 60 && this.#notifChecksEnviada) {
            factoryNotificacion.recordarCheckInYCheckOut(this)
            this.#notifChecksEnviada = true
          }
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