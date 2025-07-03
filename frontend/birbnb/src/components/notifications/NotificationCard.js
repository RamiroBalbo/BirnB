import './NotificationCard.css';
const NotificationCard = ({ notificacion, onMarcarComoLeida}) => {
  return (
    <div className="reserva-card">
      <div className="reserva-header">
        <span className="reserva-fecha">{new Date(notificacion.fechaAlta).toLocaleString}</span>
      </div>
      <div className="reserva-body">
        <ul className="reserva-lista">
          <li>
            <strong>Mensaje:</strong> {notificacion.mensaje}
          </li>
          <li>
            <strong>Estado:</strong> {notificacion.leida ? "✅ Leída" : "📭 No leída"}
          </li>
        </ul>
        <div className="reserva-footer">
          {!notificacion.leida && (
            <button className="reserva-boton" onClick={() => onMarcarComoLeida(notificacion.id)}>
              Marcar como leída
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCard