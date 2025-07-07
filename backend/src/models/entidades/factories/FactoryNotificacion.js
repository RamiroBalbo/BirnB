import { Notificacion } from "../Notificacion.js"
import { Usuario } from "../Usuario.js"
import { formatearMensajeNotificacion } from "../../../utils/formatearMensajeNotificacion.js"

export let factoryNotificacion = {
    crearReserva(reserva) { // Cada vez que se realice una reserva es necesario enviarle una notificación al Anfitrión
        const quienRealizoLaReserva   = reserva.huespedReservador.nombre
        const inicioReserva           = reserva.rangoFechas.fechaInicio
        const finReserva              = reserva.rangoFechas.fechaFin
        const alojamiento             = reserva.alojamiento
        const duracion                = finReserva - inicioReserva
        const anfitrion               = alojamiento.anfitrion

        const datosMensajes = {
            titulo: "Nueva solicitud de reserva",
            huesped: `${quienRealizoLaReserva}`,
            alojamiento: `${alojamiento.nombre}`,
            inicioReserva: `${inicioReserva}`,
            finReserva: `${finReserva}`,
            duracion: `${duracion}`,
            adicional: "¡Preparate para recibir a tu huesped!"
        }


       const mensaje = formatearMensajeNotificacion(datosMensajes);        

       return {
        mensaje,
        usuario: anfitrion._id,
        fechaAlta: new Date(),
        leida: false,
        fechaLeida: null,
    };
        
    },

    confirmarReserva(reserva) {
        const quienRealizoLaReserva = reserva.huespedReservador
        const alojamiento = reserva.alojamiento
        const fechaInicio = reserva.rangoFechas.fechaInicio
        const fechaFin = reserva.rangoFechas.fechaFin
        const horarioCheckIn = alojamiento.horarioCheckIn
        const horarioCheckOut = alojamiento.horarioCheckOut

        const mensaje = `
✅ *Tu reserva fue confirmada*  

🏠 *Alojamiento:* ${alojamiento.nombre}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}
    *Check-In:* A las ${horarioCheckIn}
    *Check-Out:* A las ${horarioCheckOut}

¡Disfrutá tu estadía!
        `.trim()

          return {
        mensaje,
        usuario: quienRealizoLaReserva._id,
        fechaAlta: new Date(),
        leida: false,
        fechaLeida: null,
    };
    },

    cancelarReserva(reserva, motivo = '') {
        const anfitrion = reserva.alojamiento.anfitrion
        const quienRealizoLaReserva = reserva.huespedReservador
        const fechaInicio = reserva.rangoFechas.fechaInicio
        const fechaFin = reserva.rangoFechas.fechaFin

        let mensaje = `
❌ *Reserva cancelada por el huésped*  

👤 *Huésped:* ${quienRealizoLaReserva.nombre}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}
        `.trim()

        if (motivo) {
            mensaje += `\n📝 *Motivo:* ${motivo}`
        }

        return {
        mensaje,
        usuario: anfitrion._id,
        fechaAlta: new Date(),
        leida: false,
        fechaLeida: null,
    };
    },

    rechazarReserva(reserva, motivo = '') {
        const anfitrion = reserva.alojamiento.anfitrion
        const quienRealizoLaReserva = reserva.huespedReservador
        const fechaInicio = reserva.rangoFechas.fechaInicio
        const fechaFin = reserva.rangoFechas.fechaFin

        let mensaje = `
❌ *Reserva rechazada por el anfitrion*

👤 *Anfitrion:* ${anfitrion.nombre}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}
        `.trim()

        if (motivo) {
            mensaje += `\n📝 *Motivo:* ${motivo}`
        }

             return {
        mensaje,
        usuario: quienRealizoLaReserva._id,
        fechaAlta: new Date(),
        leida: false,
        fechaLeida: null,
    };
    },

    recordarCheckInYCheckOut(reserva) { 
        const quienRealizoLaReserva   = reserva.huespedReservador
        const inicioReserva = reserva.inicioReserva
        const finReserva = reserva.finReserva
        const alojamiento = reserva.alojamiento
        const horarioCheckIn = alojamiento.horarioCheckIn
        const horarioCheckOut = alojamiento.horarioCheckOut

        const mensaje = `
📌 *Recordatorio del Check-In y Check-Out*  
  
🏠 *Alojamiento:* ${alojamiento.nombre}  
📅 *Check-In* El dia ${inicioReserva} a las ${horarioCheckIn}
⏳ *Check-Out:* El dia ${finReserva} a las ${horarioCheckOut}

¡Preparate para disfrutar!  
        `.trim();        

        return new Notificacion({mensaje, quienRealizoLaReserva})
    },
}