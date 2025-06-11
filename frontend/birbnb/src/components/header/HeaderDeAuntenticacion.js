import './Header.css'
import { Link } from 'react-router-dom'

export const Header = () => (
    <header className="nav-container">
        <nav>
            <Link to="/home-no-autenticado" className ='header_logo'>
                <img
                    className="logo"
                    src="logo-provisorio.png"
                    alt="Logo de Birbnb"
                />
                <span className="logo-text">Birbnb</span>
            </Link>
        </nav>
    </header>
)