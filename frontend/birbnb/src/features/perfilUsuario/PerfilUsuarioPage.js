import React from 'react';
import { useAuth } from '../../components/Context/usuarioContext';
import "./PerfilUsuarioPage.css"
import CardUsuario from '../../components/perfilUsuario/UsuarioCard';
import { Skeleton, Card, CardContent} from '@mui/material';


const PerfilUsuarioPage = () => {
  const {usuario, loading, error} = useAuth();

  if (loading) {
    return (
      <div className="perfil-container">
        <h1 className="perfil-titulo">Mi Perfil</h1>
        <Card sx={{ maxWidth: 400, margin: 'auto', mt: 2}}>
          <CardContent>
            <Skeleton variant="text" height={40} width="60%"/>
            <Skeleton variant="text" height={30} width="80"/>
            <Skeleton variant="text" height={30} width="70"/>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) return <p>{error}</p>

  return (
    <div className="perfil-container">
      <h1 className="perfil-titulo">Mi Perfil</h1>
      <CardUsuario usuario={usuario}/>
    </div>
  );
};
export default PerfilUsuarioPage;