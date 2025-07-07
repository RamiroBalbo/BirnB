import "../historialReservas/HistorialReservasPage.css";
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../components/Context/usuarioContext';
import Pagination from '@mui/material/Pagination';
import { findAllByAnfitrionId } from '../../services/reservaServicie';
import ReservaCardCancelacion from '../../components/historialReservas/ReservaCardCancelacion';
import ReservaCard from '../../components/historialReservas/ReservaCard';


const HistorialReservasRecibidas = () => {
  const [reservas, setReservas] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const limit = 5; // Fijamos el límite acá
  const { usuario } = useAuth();

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const fetchHistorialReservas = async () => {
    try {
      const query = {
        page: page, //pageNumber
        limit: limit
      }

      const response = await findAllByAnfitrionId(usuario.id, query);
      setReservas(response.data || []);
      setTotalPages(response.total_pages || 0);
    } catch (error) {
      console.error("Error al obtener historial de reservas:", error);
    }
  };

  useEffect(() => {
    fetchHistorialReservas();
  }, [page, usuario]);


  return (
    <div className="conteiner">
      <div className="contenedor-historial-reserva">
        <div className="titulo-reserva">
          <span>Mis Reservas</span>
        </div>
        {reservas.length > 0 ? (
          reservas.map((reserva) => (
            <ReservaCard key={reserva.reservaId} reserva={reserva} />
          ))
        ) : (
          //TODO: Mejorar la alerta
          <p>No hay reservas.</p>
        )}
      </div>
      <Pagination className="pagination"
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  size='large'
                  color='primary'
      />
    </div>
  );
};

export default HistorialReservasRecibidas;