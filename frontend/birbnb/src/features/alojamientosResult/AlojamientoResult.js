import { useLocation } from 'react-router-dom';
import ContenedorDeAlojamientos from '../../components/contenedoresDeAlojamientos/ContenedorDeAlojamientos';
export const AlojamientoResult = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const ciudad = searchParams.get('ciudad');
  const pais = searchParams.get('pais');

  // Usar ciudad y pais para hacer la búsqueda
  // ...
  return (
    <section className="hero-search">
      <h1>Resultados de Alojamientos</h1>
      <p>
        Aquí se mostrarán los resultados de los alojamientos basados en la
        búsqueda realizada.
      </p>
      {<ContenedorDeAlojamientos ciudad={ciudad} pais={pais} />}
    </section>
  );
};
export default AlojamientoResult;
