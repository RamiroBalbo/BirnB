import ContenedoresDeAlojamientos from '../../components/contenedoresDeAlojamientos/ContenedoresDeAlojamientos';
import SearchBar from '../../components/searchBar/SearchBar'
import FormularioAlojamiento from '../../components/formularioAlojamiento/FormularioAlojamiento';

export const HomePage = () => (
    <>
        <main>
            <SearchBar/>
            <FormularioAlojamiento/>
            <ContenedoresDeAlojamientos/>
        </main>
    </>
);