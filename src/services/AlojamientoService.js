import { Alojamiento } from "../models/entidades/Alojamiento.js";
export class AlojamientoService {
    constructor(AlojamientoRepositorio) {
        this.AlojamientoRepositorio = AlojamientoRepositorio;
    }

    findByNombre(nombre) {
        const alojamiento = this.AlojamientoRepositorio.findByNombre(nombre);
        return alojamiento ? this.toDTO(alojamiento) : null;
    }

    toDTO(alojamiento) {
        return {
                anfitrion: alojamiento.anfitrion,
                nombre: alojamiento.nombre,
                descripcion: alojamiento.descripcion,
                precioPorNoche: alojamiento.precioPorNoche,
                moneda: alojamiento.moneda,
                horarioCheckIn: alojamiento.horarioCheckIn,
                horarioCheckOut: alojamiento.horarioCheckOut,
                direccion: alojamiento.direccion,
                cantHuespedesMax: alojamiento.cantHuespedesMax,
                caracteristicas: alojamiento.caracteristicas,
                reservas: alojamiento.reservas,
                fotos: alojamiento.fotos
        };
    } 
}