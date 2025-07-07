import './navAnfitrion.css';

export const NavAnfitrion = ({ nombre }) => {
  return (
    <nav className="nav-anfitrion">
      <h1 className="titulo-bienvenida">
        👋 ¡¡Bienvenido, {nombre}! Lo estábamos esperando!!
      </h1>
    </nav>
  );
};