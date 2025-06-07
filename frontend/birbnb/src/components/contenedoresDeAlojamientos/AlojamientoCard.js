

const AlojamientoCard = () => (
    <div className="alojamiento-card">
        <div className="alojamiento-img">
            <img
                src="https://a0.muscache.com/im/pictures/miso/Hosting-1196608995731661674/original/180e2358-2883-4f81-940c-11f941200e68.jpeg?im_w=1200"
                alt=""
            />
        </div>
        <div className="card-content">
            <h4>Propiedad del Momo</h4>
            <p>
                <span className="Precio">100</span>{" "}
                <span className="Moneda">USD</span> Precio por noche
            </p>
        </div>
    </div>
)

export default AlojamientoCard
