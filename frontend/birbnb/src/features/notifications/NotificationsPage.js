import useNotificaciones from '../../hooks/useNotificaciones';
import NotificationBotonCard from '../../components/notifications/NotificationBotonCard'
import NotificationCard from '../../components/notifications/NotificationCard'
import { useAuth } from '../../components/Context/usuarioContext';
import './NotificationsPage.css';
import Pagination from '@mui/material/Pagination';

const NotificationsPage = () => {
  const {usuario} = useAuth();
  const userId = usuario?.id;

  const {
    notificaciones, 
    tipo,
    setTipo,
    loading,
    error,
    marcarComoLeida,
    totalPages,
    page,
    setPage
  } = useNotificaciones(userId);

  const handlePageChange = (event, value) => {
    setPage(value)
  }
 
  return (
    <div className="conteiner">
      <div className="contenedor-historial-reserva">
        <div className="titulo-reserva">
          <span>Mis Notificaciones</span>
          <div className="botones-noti">
            <NotificationBotonCard texto="Leídas" activo={tipo === 'leidas'} onClick={() => setTipo('leidas')} />
            <NotificationBotonCard texto="No leídas" activo={tipo === 'no-leidas'} onClick={() => setTipo('no-leidas')} />
            <NotificationBotonCard texto="Todas" activo={tipo === 'todas'} onClick={() => setTipo('todas')} />
          </div>
        </div>

        {loading && <p>Cargando notificaciones...</p>}
        {error && <p>{error}</p>}
        {notificaciones.length === 0 && !loading && <p>No hay notificaciones.</p>}

        {Array.isArray(notificaciones) && notificaciones.map((n) => (
          <NotificationCard 
          key={n.id} 
          notificacion={n} 
          onMarcarComoLeida={marcarComoLeida}
          />
        ))}
        <Pagination className="pagination"
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          size='large'
          color='primary'
        />
      </div>
    </div>
  )
}

export default NotificationsPage;