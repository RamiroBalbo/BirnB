export const UserMenu = () => (
  <div className="user-menu">
    <button id="toggle-menu">
      <span className="user-icon">M</span>
    </button>
    <div id="dropdown" className="dropdown hidden">
      <ul>
        <li><a href="index.html">Inicio</a></li>
        <li><a href="notificaciones/index.notificaciones.html">Notificaciones</a></li>
        <li><a href="index.historial-de-reservas.html">Mis reservas</a></li>
        <li><a href="#">Perfil</a></li>
        <li><a href="#">Cerrar sesión</a></li>
      </ul>
    </div>
  </div>
);
