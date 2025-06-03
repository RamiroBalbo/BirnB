import './header.css'
import logo from '../assets/logo.png'

export const Header = () => (
    <header className="header">
      <a href="/" className="header__logo">
        <img src= {logo} alt="Logo de Birbnb" />
        <span>Birbnb</span>
      </a>
      <aside className="header__user">
        <a href="#">Iniciar sesión</a>
        <a href="#">Registrarse</a>
      </aside>
    </header>
)