export const formatearMensajeNotificacion = (mensaje) => {

  const {
    titulo,
    adicional,
    huesped,
    inicioReserva,
    finReserva,
    alojamiento,
    horarioCheckIn,
    horarioCheckOut,
    motivo,
    duracion
  } = mensaje;

  const formatoFecha = (fecha) =>
    new Date(fecha).toLocaleDateString('es-AR');

  const partes = [];

  if (titulo) partes.push(`📢 ${titulo}`);
  if (huesped) partes.push(`👤 Huésped: ${huesped}`);
  if (alojamiento) partes.push(`🏠 Alojamiento: ${typeof alojamiento === 'object' ? alojamiento.nombre : alojamiento}`);
  if (inicioReserva && finReserva) partes.push(`📅 Fechas: Del ${formatoFecha(inicioReserva)} al ${formatoFecha(finReserva)}`);
  if (duracion) partes.push(`⏳ Duración: ${duracion} días`);
  if (horarioCheckIn) partes.push(`🕓 Check-In: ${horarioCheckIn}`);
  if (horarioCheckOut) partes.push(`⏰ Check-Out: ${horarioCheckOut}`);
  if (motivo) partes.push(`📝 Motivo: ${motivo}`);
  if (adicional) partes.push(`${adicional}`);

  return partes.join('\n');
};
