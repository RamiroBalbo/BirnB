import { useState } from 'react';
import { Button, TextField } from '@mui/material';
import { useAuth } from '../Context/usuarioContext';

const ReservaEstadoAccion = ({
  id,
  estadoDestino,
  onSubmit,
  textoBoton,
  requiereMotivo = false,
  botonClassName,
  estadoActual,
  fechaFin,
}) => {
  const [motivo, setMotivo] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [accionConfirmada, setAccionConfirmada] = useState(false);
  const { usuario } = useAuth();

  const esHuesped = usuario?.tipo === "HUESPED";

  // Huesped puede cancelar solo antes de que finalice
  const puedeHuespedCancelar =
    (estadoActual === 'CONFIRMADA' || estadoActual === 'PENDIENTE') &&
    new Date(fechaFin) > new Date();

  // Anfitrión puede confirmar o rechazar mientras esté pendiente o cancelada
  const puedeAnfitrionModificar =
    (estadoActual === 'PENDIENTE' || estadoActual === 'CANCELADA');

  const mostrarAccion =
    (esHuesped && estadoDestino === 'CANCELADA' && puedeHuespedCancelar) ||
    (!esHuesped && ['CONFIRMADA', 'RECHAZADA'].includes(estadoDestino) && puedeAnfitrionModificar);

  // Mensajes personalizados según la acción
  const mensajesExito = {
    CANCELADA: '¡Reserva cancelada con éxito! ✅',
    CONFIRMADA: '¡Reserva confirmada con éxito! ✅',
    RECHAZADA: '¡Reserva rechazada con éxito! ❌',
  };

  const handleSubmit = async () => {
    try {
      const data = {
        estado: estadoDestino,
        usuario: {
          idusuario: usuario.email,
          tipo: usuario.tipo,
        },
      };
      if (requiereMotivo) {
        data.motivo = motivo;
      }
      await onSubmit(id, data);
      setMensaje(mensajesExito[estadoDestino] || '¡Acción completada! ✅');
      setAccionConfirmada(true);
    } catch (error) {
      setMensaje('❌ Ocurrió un error al procesar la acción.');
    }
  };

  return (
    <div>
      {mostrarAccion && !accionConfirmada ? (
        !mostrarFormulario ? (
          <Button
            className={botonClassName}
            variant="contained"
            onClick={() => setMostrarFormulario(true)}
          >
            {textoBoton}
          </Button>
        ) : (
          <>
            {requiereMotivo && (
              <TextField
                fullWidth
                label="Motivo"
                multiline
                rows={2}
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                sx={{ marginBottom: 2 }}
              />
            )}
            <Button
              className={botonClassName}
              variant="contained"
              onClick={handleSubmit}
            >
              Confirmar
            </Button>
          </>
        )
      ) : (
        mensaje && <p>{mensaje}</p>
      )}
    </div>
  );
};

export default ReservaEstadoAccion;