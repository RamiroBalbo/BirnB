import { useState, useEffect } from "react";
import SearchField from "../searchBar/generic/SearchField";
import "../alojamiento/ReservarSection.css";
import { ConsultarDisponibilidad, reservasOcupadas, obtenerFechasOcupadas, calcularNoches } from "../../services/reservaServicie";
import FormularioReserva from "./formularioCrearReserva";
import DateRangeComp from "./calendarioReserva";

const ConsultarDisponibilidadReserva = ({ idalojamiento, precioPorNoche, idusuario ,cantHuespMax}) => {
  const [datos, setDatos] = useState({
    fechaInicio: "",
    fechaFin: "",
    cantHuespedes: 1,
  });

  const [error, setError] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [fechasOcupadas, setFechasOcupadas] = useState([]);

  const noches = calcularNoches(datos.fechaInicio, datos.fechaFin);
  const precioTotal = resultado === true ? noches * precioPorNoche : 0;

  useEffect(() => {
    async function cargarFechas() {
      try {
        const rangos = await reservasOcupadas(idalojamiento); 
        const fechas = obtenerFechasOcupadas(rangos);
        setFechasOcupadas(fechas);
      } catch (err) {
        console.error("Error al obtener reservas ocupadas", err);
      }
    }
    cargarFechas();
  }, [idalojamiento]);

const handleDateChange = (rango) => {
  const [inicio, fin] = rango;
  setDatos((prev) => ({
    ...prev,
    fechaInicio: inicio.toISOString().split("T")[0],
    fechaFin: fin.toISOString().split("T")[0],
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
    try {
      const response = await ConsultarDisponibilidad(datos, idalojamiento);
      setResultado(response);
      setError(null);
    } catch (error) {
      console.error("Error al consultar disponibilidad:", error);
      setError("No se pudo consultar la disponibilidad.");
      setResultado(null);
    }
  };

  return (
    <section className="reservar">
      <h3>
        Agrega las fechas para ver los precios
        {noches > 0 && (
          <p>
            Precio total ({noches} {noches === 1 ? "noche" : "noches"}):{" "}
            <strong>${precioTotal}</strong>
          </p>
        )}
      </h3>
      <div className="form">
        <div>
        <SearchField label="FECHAS">
       <DateRangeComp onChange={handleDateChange} fechasOcupadas={fechasOcupadas} />
        </SearchField>
        </div>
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
        <button onClick={handleConsulta}>Consultar Disponibilidad</button>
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
          usuarioid={idusuario}
        />
      )}

      {error && <p className="error">{error}</p>}
    </section>
  );
};

export default ConsultarDisponibilidadReserva;
