import './header.css';
import logo from '../assets/logo.png';

export const Header = () => (
  <header className="header">
    <a href="/" className="header__logo">
      <img src={logo} alt="Logo de Birbnb" />
      <span>Birbnb</span>
    </a>
    <aside className="header__user">
      <a href="#">Iniciar sesión</a>
      <a href="#">Registrarse</a>
    </aside>
  </header>
);

export const Header2 = () => (
  <header className="header">
    <nav>
      <a href="index.html">
        <button>
          <img class="logo" src="logo-provisorio.png" alt="Logo de Birbnb" />
        </button>
      </a>
      <div class="user-menu">
        <button id="toggle-menu">
          <span class="user-icon">M</span>
        </button>
        <div id="dropdown" class="dropdown hidden">
          <ul>
            <li>
              <a href="index.html">Inicio</a>
            </li>
            <li>
              <a href="notificaciones/index.notificaciones.html">
                Notificaciones
              </a>
            </li>
            <li>
              <a href="index.historial-de-reservas.html">Mis reservas</a>
            </li>
            <li>
              <a href="#">Perfil</a>
            </li>
            <li>
              <a href="#">Cerrar sesión</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
);
