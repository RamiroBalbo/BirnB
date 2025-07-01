
import ReservaCard from "../../components/historialReservas/ReservaCard";
import "./HistorialReservasPage.css"





const HistorialReservasPage = () => {
  return (
    <div className="conteiner">
      <div className="contenedor-historial-reserva">
        <div className="titulo-reserva">
          <span>Mis Reservas</span>
        </div>
        <ReservaCard/>
        <ReservaCard/>
      </div>
    </div>
  );
};

export default HistorialReservasPage