function cancelarReserva(reserva, motivo) {
    reserva.actualizarEstado(Caracteristica.CANCELADA, motivo)
}

function crearReserva() {} //del lado del huesped
function aceptarReserva() {} //del lado del anfitrion
function modificarReserva() {} //del lado del huesped
