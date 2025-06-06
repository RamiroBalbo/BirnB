import './Header.css'
import { UserMenu } from './UserMenu';
import { Link } from 'react-router-dom';


export const Header = () => (
    <header className="nav-container">
        <nav>
            <Link to="/">
                <button>
                    <img
                        className="logo"
                        src="logo-provisorio.png"
                        alt="Logo de Birbnb"
                    />
                </button>
            </Link>
            <UserMenu></UserMenu>
        </nav>
    </header>
);