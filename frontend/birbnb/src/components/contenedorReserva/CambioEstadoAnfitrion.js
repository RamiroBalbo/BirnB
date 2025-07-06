import { useAuth } from '../Context/usuarioContext';
import Button from '@mui/material/Button';
import React from 'react';

const CambioEstadoAnfitrion = ({id, estadoDestino, onSubmit, estadoActual}) => {

  const {usuario} = useAuth();

  const handleSubmit = async() => {

    const data = {
      estado: estadoDestino,
      usuario: {
        idusuario: usuario.email,
        tipo: usuario.tipo,
      },
    };

    await onSubmit(id, data);
  }

  return (
      estadoActual === 'PENDIENTE' ?
      <div style={{ display: 'flex', justifyContent: 'end', gap: '10px' }}>
      </div>
  );
}


export default CambioEstadoAnfitrion;