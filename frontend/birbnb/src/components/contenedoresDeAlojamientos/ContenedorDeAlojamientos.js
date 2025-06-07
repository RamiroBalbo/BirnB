import AlojamientoCard from './AlojamientoCard';
import ContenedorHeader from './ContenedorHeader';
import React, { useEffect, useState } from 'react';
import { getAlojamientosByMultipleFilters } from '../../services/alojamientoService';

const ContenedorDeAlojamientos = ({ ciudad, pais, precioMin, precioMax, cantidad, caracteristicas, page, limit }) => {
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
          min: precioMin || 0,
          max: precioMax || 1000000,
          cantidad: cantidad || 1,
          caracteristicas: caracteristicas || [],
          page: page || 1,
          limit: limit || 4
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
  }, [ciudad, pais, precioMin, precioMax, cantidad, caracteristicas, page, limit]);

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
