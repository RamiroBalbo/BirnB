import { Notificacion } from "../Notificacion"
export const factoryNotificacion = {
    seCreoReserva(reserva) { // Cada vez que se realice una reserva es necesario enviarle una notificación al Anfitrión
        const quienRealizoLaReserva   = reserva.huespedReservador
        const inicioReserva           = reserva.rangoFechas.fechaInicio
        const finReserva              = reserva.rangoFechas.fechaFin
        const alojamiento             = reserva.alojamiento
        const duracion                = finReserva - inicioReserva
        const anfitrion               = alojamiento.anfitrion


        const mensaje = `
📌 *Nueva Solicitud de Reserva*  

👤 *Huesped:* ${quienRealizoLaReserva}  
🏠 *Alojamiento:* ${alojamiento.nombre}  
📅 *Fechas:* Del ${inicioReserva} al ${finReserva}
⏳ *Duración:* ${duracion} días}  

¡Preparate para recibir a tu huesped!  
        `.trim();        

        return new Notificacion(mensaje, anfitrion)
    },

    seConfirmoReserva(reserva) {
        const huesped = reserva.huespedReservador
        const alojamiento = reserva.alojamiento
        const fechaInicio = reserva.rangoFechas.fechaInicio()
        const fechaFin = reserva.rangoFechas.fechaFin()

        const mensaje = `
✅ *Tu reserva fue confirmada*  

🏠 *Alojamiento:* ${alojamiento.nombre()}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}

¡Disfrutá tu estadía!
        `.trim()

        return new Notificacion(mensaje, huesped)
    },

    seCanceloReserva(reserva, motivo = '') {
        const anfitrion = reserva.alojamiento.anfitrion
        const huesped = reserva.huespedReservador
        const fechaInicio = reserva.rangoFechas.fechaInicio()
        const fechaFin = reserva.rangoFechas.fechaFin()

        let mensaje = `
❌ *Reserva cancelada por el huésped*  

👤 *Huésped:* ${huesped.nombre}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}
        `.trim()

        if (motivo) {
            mensaje += `\n📝 *Motivo:* ${motivo}`
        }

        return new Notificacion(mensaje, anfitrion)
    },

    seRechazoReserva(reserva, motivo = '') {
        const anfitrion = reserva.alojamiento.anfitrion
        const huesped = reserva.huespedReservador
        const fechaInicio = reserva.rangoFechas.fechaInicio()
        const fechaFin = reserva.rangoFechas.fechaFin()

        let mensaje = `
❌ *Reserva rechazada por el anfitrion*

👤 *Anfitrion:* ${anfitrion.nombre}
📅 *Fechas:* Del ${fechaInicio} al ${fechaFin}
        `.trim()

        if (motivo) {
            mensaje += `\n📝 *Motivo:* ${motivo}`
        }

        return new Notificacion(mensaje, huesped)
    }
    
}