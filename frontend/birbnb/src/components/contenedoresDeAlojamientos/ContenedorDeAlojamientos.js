import AlojamientoCard from "./AlojamientoCard"
import ContenedorHeader from "./ContenedorHeader"


const ContenedorDeAlojamientos = () => (
    <>
        <ContenedorHeader/>
        <div className="cards">
            <AlojamientoCard />
            {/* n cards */}
        </div>
    </>
)

export default ContenedorDeAlojamientos
