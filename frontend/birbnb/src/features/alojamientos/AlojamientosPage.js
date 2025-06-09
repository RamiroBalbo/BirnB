import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAlojamientoById } from '../../services/alojamientoService'; // Ajusta la ruta según tu proyecto
import './AlojamientoPage.css';
import AlojamientoGaleria from "../../components/alojamiento/AlojamientoGaleria";
import AlojamientoInfo from "../../components/alojamiento/AlojamientoInfo";
import ReservarSection from "../../components/alojamiento/ReservarSection";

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
        <main>
            <AlojamientoGaleria fotos={alojamiento.fotos} ></AlojamientoGaleria>
            <div className="container">
                <AlojamientoInfo alojamiento={alojamiento}></AlojamientoInfo>
                <ReservarSection></ReservarSection>
            </div>
        </main>
    )
}

export default AlojamientoPage;