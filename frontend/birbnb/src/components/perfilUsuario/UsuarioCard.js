import "./UsuarioCard.css"

const CardUsuario = ({className=""}) => {
  
  const usuario = {
    nombre: 'nombre apellido',
    email: 'random@example.com',
    tipo: 'Huesped',
    imagen: "https://www.w3schools.com/howto/img_avatar.png"
  };

  return (
    <div className={`perfil-card ${className}`}>
      <img className="perfil-imagen" src={usuario.imagen} alt="Foto de perfil" />
      <div className="perfil-info">
        <p><strong>Nombre:</strong> {usuario.nombre}</p>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>Tipo de usuario:</strong> {usuario.tipo}</p>
      </div>
    </div>
  );
};

export default CardUsuario;