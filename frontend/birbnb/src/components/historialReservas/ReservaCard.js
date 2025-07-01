import './ReservaCard.css';
import {cancelarReserva} from "../../services/reservaServicie"
import ReservaEstadoAccion from '../contenedorReserva/cambioEstado';
import React from 'react';

const ReservaCard = ({ reserva }) => {
if(!reserva) return null //Borrar cuando se trainga la reserva , lo hice para que no tire errro el reserva.id y reserva.usuarioid
  return (
    <div className="reserva-card">
      <div className="reserva-header">
        <span className="reserva-fecha">2023-01-13</span>
      </div>
      <div className="reserva-body">
        <p>
          <strong>reserva:</strong>683e566d7173fcfd091f8555
        </p>
        <ul className="reserva-lista">
          <li>
            <strong>Huésped:</strong>6825163ab73f306d6b13fcaa
          </li>
          <li>
            <strong>Cantidad huéspedes:</strong> 4
          </li>
          <li>
            <strong>Alojamiento:</strong>6825215e1efe10c8370e0044
          </li>
          <li>
            <strong>Rango fechas:</strong> 15/01/2023 - 20/01/2023
          </li>
          <li>
            <strong>Estado:</strong> Confirmada
          </li>
          <li>
            <strong>Precio por noche:</strong> $5800
          </li>
        </ul>
        <div className="reserva-footer">
          <ReservaEstadoAccion
            id={reserva.id}
            estadoDestino="CANCELADA"
            onSubmit={cancelarReserva}
            textoBoton="Cancelar reserva"
            textoSuccess="Reserva cancelada con éxito"
            usuarioId={reserva.usuario.id} //TODO falta trear al usuario
            requiereMotivo={true}
            botonClassName="reserva-boton" 
          />
        </div>
      </div>
    </div>
  );
};

export default ReservaCard;
