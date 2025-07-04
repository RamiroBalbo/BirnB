import './ReservaCard.css';
import React from 'react';

const ReservaCard = ({ reserva }) => {

  //TODO: Mejorar el estilo
  return (
    <div className="reserva-card">
      <div className="reserva-header">
        <span className="reserva-fecha">Fecha: {reserva.fechaAlta}</span>
      </div>
      <div className="reserva-body">
        <p>
          <strong>Reserva:</strong> {reserva.reservaId}
        </p>
        <ul className="reserva-lista">
          <li>
            <strong>Huésped:</strong> {reserva.huespedReservadorId}
          </li>
          <li>
            <strong>Cantidad huéspedes:</strong> {reserva.cantidadHuespedes}
          </li>
          <li>
            //TODO: Que te redirija a la pagina del alojamiento particular
            <strong>Alojamiento:</strong> {reserva.alojamientoId}
          </li>
          <li>
            <strong>Rango fechas:</strong> {reserva.rangoFechas?.fechaInicio} - {reserva.rangoFechas?.fechaFin}
          </li>
          <li>
            <strong>Estado:</strong> {reserva.estado}
          </li>
          <li>
            <strong>Precio por noche:</strong> ${reserva.precioNoche}
          </li>
        </ul>
        <div className="reserva-footer">
          <button className="reserva-boton">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ReservaCard;