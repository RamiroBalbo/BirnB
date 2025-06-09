import SearchField from "../searchBar/generic/SearchField"
import './ReservarSection.css'

const ReservarSection = () => (
    <section class="reservar">
        <h3>Agregá las fechas para ver los precios</h3>
        <div class="form">
            <SearchField label="FECHAS">
                <div className="date-input">
                    <input type="date" name="fechaEntrada"/>
                    <input type="date" name="fechaSalida"/>
                </div>
            </SearchField>
            <SearchField label="HUÉSPEDES" placeholder="¿Cuántos?" type="number" min="1" />
        </div>
        <button>Consultar Disponibilidad</button>
    </section>
)

export default ReservarSection