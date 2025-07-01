import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAlojamientoById } from '../../services/alojamientoService'; // Ajusta la ruta según tu proyecto
import './AlojamientoPage.css';
import AlojamientoGaleria from "../../components/alojamiento/AlojamientoGaleria";
import AlojamientoInfo from "../../components/alojamiento/AlojamientoInfo";
import ReservarSection from "../../components/alojamiento/ReservarSection";
import { Skeleton } from '@mui/material';

const AlojamientoPage = () => {
  //TODO falta trear al usuario y pasalo como parametro a ReservarSection todavia no se como traerme el correo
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

    return (
      <main>
        {loading ? (
          <>
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '300px' }}>
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
            </div>
          </>
        ) : error ? (
          <p>{error}</p>
        ) : !alojamiento ? (
          <p>No se encontró el alojamiento.</p>
        ) : (
          <>
            <AlojamientoGaleria fotos={alojamiento.fotos} />
            <div className="container">
              <AlojamientoInfo alojamiento={alojamiento} />
              <ReservarSection alojamiento={alojamiento}  />
            </div>
          </>
        )}
      </main>
    )
}

export default AlojamientoPage;