import ContenedorDeAlojamientos from './ContenedorDeAlojamientos';
import './ContenedoresDeAlojamientos.css';

const ContenedoresDeAlojamientos = () => (
  <section className="alojamiento-containers">
    <ContenedorDeAlojamientos ciudad="Buenos Aires" pais="Argentina" />
    <ContenedorDeAlojamientos ciudad="MDQ" pais="Bolivia" />
  </section>
);

export default ContenedoresDeAlojamientos;
