import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import ContenedorDeAlojamientos from '../../components/contenedoresDeAlojamientos/ContenedorDeAlojamientos';
import './AlojamientoResult.css';

export const AlojamientoResult = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const [currentPage, setCurrentPage] = useState(1);


  // Recuperar todos los parámetros del query (NUEVO)
  const ciudad = searchParams.get('ciudad') || '';                
  const pais = searchParams.get('pais') || '';                  
  const min = searchParams.get('min') || '';                        
  const max = searchParams.get('max') || '';                      
  const cantidad = searchParams.get('cantidad') || '';              
  const caracteristicas = searchParams.get('caracteristicas') || '';

  const rangoFechas = searchParams.get('rangoFechas') || '';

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
      <div className="alojamientos-wrapper">
        <ContenedorDeAlojamientos
          ciudad={ciudad}
          pais={pais}
          precioMin={min}
          precioMax={max}
          cantidad={cantidad}
          caracteristicas={caracteristicas}
          rangoFechas={rangoFechas}
          page={currentPage}
        />
      </div>
      <div className="paginacion-container">
        <div className="paginacion-controls">
          <button
            className={`paginacion-btn prev-btn ${currentPage === 1 ? 'disabled' : ''}`}
            onClick={handlePrevPage}
            disabled={currentPage === 1}
          >
            &larr; Anterior
          </button>

          <div className="pagina-indicador">
            Página {currentPage}
          </div>

          <button className="paginacion-btn next-btn" onClick={handleNextPage}>
            Siguiente &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlojamientoResult;