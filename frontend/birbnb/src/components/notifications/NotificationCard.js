import './NotificationCard.css';
const NotificationCard = () => {
  return (
    <div className="reserva-card">
      <div className="reserva-header">
        <span className="reserva-fecha">2023-01-13</span>
      </div>
      <div className="reserva-body">
        <p>
          <strong>Notificacion:</strong>683e566d7173fcfd091f8555
        </p>
        <ul className="reserva-lista">
          <li>
            <strong>Mensaje:</strong> ❌ Reserva cancelada por el huésped
          </li>
          <li>
            <strong>Huesped:</strong> Valentin Cabanas
          </li>
          <li>
            <strong>Estado:</strong> No leída
          </li>
        </ul>
        <div className="reserva-footer">
          <button className="reserva-boton">Marcar como leída</button>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard