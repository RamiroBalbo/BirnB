import React from 'react';

import "./PerfilUsuarioPage.css"
import CardUsuario from '../../components/perfilUsuario/UsuarioCard';

const PerfilUsuarioPage = () => {
  return (
    <div className="perfil-container">
      <h1 className="perfil-titulo">Mi Perfil</h1>
      <CardUsuario></CardUsuario>
    </div>
  );
};
export default PerfilUsuarioPage;