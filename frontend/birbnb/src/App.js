import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <><header class="header">
      <a href="/" class="header__logo">
        <img src="https://www.airbnb.com.ar/favicon.ico" alt="Logo de Birbnb" />
        <span>Birbnb</span>
      </a>
      <aside class="header__user">
        <a href="#">Iniciar sesión</a>
        <a href="#">Registrarse</a>
      </aside>
    </header>
    
    <main>
        <section class="hero">
          <div class="hero-content">
            <h1>Encuentra alojamientos únicos para tu próxima aventura</h1>
            <p>Descubre casas, departamentos y experiencias increíbles en todo el mundo.</p>

            <form class="search-bar" action="#" method="get">
              <fieldset class="search-section">
                <legend class="label">Lugar</legend>
                <div class="placeholder">Explorar destinos</div>
              </fieldset>

              <div class="divider"></div>

              <fieldset class="search-section">
                <legend class="label">Check-in</legend>
                <div class="placeholder">¿Cuándo?</div>
              </fieldset>

              <div class="divider"></div>

              <fieldset class="search-section">
                <legend class="label">Check-out</legend>
                <div class="placeholder">¿Cuándo?</div>
              </fieldset>

              <div class="divider"></div>

              <fieldset class="search-section">
                <legend class="label">Viajeros</legend>
                <div class="placeholder">¿Cuántos?</div>
              </fieldset>

              <button type="submit" class="search-button" aria-label="Buscar">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path
                    d="M21 20l-5.586-5.586A7.963 7.963 0 0016 10a8 8 0 10-8 8 7.963 7.963 0 004.414-1.586L20 21zM4 10a6 6 0 1112 0 6 6 0 01-12 0z" />
                </svg>
              </button>

            </form>

          </div>
        </section>
      </main>

      <footer>
      </footer>
    </>
  );
}

export default App;