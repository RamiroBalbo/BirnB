import { useAuth } from '../Context/usuarioContext';
import SearchField from '../searchBar/generic/SearchField';
import FormularioReserva from './formularioCrearReserva';
import DateRangeComp from './calendarioReserva';
import { useDisponibilidadReserva } from './disponibilidad';
import '../alojamiento/ReservarSection.css';

const ConsultarDisponibilidadReserva = ({ idalojamiento, precioPorNoche, cantHuespMax }) => {
  const { usuario } = useAuth();

  const {
    datos,
    fechasOcupadas,
    resultado,
    error,
    loading,
    noches,
    refCalendario,
    handleDateChange,
    handleInputChange,
    handleConsulta,
  } = useDisponibilidadReserva(idalojamiento, cantHuespMax);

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
            ref={refCalendario}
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
        onKeyDown={(e) => e.preventDefault()}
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