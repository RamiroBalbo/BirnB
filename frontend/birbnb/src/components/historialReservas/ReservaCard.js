import './ReservaCard.css';
import React, { useEffect, useState } from 'react';
import ReservaEstadoAccion from '../contenedorReserva/cambioEstado';
import { cambioEstado, normalizarFechaLocal } from '../../services/reservaServicie';
import { Link } from 'react-router-dom';
import { getAlojamientoById } from '../../services/alojamientoService';
import { useAuth } from '../Context/usuarioContext';

const ReservaCard = ({ reserva }) => {
  const [alojamiento, setAlojamiento] = useState(null);
  const { usuario } = useAuth();
 const esAnfitrion = usuario?.tipo === "ANFITRION";
  useEffect(() => {
    const fetchAlojamiento = async () => {
      const data = await getAlojamientoById(reserva.alojamientoId);
      setAlojamiento(data);
    };

    fetchAlojamiento();
  }, [reserva.alojamientoId]);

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
            <strong>Cantidad huéspedes:</strong> {reserva.cantidadHuespedes}
          </li>
          <li>
            <strong>Alojamiento: </strong>
            <Link to={`/app/alojamiento/${reserva.alojamientoId}`}>
              {alojamiento?.nombre}
            </Link>
          </li>
          <li>
            <strong>Rango fechas: </strong>
            {normalizarFechaLocal(reserva.rangoFechas?.fechaInicio).toLocaleDateString("es-AR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })} -{' '}
            {normalizarFechaLocal(reserva.rangoFechas?.fechaFin).toLocaleDateString("es-AR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </li>
          <li>
            <strong>Estado:</strong> {reserva.estado}
          </li>
          <li>
            <strong>Precio por noche:</strong> ${reserva.precioNoche}
          </li>
        </ul>
        <div className="reserva-footer">
  {esAnfitrion ? (
    <>
      <ReservaEstadoAccion
        id={reserva.reservaId}
        estadoDestino={'CONFIRMADA'}
        onSubmit={cambioEstado}
        textoBoton={'Confirmar'}
        requiereMotivo={false}
        textoSuccess={'Reserva confirmada'}
        botonClassName={'reserva-boton'}
        estadoActual={reserva.estado}
        fechaFin={reserva.rangoFechas?.fechaFin}
      />
      <ReservaEstadoAccion
        id={reserva.reservaId}
        estadoDestino={'RECHAZADA'}
        onSubmit={cambioEstado}
        textoBoton={'Rechazar'}
        requiereMotivo={true}
        textoSuccess={'Reserva rechazada'}
        botonClassName={'reserva-boton'}
        estadoActual={reserva.estado}
        fechaFin={reserva.rangoFechas?.fechaFin}
      />
    </>
  ) : (
    <ReservaEstadoAccion
      id={reserva.reservaId}
      estadoDestino={'CANCELADA'}
      onSubmit={cambioEstado}
      textoBoton={'Cancelar'}
      requiereMotivo={true}
      textoSuccess={'Reserva cancelada'}
      botonClassName={'reserva-boton'}
      estadoActual={reserva.estado}
      fechaFin={reserva.rangoFechas?.fechaFin}
    />
  )}
</div>
      </div>
    </div>
  );
};

export default ReservaCard;