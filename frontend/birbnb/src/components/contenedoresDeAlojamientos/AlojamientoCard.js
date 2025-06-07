import './AlojamientoCard.css';

const AlojamientoCard = ({
  nombre,
  precioPorNoche,
  cantHuespedesMax,
  fotos = [] // Valor por defecto para evitar errores
}) => (
  <div className="alojamiento-card">
    <div className="card-content">
      <h4>{nombre}</h4>
      {fotos.length > 0 && (
        <img
          src={fotos[0].path}
          alt={fotos[0].descripcion}
          className="alojamiento-image"
        />
      )}
      <p>Precio por noche: ${precioPorNoche}</p>
      <p>Huéspedes máximos: {cantHuespedesMax}</p>
    </div>
  </div>
);

export default AlojamientoCard;