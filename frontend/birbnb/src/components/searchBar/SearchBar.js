import SearchButton from './generic/SearchButton';
import SearchCheckboxes from './SearchCheckboxes';
import SearchFields from './SearchFields';
import './SearchBar.css';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const cantidadHuespedes = e.target.elements.HUESPEDES.value;
    const precioMin = e.target.elements.PRECIOMIN.value;
    const precioMax = e.target.elements.PRECIOMAX.value;

    const wifi = e.target.elements.wifi.checked;
    const pets = e.target.elements.pets.checked;
    const pool = e.target.elements.pool.checked;
    const parking = e.target.elements.parking.checked;

    const destino = e.target.elements.DESTINO.value; // "Buenos Aires, Argentina"
    const ciudadYPais = destino.split(',');
    const ciudad = ciudadYPais[0] ? ciudadYPais[0].trim() : '';
    const pais = ciudadYPais[1] ? ciudadYPais[1].trim() : '';

    const fechaEntrada = e.target.elements.fechaEntrada.value;
    const fechaSalida = e.target.elements.fechaSalida.value;

    // Construir la lista de características seleccionadas
    const caracteristicas = [];
    if (wifi) caracteristicas.push('WIFI');
    if (pets) caracteristicas.push('MASCOTAS_PERMITIDAS');
    if (pool) caracteristicas.push('PISCINA');
    if (parking) caracteristicas.push('ESTACIONAMIENTO');

    const queryParams = new URLSearchParams();

    // Filtros opcionales
    if (precioMin !== '') queryParams.append('min', precioMin);
    if (precioMax !== '') queryParams.append('max', precioMax);
    if (cantidadHuespedes !== '') queryParams.append('cantidad', cantidadHuespedes);
    if (caracteristicas.length > 0) queryParams.append('caracteristicas', caracteristicas.join(','));
    if (ciudad !== '') queryParams.append('ciudad', ciudad);
    if (pais !== '') queryParams.append('pais', pais);

    if (fechaEntrada && fechaSalida) {
      queryParams.append('rangoFechas', `${fechaEntrada},${fechaSalida}`);
    }

    // Si no se ingresó ningún filtro, alertar
    if (
      ciudad === '' &&
      pais === '' &&
      cantidadHuespedes === '' &&
      precioMin === '' &&
      precioMax === '' &&
      caracteristicas.length === 0 &&
      (!fechaEntrada || !fechaSalida)
    ) {
      alert('Por favor complete algún campo');
    } else {
      // Redirigir a la URL de resultados con los parámetros
      navigate(`/app/alojamientosResults?${queryParams.toString()}`);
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
