import { saveReserva } from '../../services/reservaServicie.js';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { UsuarioContext } from '../Context/usuarioContext.js';
const FormularioReserva = ({ formData, alojamientoId}) => {
  const navigate = useNavigate();
  const {usuario} = useContext(UsuarioContext)
  const handleReservar = async () => {
    if (!usuario.email || usuario.emial === '') {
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
