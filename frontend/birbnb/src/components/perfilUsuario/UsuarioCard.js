import "./UsuarioCard.css"

const CardUsuario = ({imagen, nombre, email, rol, className=""}) => {

  return (
    <div className={`perfil-card ${className}`}>
      <img className="perfil-imagen" src={imagen} alt="Foto de perfil" />
      <div className="perfil-info">
        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Tipo de usuario:</strong> {rol}</p>
      </div>
    </div>
  );
};

export default CardUsuario;