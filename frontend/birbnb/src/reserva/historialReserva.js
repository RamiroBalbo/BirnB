import "./historialReserva.css"
import "./card.css"
import { Card } from "./card";
export const HistorialReserva = () => {
  return (
    <div className="conteiner">
      <div className="contenedor-historial-reserva">
        <div className="titulo-reserva">
          <span>Mis Reservas</span>
        </div>
        <Card></Card>
        <Card></Card>
      </div>
    </div>
  );
};