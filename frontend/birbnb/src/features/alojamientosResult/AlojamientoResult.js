import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import ContenedorDeAlojamientos from '../../components/contenedoresDeAlojamientos/ContenedorDeAlojamientos';
import './AlojamientoResult.css';

export const AlojamientoResult = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const [currentPage, setCurrentPage] = useState(1);

  const ciudad = searchParams.get('ciudad');
  const pais = searchParams.get('pais');

  const handleNextPage = () => {
    setCurrentPage(prevPage => prevPage + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prevPage => prevPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="alojamiento-result-container">
      <div className="alojamientos-header">
        <h2 className="resultados-titulo">
          {ciudad ? `Alojamientos en ${ciudad}` : 'Todos nuestros alojamientos'}
          {pais && <span className="pais-subtitulo">, {pais}</span>}
        </h2>
        <p className="pagina-indicador">Página {currentPage}</p>
      </div>
      
      <div className="alojamientos-wrapper">
        <ContenedorDeAlojamientos ciudad={ciudad} pais={pais} page={currentPage} />
      </div>

      <div className="paginacion-controls">
        <button 
          className={`paginacion-btn prev-btn ${currentPage === 1 ? 'disabled' : ''}`} 
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          &larr; Anterior
        </button>
        <button className="paginacion-btn next-btn" onClick={handleNextPage}>
          Siguiente &rarr;
        </button>
      </div>
    </div>
  );
};

export default AlojamientoResult;