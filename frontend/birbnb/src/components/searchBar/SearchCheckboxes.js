import Checkbox from "./generic/Checkbox"

const SearchCheckboxes = () => (
    <div className="features-grid">
        <Checkbox id="wifi" label="Wi-Fi" />
        <Checkbox id="pool" label="Piscina" />
        <Checkbox id="pets" label="Mascotas" />
        <Checkbox id="parking" label="Estacionamiento" />
    </div>
)

export default SearchCheckboxes;