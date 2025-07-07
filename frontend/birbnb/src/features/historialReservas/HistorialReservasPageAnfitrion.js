import "./HistorialReservasPage.css";
import React, { useEffect, useState } from 'react';
import { findAllByUserId } from '../../services/reservaServicie';
import { useAuth } from '../../components/Context/usuarioContext';
import Pagination from '@mui/material/Pagination';
import ReservaCardCancelacion from '../../components/historialReservas/ReservaCardCancelacion';
import ReservaCard from '../../components/historialReservas/ReservaCard';

const HistorialReservasPageAnfitrion = () => {
  const [reservas, setReservas] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const limit = 5; // Fijamos el límite acá
  const { usuario } = useAuth();

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const fetchHistorialUserReservas = async () => {
    try {
      const query = {
        page: page, //pageNumber
        limit: limit
      }

      const response = await findAllByUserId(usuario.id, query);
      setReservas(response.data || []);
      setTotalPages(response.total_pages || 0);
    } catch (error) {
      console.error("Error al obtener historial de reservas:", error);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchHistorialUserReservas();
  }, [page,usuario]);


  return (
    <div className="conteiner">
      <div className="contenedor-historial-reserva">
        <div className="titulo-reserva">
          <span>Mis Reservas</span>
        </div>

        {reservas.length > 0 ? (
          <>
            {reservas.map((reserva) => (
              <ReservaCardCancelacion key={reserva.reservaId} reserva={reserva} />
            ))}
            <Pagination
              className="pagination"
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              size="large"
              color="primary"
            />
          </>
        ) : (
          <p>No hay reservas.</p>
        )}
      </div>
    </div>
  );
};

export default HistorialReservasPageAnfitrion;