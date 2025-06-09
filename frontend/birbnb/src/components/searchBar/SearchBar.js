import SearchButton from './generic/SearchButton';
import SearchCheckboxes from './SearchCheckboxes';
import SearchFields from './SearchFields';
import './SearchBar.css';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const destino = e.target.elements.DESTINO.value;

    if (destino === '') {
      alert('Por favor complete ambos campos!');
    } else {
      // Redireccionar a la ruta "/alojamientos" con parámetros de búsqueda
      navigate(
        //`/alojamientosResults?ciudad=${encodeURIComponent(DESTINO)}&pais=${encodeURIComponent(pais)}`,
        `/alojamientosResults?ciudad=${encodeURIComponent(destino)}&pais=España`,
      );
    }
  };
  
  return (
    <section className="hero-search">
      <form className="compact-search-bar" onSubmit={handleSubmit}>
        <SearchFields />
        <SearchCheckboxes />
        <SearchButton />
      </form>
    </section>
  );
};

export default SearchBar;
