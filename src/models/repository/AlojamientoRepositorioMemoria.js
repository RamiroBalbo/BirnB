export class AlojamientoRepositorioMemoria {
  constructor() {
    this.alojamientos = [];

    const alojamiento1 = {
      anfitrion: "Juan Pérez",
      nombre: "Casa de prueba",
      descripcion: "Una casa muy linda",
      precioPorNoche: 50,
      moneda: "USD",
      horarioCheckIn: "14:00",
      horarioCheckOut: "10:00",
      direccion: {
        ciudad: "Ciudad Ejemplo",
        pais: "País Ejemplo"
      },
      cantHuespedesMax: 4,
      caracteristicas: ["wifi", "piscina"],
      reservas: [],
      fotos: []
    };

    this.alojamientos.push(alojamiento1);
  }

  async findAll(pageNum, limitNum) {
    const offset = (pageNum - 1) * limitNum;
    const totalItems = this.alojamientos.length;
    const totalPages = Math.ceil(totalItems / limitNum);

    const items = this.alojamientos.slice(offset, offset + limitNum);

    return {
      page: pageNum,
      limit: limitNum,
      totalItems,
      totalPages,
      items
    };
  }
  async findByName(nombre) {
    return this.alojamientos.find(alojamiento => alojamiento.nombre === nombre);
  };

  async save(alojamiento) {
    this.alojamientos.push(alojamiento);
    return alojamiento;
  }
}
