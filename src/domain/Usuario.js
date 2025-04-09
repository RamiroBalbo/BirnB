import { Reserva } from './Reserva'
import { TipoUsuario } from './enums/TipoUsuario'
import { EstadoReserva } from './enums/EstadoReserva'

export class Usuario {
    #nombre             // String
    #email              // String
    #tipo               // TipoUsuario
    #reservas           // [Reservas]
    #notificaciones     // [Notificaciones]

    constructor(nombre, email, tipo) {
        this.#nombre            = nombre
        this.#email             = email
        this.#tipo              = tipo
        this.#reservas          = []
        this.#notificaciones    = []
    }

    realizarReserva(alojamiento, rangoFechas, cantHuespedes) {
        if(this.#tipo != TipoUsuario.HUESPED) throw new Error('Solo los huespedes pueden realizar reservas')
        if(! alojamiento.estasDisponibleEn(rangoFechas)) throw new Error('El alojamiento no está disponible en esas fechas')
        
        const reserva = new Reserva({ 
            huespedReservador : this,  
            cantHuespedes : cantHuespedes,
            alojamiento : alojamiento,
            rangoFechas : rangoFechas,
            precioPorNoche : alojamiento.precioPorNoche
        })

        this.#reservas.push(reserva)
    }

    aceptarReserva(reserva) {
        if (this.#tipo !== TipoUsuario.ANFITRION) throw new Error('Solo los anfitriones pueden aceptar reservas')
        if (reserva.alojamiento.anfitrion !== this) throw new Error('No sos el anfitrión de este alojamiento')

        reserva.actualizarEstado(EstadoReserva.CONFIRMADA, this)
    }

    cancelarReserva(reserva, motivo = '') {
        if (this.#tipo !== TipoUsuario.HUESPED) throw new Error('Solo los huéspedes pueden cancelar reservas')
        if (reserva.huespedReservador !== this) throw new Error('No sos el dueño de esta reserva')

        reserva.actualizarEstado(EstadoReserva.CANCELADA, this, motivo)
    }


    serNotificado(notificacion) {
        this.#notificaciones.push(notificacion)
    }

    



    get nombre() {
        return this.#nombre
    }
    get email() {
        return this.#email
    }
    get tipo() {
        return this.#tipo
    }
}