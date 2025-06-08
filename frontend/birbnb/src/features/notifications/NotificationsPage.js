import NotificationBotonCard from '../../components/notifications/NotificationBotonCard';
import NotificationCard from '../../components/notifications/NotificationCard';
import './NotificationsPage.css';

const NotificationsPage = () => {
  return (
    <>

      <div className="conteiner">
        <div className="contenedor-historial-reserva">
          <div className="titulo-reserva">
            <span>Mis Notificaciones</span>
            <div className="botones-noti">
              <NotificationBotonCard texto="Leidas"></NotificationBotonCard>
              <NotificationBotonCard texto="No leidas"></NotificationBotonCard>
            </div>
          </div>
          <NotificationCard/>
          <NotificationCard/>
          <NotificationCard/>
        </div>
      </div>
    </>
  );
};

export default NotificationsPage
