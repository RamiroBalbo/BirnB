import AlojamientoCard from './AlojamientoCard';
import ContenedorHeader from './ContenedorHeader';
import React, { useEffect, useState } from 'react';
import { getAlojamientosByMultipleFilters } from '../../services/alojamientoService';
import stylesheet from './ContenedorDeAlojamientos.css';
import { set } from 'mongoose';

const ContenedorDeAlojamientos = ({ ciudad, pais, precioMin, precioMax, cantidad, caracteristicas, page, limit }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        await new Promise((resolve) => {setTimeout(resolve, 3000)});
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

  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <ContenedorHeader ciudad={ciudad} pais={pais} />
      <div className="cards">
        {loading ? (
          // Skeleton simple
          [1, 2, 3, 4].map((item) => (
            <div key={item} className="alojamiento-card skeleton">
              <div className="alojamiento-img skeleton-img"></div>
              <div className="card-content">
                <div className="skeleton-text"></div>
                <div className="skeleton-text"></div>
              </div>
            </div>
          ))
        ) : (
          alojamientos.map((alojamiento) => (
            <AlojamientoCard key={alojamiento._id} {...alojamiento} />
          ))
        )}
      </div>
    </>
  );
};

export default ContenedorDeAlojamientos;