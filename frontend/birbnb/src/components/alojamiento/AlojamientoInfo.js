import CardUsuario from '../perfilUsuario/UsuarioCard';
import './AlojamientoInfo.css'
import UsuarioCard from '../perfilUsuario/UsuarioCard';

const AlojamientoInfo = () => (
  <section className="detalles">
    <div className="detalles-especificos">
      <h2>Casa de huéspedes entero en Sandy Bay, Australia</h2>
      <p>
        Cantidad de huespedes máxima: <span>3</span>
      </p>
      <p>
        Direccion: <span>Napoli-Italia</span>
      </p>
    </div>
    <h2>Anfitrión</h2>
    <UsuarioCard className="compacto"></UsuarioCard>
    <div className="descripcion">
      <h2>Descripción</h2>
      <p>
        Amplio, cómodo, luminoso y espacioso apartamento de 1 dormitorio con una
        decoración ecléctica con muebles modernos y antiguos. Grandes ventanales
        para aprovechar las increíbles vistas y el sol. Tranquilo y aislado,
        pero cerca de la acción. A solo 5 km del centro de la ciudad de Hobart y
        aún más cerca de Battery Point y Salamanca Place. A solo 1,5 km de la
        Universidad de Tasmania. Ideal para parejas o 3 personas que viajan
        juntas.
      </p>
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