import "./UsuarioCard.css"
import { useContext } from "react";
import { UsuarioContext } from "../Context/usuarioContext";

const CardUsuario = ({className="", anfitrion}) => {
 const {usuario} = useContext(UsuarioContext);
  const foto = "https://www.w3schools.com/howto/img_avatar.png"

  return (
    <div className={`perfil-card ${className}`}>
      {/* TODO: quizas se podria asociar la clase Foto con Usuario*/}
      <img className="perfil-imagen" src={foto} alt="Foto de perfil" />
      <div className="perfil-info">
        <p><strong>{usuario.nombre}</strong> {anfitrion?.nombre}</p>
        <p><strong>{usuario.email}</strong> {anfitrion?.email}</p>
        <p><strong>{usuario.tipo}</strong> {anfitrion?.tipo}</p>
      </div>
    </div>
  );
};

export default CardUsuario;