import AlojamientoCard from './AlojamientoCard';
import ContenedorHeader from './ContenedorHeader';
import React, { useEffect, useState } from 'react';
import { getAlojamientosByMultipleFilters } from '../../services/alojamientoService';
import './ContenedorDeAlojamientos.css';

const ContenedorDeAlojamientos = ({ ciudad, pais, precioMin, precioMax, cantidad, caracteristicas, rangoFechas, page, limit }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        await new Promise((resolve) => { setTimeout(resolve, 1000) });
        const normalizeNumber = (val, defaultValue) =>
          val === undefined || val === null || val === '' ? defaultValue : Number(val);

        const filters = {
          pais: pais || undefined,
          ciudad: ciudad || undefined,
          min: normalizeNumber(precioMin, 0),
          max: normalizeNumber(precioMax, 1000000),
          cantidad: normalizeNumber(cantidad, 1),
          caracteristicas: caracteristicas && caracteristicas.length > 0 ? caracteristicas : undefined,
          rangoFechas: rangoFechas || undefined,
          page: normalizeNumber(page, 1),
          limit: normalizeNumber(limit, 4),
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
  }, [ciudad, pais, precioMin, precioMax, cantidad, caracteristicas, rangoFechas, page, limit]);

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
            <AlojamientoCard key={alojamiento.id} {...alojamiento} />
          ))
        )}
      </div>
    </>
  );
};

export default ContenedorDeAlojamientos;