import './header.css'

export const Header = () => (
    <header className="header">
      <a href="/" className="header__logo">
        <img src="https://www.airbnb.com.ar/favicon.ico" alt="Logo de Birbnb" />
        <span>Birbnb</span>
      </a>
      <aside className="header__user">
        <a href="#">Iniciar sesión</a>
        <a href="#">Registrarse</a>
      </aside>
    </header>
)