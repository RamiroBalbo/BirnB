import './ReservaCard.css';

import React from 'react';

const ReservaCard = ({ reserva }) => {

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
          <button className="reserva-boton">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ReservaCard;