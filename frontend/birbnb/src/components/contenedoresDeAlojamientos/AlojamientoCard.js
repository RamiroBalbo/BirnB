const AlojamientoCard = ({
  nombre,
  precioPorNoche,
  cantHuespedesMax,
  fotos,
}) => (
  <div className="alojamiento-card">
    <div className="card-content">
      <h4>{nombre}</h4>
      <img
        src={fotos}
        alt={'Imagen de ' + nombre}
        className="alojamiento-image"
      />
      <p>Precio por noche: ${precioPorNoche}</p>
      <p>Huéspedes máximos: {cantHuespedesMax}</p>
    </div>
  </div>
);

export default AlojamientoCard;
