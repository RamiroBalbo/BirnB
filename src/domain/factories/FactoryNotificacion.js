import { Notificacion } from "../Notificacion"
export const factoryNotificacion = {
    crearSegunReserva(reserva) { // Cada vez que se realice una reserva es necesario enviarle una notificación al Anfitrión
        const quienRealizoLaReserva   = reserva.quienRealizoLaReserva()
        const inicioReserva           = reserva.rangoFechas().fechaInicio()
        const finReserva              = reserva.rangoFechas().fechaFin()
        const alojamiento             = reserva.alojamiento()
        const duracion                = finReserva - inicioReserva
        const anfitrion               = alojamiento.anfitrion()


        const mensaje = `
📌 *Nueva Solicitud de Reserva*  

👤 *Huesped:* ${quienRealizoLaReserva}  
🏠 *Alojamiento:* ${alojamiento.nombre()}  
📅 *Fechas:* Del ${inicioReserva} al ${finReserva}
⏳ *Duración:* ${duracion} días}  

¡Preparate para recibir a tu huesped!  
        `.trim();        

        new Notificacion(mensaje, anfitrion)
    },
    
    seCanceloReserva(reserva, motivo) {

    }
}