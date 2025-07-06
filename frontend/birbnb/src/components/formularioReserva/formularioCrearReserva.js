import { useState } from 'react';
import { saveReserva } from '../../services/reservaServicie.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/usuarioContext.js';
import ReservaExitoSpinner from '../Spiner/ReservaExitosa_Spiner.js';

const FormularioReserva = ({ formData, alojamientoId }) => {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const [mensaje, setMensaje] = useState('');
  const [loading, setLoading] = useState(false);
  const [mostrarFeedback, setMostrarFeedback] = useState(false); // un solo estado para manejar todo

  const handleReservar = async () => {
    if (!usuario || !usuario.email) {
      navigate('/login');
      return;
    }

    const reservaData = {
      huespedReservador: {
        idhuespedReservador: usuario.email,
      },
      alojamiento: {
        idalojamiento: alojamientoId,
      },
      cantHuespedes: formData.huespedes,
      rangoFechas: {
        fechaInicio: formData.fechaEntrada,
        fechaFin: formData.fechaSalida,
      },
      precioPorNoche: formData.precioPorNoche,
    };

    try {
      setLoading(true);
      setMostrarFeedback(true);
      await saveReserva(reservaData);
      setMensaje('Reserva creada con éxito');
    } catch (error) {
      console.error('Error al reservar:', error);
      setMensaje(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const cerrarFeedback = () => {
    setMostrarFeedback(false);
    setMensaje('');
  };

  return (
    <>
      {mostrarFeedback && (
        <ReservaExitoSpinner
          loading={loading}
          mensaje={mensaje}
          onClose={cerrarFeedback}
        />
      )}
      <div style={{ display: mostrarFeedback ? 'none' : 'block' }}>
        <button className="botonReservar" onClick={handleReservar} disabled={loading}>
          {loading ? 'Reservando...' : 'Reservar'}
        </button>
        {!loading && mensaje && <p className="mensajeReserva">{mensaje}</p>}
      </div>
    </>
  );
};

export default FormularioReserva;