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
      <div className="container-caracteristicas">
          <h2>¿Qué ofrece este lugar?</h2>
          <div className="caracteristicas">
              {alojamiento.caracteristicas.map((categoria, index) => (
                  <div key={index}>
                      <p>{categoria}</p>
                  </div>
              ))}
          </div>
      </div>
  </section>
);

export default AlojamientoInfo
