import { useNavigate } from 'react-router-dom';
import { convertirseEnAnfitrion } from "../../services/usuarioService";
import { useState } from 'react';
import { useAuth } from '../Context/usuarioContext';

export const SerAnfitrionButton = () => {
    const [error, setError] = useState(false)
    const navigate = useNavigate();
    const { usuario, login } = useAuth();
    const [mostrarModal, setMostrarModal] = useState(false)

    const abrirModal = () => setMostrarModal(true)
    const cerrarModal = () => setMostrarModal(false)
 
    const confirmar = async () => {
        try {
            const nuevoUsuario = await convertirseEnAnfitrion(usuario.email)

            const usuarioActualizado = {
                ...usuario,
                tipo: nuevoUsuario.tipo
            }

            localStorage.setItem('usuario', JSON.stringify(usuarioActualizado))
            login(usuarioActualizado);

            navigate('app/anfitrion');
        } catch (error) {
            setError("Hubo un error en intentar convertirse en anfitrión")
        } finally {
            cerrarModal()
        }
    }

    return (
        <>
            <button className="anfitrion-button" onClick={abrirModal}><strong>Convertite en anfitrión</strong></button>

            {mostrarModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <strong><h2>¿Queres convertirte en anfitrión?</h2></strong>
                        <p></p>
                        <p>Beneficios: -Publicar tus propios alojamientos
                                       -Administrar las reservas de dichos alojamientos
                                       -Descuentos en posteriores actualizaciones
                        </p>
                        <div className="modal-botones">
                            <button className="anfitrion-button" onClick={confirmar}>Sí, continuar</button>
                            <button className="anfitrion-button" onClick={cerrarModal}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default SerAnfitrionButton;