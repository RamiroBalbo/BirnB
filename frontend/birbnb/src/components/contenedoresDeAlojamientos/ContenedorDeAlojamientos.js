import AlojamientoCard from './AlojamientoCard';
import ContenedorHeader from './ContenedorHeader';
import React, { useEffect, useState } from 'react';
import { getAlojamientosByMultipleFilters } from '../../services/alojamientoService';

const ContenedorDeAlojamientos = ({ ciudad, pais }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        setLoading(true);
        const filters = {
          pais: pais,
          ciudad: ciudad,
          min: 0,
          max: 100000,
          cantidad: 1,
          caracteristicas: [],
          page: 1,
          limit: 4,
        };

        const response = await getAlojamientosByMultipleFilters(filters);
        setAlojamientos(response.items || []); // Agregué || [] por si items es undefined
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlojamientos();
  }, []);

  if (loading) return <div>Cargando alojamientos...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <ContenedorHeader ciudad={ciudad} pais={pais} />
      <div className="cards">
        {alojamientos.map((alojamiento) => (
          <AlojamientoCard key={alojamiento._id} {...alojamiento} />
        ))}
      </div>
    </>
  );
};

export default ContenedorDeAlojamientos;
