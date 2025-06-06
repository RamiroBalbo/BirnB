import { Header } from "../components/header/Header";

export const HomePage = () => (
    <>
        <Header></Header>
        <main>
            <section className="hero-search">
                <form className="compact-search-bar">
                    <div className="search-grid">
                        <div className="search-field">
                            <label>DESTINO</label>
                            <input type="text" placeholder="¿A dónde vas?" />
                        </div>

                        <div className="search-field">
                            <label>FECHAS</label>
                            <input type="text" placeholder="dd/mm/aaaa – dd/mm/aaaa" />
                        </div>

                        <div className="search-field">
                            <label>HUÉSPEDES</label>
                            <input type="number" placeholder="¿Cuántos?" min="1" />
                        </div>

                        <div className="search-field">
                            <label>PRECIO</label>
                            <div className="price-input">
                                <input type="number" placeholder="Mín" min="0" />
                                <span>–</span>
                                <input type="number" placeholder="Máx" min="0" />
                            </div>
                        </div>
                    </div>

                    <div className="features-grid">
                        <div className="feature-checkbox">
                            <input type="checkbox" id="wifi" />
                            <label htmlFor="wifi">Wi-Fi</label>
                        </div>
                        <div className="feature-checkbox">
                            <input type="checkbox" id="pool" />
                            <label htmlFor="pool">Piscina</label>
                        </div>
                        <div className="feature-checkbox">
                            <input type="checkbox" id="pets" />
                            <label htmlFor="pets">Mascotas</label>
                        </div>
                        <div className="feature-checkbox">
                            <input type="checkbox" id="parking" />
                            <label htmlFor="parking">Estacionamiento</label>
                        </div>
                    </div>

                    <button type="submit" className="search-btn">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 32 32"
                            aria-hidden="true"
                            style={{
                                display: "block",
                                height: "16px",
                                width: "16px",
                                stroke: "currentcolor",
                                strokeWidth: 4,
                            }}
                        >
                            <path fill="none" d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9"></path>
                        </svg>
                        Buscar
                    </button>
                </form>
            </section>

            <section className="alojamiento-containers">
                <div>
                    <div className="alojamiento-container-header">
                        <h2>Alojamientos populares</h2>
                        <div className="carousel-container">
                            <button className="arrow">
                                <span>&#10094;</span>
                            </button>
                            <button className="arrow">
                                <span>&#10095;</span>
                            </button>
                        </div>
                    </div>

                    <div className="cards">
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

                        <div className="alojamiento-card">
                            <div className="alojamiento-img">
                                <img
                                    src="https://a0.muscache.com/im/pictures/miso/Hosting-1196608995731661674/original/180e2358-2883-4f81-940c-11f941200e68.jpeg?im_w=1200"
                                    alt=""
                                />
                            </div>
                            <div className="card-content">
                                <h4>Descripción</h4>
                                <p>
                                    <span className="Precio">100</span>{" "}
                                    <span className="Moneda">USD</span> Precio por noche
                                </p>
                            </div>
                        </div>

                        <div className="alojamiento-card">
                            <div className="alojamiento-img">
                                <img
                                    src="https://a0.muscache.com/im/pictures/miso/Hosting-1196608995731661674/original/180e2358-2883-4f81-940c-11f941200e68.jpeg?im_w=1200"
                                    alt=""
                                />
                            </div>
                            <div className="card-content">
                                <h4>Descripción</h4>
                                <p>
                                    <span className="Precio">Precio</span>{" "}
                                    <span className="Moneda">Moneda</span> Precio por noche
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Segundo conjunto de cards */}
                <div>
                    <div className="alojamiento-container-header">
                        <h2>Alojamientos populares</h2>
                        <div className="carousel-container">
                            <button className="arrow">
                                <span>&#10094;</span>
                            </button>
                            <button className="arrow">
                                <span>&#10095;</span>
                            </button>
                        </div>
                    </div>

                    <div className="cards">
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

                        <div className="alojamiento-card">
                            <div className="alojamiento-img">
                                <img
                                    src="https://a0.muscache.com/im/pictures/miso/Hosting-1196608995731661674/original/180e2358-2883-4f81-940c-11f941200e68.jpeg?im_w=1200"
                                    alt=""
                                />
                            </div>
                            <div className="card-content">
                                <h4>Descripción</h4>
                                <p>
                                    <span className="Precio">100</span>{" "}
                                    <span className="Moneda">USD</span> Precio por noche
                                </p>
                            </div>
                        </div>

                        <div className="alojamiento-card">
                            <div className="alojamiento-img">
                                <img
                                    src="https://a0.muscache.com/im/pictures/miso/Hosting-1196608995731661674/original/180e2358-2883-4f81-940c-11f941200e68.jpeg?im_w=1200"
                                    alt=""
                                />
                            </div>
                            <div className="card-content">
                                <h4>Descripción</h4>
                                <p>
                                    <span className="Precio">100</span>{" "}
                                    <span className="Moneda">USD</span> Precio por noche
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <footer>
            <section className="footer-content">
                <div>
                    <h3>Ayuda</h3>
                    <div>
                        <a href="#">Centro de ayuda</a>
                        <a href="#">Air Cover</a>
                        <a href="#">Lucha contra la discriminación</a>
                        <a href="#">Ayuda en caso de discapacidad</a>
                        <a href="#">Opciones de cancelación</a>
                        <a href="#">Problemas en tu barrio</a>
                    </div>
                </div>

                <div>
                    <h3>Cómo ser anfitrión</h3>
                    <div>
                        <a href="#">Poné tu Airbnb</a>
                        <a href="#">AirCover para anfitriones</a>
                        <a href="#">Recursos para anfitriones</a>
                        <a href="#">Foro de la comunidad</a>
                        <a href="#">Sé un anfitrión responsable</a>
                        <a href="#">Sumate a una clase gratuita sobre la actividad de los anfitriones</a>
                        <a href="#">Encontrá un coanfitrión</a>
                    </div>
                </div>

                <div>
                    <h3>Birbnb</h3>
                    <div>
                        <a href="#">Novedades de mayo 2025</a>
                        <a href="#">Noticias</a>
                        <a href="#">Funciones nuevas</a>
                        <a href="#">Empleo</a>
                        <a href="#">Inversionistas</a>
                        <a href="#">Estadías en Airbnb.org</a>
                    </div>
                </div>
            </section>

            <section className="footer-contact">
                <div>
                    <p>
                        © 2025 Airbnb, Inc. · <span>Privacidad</span> ·{" "}
                        <span>Términos</span> · <span>Mapa del sitio</span>
                    </p>
                </div>
                <div>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-facebook"
                        viewBox="0 0 16 16"
                    >
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                    </svg>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-twitter-x"
                        viewBox="0 0 16 16"
                    >
                        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
                    </svg>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-instagram"
                        viewBox="0 0 16 16"
                    >
                        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0z" />
                    </svg>
                </div>
            </section>
        </footer>
    </>
);
