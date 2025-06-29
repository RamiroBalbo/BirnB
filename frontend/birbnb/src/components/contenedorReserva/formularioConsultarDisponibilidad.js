import { useState, useEffect, useRef } from 'react';
import SearchField from '../searchBar/generic/SearchField';
import '../alojamiento/ReservarSection.css';
import {
  ConsultarDisponibilidad,
  reservasOcupadas,
  obtenerFechasOcupadas,
  calcularNoches,
} from '../../services/reservaServicie';
import FormularioReserva from './formularioCrearReserva';
import DateRangeComp from './calendarioReserva';
import { useContext } from 'react';
import { UsuarioContext } from '../Context/usuarioContext';
const ConsultarDisponibilidadReserva = ({
  idalojamiento,
  precioPorNoche,
  cantHuespMax,
}) => {
  const [datos, setDatos] = useState({
    fechaInicio: '',
    fechaFin: '',
    cantHuespedes: 1,
  });
  const {usuario} = useContext(UsuarioContext)
  const [error, setError] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [fechasOcupadas, setFechasOcupadas] = useState([]);
  const [loading, setLoading] = useState(false);
  const noches = calcularNoches(datos.fechaInicio, datos.fechaFin);
  const datePickerRef = useRef();
  
  useEffect(() => {
    async function cargarFechas() {
      try {
        const rangos = await reservasOcupadas(idalojamiento);
        const fechas = obtenerFechasOcupadas(rangos);
        setFechasOcupadas(fechas);
      } catch (err) {
        console.error('Error al obtener reservas ocupadas', err);
      }
    }
    cargarFechas();
  }, [idalojamiento]);

  const handleDateChange = (rango) => {
    const [inicio, fin] = rango;

    if (
      !inicio ||
      !fin ||
      !(inicio instanceof Date) ||
      !(fin instanceof Date)
    ) {
      setDatos((prev) => ({
        ...prev,
        fechaInicio: '',
        fechaFin: '',
      }));
      setResultado(null);
      return;
    }
    setDatos((prev) => ({
      ...prev,
      fechaInicio: inicio.toISOString().split('T')[0],
      fechaFin: fin.toISOString().split('T')[0],
    }));

    setResultado(null);
    setError(null);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setDatos((prevDatos) => ({
      ...prevDatos,
      [name]: value,
    }));

    setResultado(null);
    setError(null);
  };

  const handleConsulta = async () => {
    if (!datos.fechaInicio || !datos.fechaFin) {
      setError('Seleccioná un rango de fechas');
      datePickerRef.current?.abrirCalendario();
      return;
    }
    setLoading(true);
    try {
      const response = await ConsultarDisponibilidad(datos, idalojamiento);
      setResultado(response);
      setError(null);
    } catch (error) {
      console.error('Error al consultar disponibilidad:', error);
      setError('No se pudo consultar la disponibilidad.');
      setResultado(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reservar">
      <h3>
        Agrega las fechas para ver los precios
        {noches > 0 && (
          <p>
            Precio total ({noches} {noches === 1 ? 'noche' : 'noches'}):{' '}
            <strong>${noches * precioPorNoche}</strong>
          </p>
        )}
      </h3>
      <div className="form">
        <SearchField label="FECHAS">
          <DateRangeComp
            ref={datePickerRef}
            onChange={handleDateChange}
            fechasOcupadas={fechasOcupadas}
          />
        </SearchField>
        <SearchField
          type="number"
          label="HUÉSPEDES"
          name="cantHuespedes"
          value={datos.cantHuespedes}
          min="1"
          max={cantHuespMax}
          onChange={handleInputChange}
        />
      </div>

      {(resultado === null || resultado === false) && (
        <button onClick={handleConsulta} disabled={loading}>
          {loading ? 'Consultando...' : 'Consultar Disponibilidad'}
        </button>
      )}

      {resultado === true && (
        <FormularioReserva
          formData={{
            fechaEntrada: datos.fechaInicio,
            fechaSalida: datos.fechaFin,
            huespedes: datos.cantHuespedes,
            precioPorNoche: precioPorNoche,
          }}
          alojamientoId={idalojamiento}
          usuarioid={usuario.email}
        />
      )}

      {error && <p className="error">{error}</p>}
    </section>
  );
};

export default ConsultarDisponibilidadReserva;
