import logo from './logo.svg';
import './App.css';
import { Header } from './headers/Header';

function App() {
  return (
    <>
    <Header></Header>
    <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Encuentra alojamientos únicos para tu próxima aventura</h1>
            <p>Descubre casas, departamentos y experiencias increíbles en todo el mundo.</p>

            <form className="search-bar" action="#" method="get">
              <fieldset className="search-section">
                <legend className="label">Lugar</legend>
                <div className="placeholder">Explorar destinos</div>
              </fieldset>

              <div className="divider"></div>

              <fieldset className="search-section">
                <legend className="label">Check-in</legend>
                <div className="placeholder">¿Cuándo?</div>
              </fieldset>

              <div className="divider"></div>

              <fieldset className="search-section">
                <legend className="label">Check-out</legend>
                <div className="placeholder">¿Cuándo?</div>
              </fieldset>

              <div className="divider"></div>

              <fieldset className="search-section">
                <legend className="label">Viajeros</legend>
                <div className="placeholder">¿Cuántos?</div>
              </fieldset>

              <button type="submit" className="search-button" aria-label="Buscar">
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