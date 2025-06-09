import SearchField from "./generic/SearchField"

const SearchFields = () => (
    <div className="search-grid">
        <SearchField label="DESTINO" placeholder="A dónde vas?" id="DESTINO"/>
        <SearchField label="FECHAS" placeholder="dd/mm/aaaa – dd/mm/aaaa?" id="FECHAS"/>
        <SearchField label="HUESPEDES" placeholder="¿Cuántos?" type="number" min="1" id="HUESPEDES"/>
        <SearchField label="PRECIO">
            <div className="price-input">
                <input type="number" placeholder="Mín" min="0" id="PRECIOMIN"/>
                <span>–</span>
                <input type="number" placeholder="Máx" min="0" id="PRECIOMAX"/>
            </div>
        </SearchField>
    </div>
)

export default SearchFields