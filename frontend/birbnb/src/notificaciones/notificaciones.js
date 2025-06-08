
import { BotonCard } from './boton-card';

import { CardNoti } from './cardNoti';

import './notificaciones.css';
export const Notificacion = () => {
  return (
    <>

      <div className="conteiner">
        <div className="contenedor-historial-reserva">
          <div className="titulo-reserva">
            <span>Mis Notificaciones</span>
            <div className="botones-noti">
              <BotonCard texto="Leidas"></BotonCard>
              <BotonCard texto="No leidas"></BotonCard>
            </div>
          </div>
          <CardNoti></CardNoti>
          <CardNoti></CardNoti>
          <CardNoti></CardNoti>
        </div>
      </div>
    </>
  );
};
