import SearchField from "./generic/SearchField"

const SearchFields = () => (
    <div className="search-grid">
        <SearchField label="DESTINO" placeholder="A dónde vas?" />
        <SearchField label="FECHAS" placeholder="dd/mm/aaaa – dd/mm/aaaa?" />
        <SearchField label="HUÉSPEDES" placeholder="¿Cuántos?" type="number" min="1" />
        <SearchField label="PRECIO">
            <div className="price-input">
                <input type="number" placeholder="Mín" min="0" />
                <span>–</span>
                <input type="number" placeholder="Máx" min="0" />
            </div>
        </SearchField>
    </div>
)

export default SearchFields