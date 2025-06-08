import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAlojamientoById } from '../../services/alojamientoService'; // Ajusta la ruta según tu proyecto
import './AlojamientoPage.css';

const AlojamientoPage = () => {
    const { id } = useParams();
    const [alojamiento, setAlojamiento] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAlojamiento = async () => {
            try {
                const data = await getAlojamientoById(id);
                setAlojamiento(data);
            } catch (error) {
                console.error(error);
                setError('No se pudo cargar el alojamiento');
            } finally {
                setLoading(false);
            }
        };

        fetchAlojamiento();
    }, [id]);

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>{error}</p>;
    if (!alojamiento) return <p>No se encontró el alojamiento.</p>;

    return (
        <div className="alojamiento-page">
            <h1>{alojamiento.nombre}</h1>
            <div className="imagenes-container">
                {alojamiento.fotos.map((foto, index) => (
                    <img
                        key={index}
                        src={foto.path}
                        alt={foto.descripcion}
                        className="imagen-alojamiento"
                    />
                ))}
            </div>
            <p>Precio por noche: ${alojamiento.precioPorNoche}</p>
            <p>Huéspedes máximos: {alojamiento.cantHuespedesMax}</p>
            <p>Descripción: {alojamiento.descripcion}</p>
        </div>
        
    );
};

export default AlojamientoPage;