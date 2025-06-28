import { useState } from 'react';
import { Button, TextField } from '@mui/material';

const ReservaEstadoAccion = ({
  id,
  estadoDestino,
  onSubmit,
  textoBoton,
  usuarioId,
  requiereMotivo = false,
  textoSuccess,
  botonClassName,
}) => {
  const [motivo, setMotivo] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const handleSubmit = async () => {
    try {
      const data = {
        estado: estadoDestino,
        usuarioId,
      };
      if (requiereMotivo) {
        data.motivo = motivo;
      }
      await onSubmit(id, data);
      setMensaje(textoSuccess);
    } catch (error) {
      setMensaje(`Error: ${error.message}`);
    }
  };

  return (
    <div>
      {!mostrarFormulario ? (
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
      )}
    </div>
  );
};

export default ReservaEstadoAccion;
