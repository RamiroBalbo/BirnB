
import { factoryNotificacion } from "./factories/FactoryNotificacion.js"
import { EstadoReserva } from "./enums/EstadoReserva.js"

export class Reserva {
    constructor({ huespedReservador, cantHuespedes, alojamiento
            , rangoFechas, precioPorNoche } ) {
                
        this.alojamiento           = alojamiento
        this.cantHuespedes         = cantHuespedes
        this.huespedReservador     = huespedReservador
        this.precioPorNoche        = precioPorNoche
        this.rangoFechas           = rangoFechas
        this.estado                = EstadoReserva.PENDIENTE
        this.fechaAlta             = new Date()
        this.notifChecksEnviada    = false

        factoryNotificacion.crearReserva(this)  
                                               
    }



    _actualizarEstado(nuevoEstado, motivo) {
        if(this.estado === nuevoEstado) throw new Error("La reserva ya tenia ese estado")
        this.estado = nuevoEstado


        // podria borrarse todo esto y que el mensaje a factory se haga en el service
        if (nuevoEstado === EstadoReserva.CONFIRMADA) {
            factoryNotificacion.confirmarReserva(this)
        }

        if (nuevoEstado === EstadoReserva.CANCELADA) {
            factoryNotificacion.cancelarReserva(this, motivo)
        }

        if (nuevoEstado === EstadoReserva.RECHAZADA) {
            factoryNotificacion.rechazarReserva(this, motivo)
        }
    }
    
    
    ocupaElRango(rangoFechas) {
        return this.rangoFechas.seSolapaCon(rangoFechas)
    }

    // revisarCheckInYCheckOut() {
    //     const ahora = new Date()
    //     const checkIn = this.alojamiento.horarioCheckIn()
    //     const checkOut = this.alojamiento.horarioCheckOut()

    //     if (minutosEntre(ahora, checkIn) < 60 && this.notifChecksEnviada) {
    //         factoryNotificacion.recordarCheckInYCheckOut(this)
    //         this.notifChecksEnviada = true
    //       }
    // }

}