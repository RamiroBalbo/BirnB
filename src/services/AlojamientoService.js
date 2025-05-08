import { alojamientoAlreadyExistsException } from "../exceptions/alojamientoAlreadyExistsException.js";

export class AlojamientoService {
  constructor(AlojamientoRepositorioMemoria) {
    this.repositorio = AlojamientoRepositorioMemoria;
  }

  async getAll({ page = 1, limit = 10 }) {
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(Math.max(1, Number(limit)), 100);
    return await this.repositorio.findAll(pageNum, limitNum);
  }

  async create(alojamiento) {
    if (!alojamiento.nombre || !alojamiento.precioPorNoche) {
      throw new Error('Faltan datos obligatorios');
    }
    const existe = await this.repositorio.findByName(alojamiento.nombre);
    
    if (existe) {
      throw new alojamientoAlreadyExistsException(alojamiento.nombre);
    }

    const nuevoAlojamiento = {
      anfitrion: alojamiento.anfitrion,
      nombre: alojamiento.nombre,
      descripcion: alojamiento.descripcion,
      precioPorNoche: alojamiento.precioPorNoche,
      moneda: alojamiento.moneda,
      horarioCheckIn: alojamiento.horarioCheckIn,
      horarioCheckOut: alojamiento.horarioCheckOut,
      direccion: {
        ciudad: alojamiento.direccion.ciudad,
        pais: alojamiento.direccion.pais
      },
      cantHuespedesMax: alojamiento.cantHuespedesMax,
      caracteristicas: alojamiento.caracteristicas,
      reservas: [],
      fotos: []
    };

    return await this.repositorio.save(nuevoAlojamiento);
  }
}
