const ContenedorHeader = ({ ciudad, pais }) => (
  <div className="alojamiento-container-header">
    <h2>
      {ciudad && pais ? (
        <>Alojamientos en {ciudad}, {pais}</>
      ) : (
        <>Resultados de búsqueda</>
      )}
    </h2>
    <div className="carousel-container">
      <button className="arrow">
        <span>&#10094;</span>
      </button>
      <button className="arrow">
        <span>&#10095;</span>
      </button>
    </div>
  </div>
);

export default ContenedorHeader;
