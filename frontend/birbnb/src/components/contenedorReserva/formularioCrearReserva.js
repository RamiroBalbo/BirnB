import { saveReserva } from '../../services/reservaServicie.js';
import { useNavigate } from 'react-router-dom';

const FormularioReserva = ({ formData, alojamientoId, usuarioid }) => {

   const navigate = useNavigate();
  const handleReservar = async () => {
   
    if (!usuarioid || usuarioid === '') {
      navigate('/login');
      return;
    }

    const reservaData = {
      alojamiento: { id: alojamientoId },
      huespedReservador: { id: usuarioid },
      cantHuespedes: formData.huespedes,
      rangoFechas: {
        fechaInicio: formData.fechaEntrada,
        fechaFin: formData.fechaSalida,
      },
      precioPorNoche: formData.precioPorNoche,
    };

    try {
      const result = await saveReserva(reservaData);
      console.log('Reserva creada con exito ', result);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <button className="botonReservar" onClick={handleReservar}>
        Reservar
      </button>
    </div>
  );
};

export default FormularioReserva;
