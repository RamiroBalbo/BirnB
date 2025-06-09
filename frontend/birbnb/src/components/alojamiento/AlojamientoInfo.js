import CardUsuario from '../perfilUsuario/UsuarioCard';
import './AlojamientoInfo.css'
import UsuarioCard from '../perfilUsuario/UsuarioCard';

const AlojamientoInfo = ({alojamiento}) => (
  <section className="detalles">
    <div className="detalles-especificos">
      <h2>{alojamiento.nombre}</h2>
      <p>
        Cantidad de huespedes máxima: <span>{alojamiento.cantHuespedesMax}</span>
      </p>
      <p>
        Direccion: <span>{alojamiento.direccion.ciudad.nombre}</span> - <span>{alojamiento.direccion.calle}</span>
      </p>
    </div>
    <UsuarioCard className="compacto" anfitrion={alojamiento.anfitrion}/>
    <div className="descripcion">
      <h2>Descripción</h2>
      <p>{alojamiento.descripcion}</p>
    </div>
    <div className="container-categorias">
      <h2>¿Qué ofrece este lugar?</h2>
      <div className="categorias">
        <div>
          <p>Vista a la bahia</p>
        </div>
        <div>
          <p>Vistas de la ciudad y el horizonte</p>
        </div>
        <div>
          <p>Wifi</p>
        </div>
        <div>
          <p>Cocina</p>
        </div>
        <div>
          <p>Aire acondicionado central</p>
        </div>
      </div>
    </div>
  </section>
);

export default AlojamientoInfo