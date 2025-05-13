import { Alojamiento } from "../models/entidades/Alojamiento";
import {AlojamientoAlreadyExistsException, AlojamientoNotFoundException, AlojamientoQueryParamsInvalidException, AlojamientoValidationException} from "../exceptions/AlojamientoException.js";
import mongoose from "mongoose";

export class AlojamientoService {
  constructor(alojamientoRepositorio) {
    this.alojamientoRepositorio = alojamientoRepositorio;
  }

  async findAll() {
    const alojamientos = await this.alojamientoRepositorio.findAll();
    return alojamientos.map(alojamiento => this.toDTO(alojamiento));
  }

  async findByName(name) {
    const alojamiento = await this.alojamientoRepositorio.findByName(name);
    if (!alojamiento) {
      throw new AlojamientoNotFoundException(`Alojamiento con id ${name} no encontrado`);
    }
    return this.toDTO(alojamiento);
  }
  async findByRangoPrecio(min, max, page = 1, limit = 10) {
    // Validar parámetros
    if (isNaN(min) || isNaN(max)) {
        throw new AlojamientoQueryParamsInvalidException('Los valores de precio deben ser números');
    }
    
    if (min < 0 || max < 0) {
        throw new AlojamientoQueryParamsInvalidException('Los precios no pueden ser negativos');
    }
    
    if (min > max) {
        throw new AlojamientoQueryParamsInvalidException('El precio mínimo no puede ser mayor al máximo');
    }

    const result = await this.alojamientoRepositorio.findByRangoPrecio(
        parseFloat(min),
        parseFloat(max),
        parseInt(page),
        parseInt(limit)
    );

    if (result.items.length === 0) {
        throw new AlojamientoNotFoundException('No se encontraron alojamientos en el rango de precio especificado');
    }

    return {
        ...result,
        items: result.items.map(alojamiento => this.toDTO(alojamiento))
    };
}
async findByCantidadHuespedes(cantidad, page = 1, limit = 10) {
    // Validar parámetros
    if (isNaN(cantidad)) {
        throw new AlojamientoQueryParamsInvalidException('La cantidad de huéspedes debe ser un número');
    }
    
    if (cantidad < 1) {
        throw new AlojamientoQueryParamsInvalidException('La cantidad de huéspedes debe ser al menos 1');
    }

    const result = await this.alojamientoRepositorio.findByCantidadHuespedes(
        parseInt(cantidad),
        parseInt(page),
        parseInt(limit)
    );

    if (result.items.length === 0) {
        throw new AlojamientoNotFoundException('No se encontraron alojamientos con esa capacidad');
    }

    return {
        ...result,
        items: result.items.map(alojamiento => this.toDTO(alojamiento))
    };
}
  async create(alojamientoData) {
    // Validaciones completas
    const errores = this.validarAlojamiento(alojamientoData);
    if (errores.length > 0) {
      //throw new AlojamientoAtributosNoValidosException('Error de validación', errores);
    }

    // Verificar unicidad del nombre
    const existe = await this.alojamientoRepositorio.findByName(alojamientoData.nombre);
    if (existe) {
      throw new AlojamientoAlreadyExistsException(`Ya existe un alojamiento con el nombre ${alojamientoData.nombre}`);
    }

    // Crear instancia después de validar
    const alojamiento = new Alojamiento(alojamientoData);
    const alojamientoCreado = await this.alojamientoRepositorio.create(alojamiento);
    return this.toDTO(alojamientoCreado);
  }
  async findByCaracteristicas(caracteristicas, page = 1, limit = 10) {
    // Validar parámetros
    if (!caracteristicas || (Array.isArray(caracteristicas) && caracteristicas.length === 0)) {
        throw new AlojamientoQueryParamsInvalidException('Debe proporcionar al menos una característica');
    }

    // Convertir a array si es un string único
    const caracteristicasArray = Array.isArray(caracteristicas) 
        ? caracteristicas 
        : [caracteristicas];

    // Validar características permitidas
    const caracteristicasValidas = ['wifi', 'piscina', 'aire acondicionado', 'cocina', 'tv', 'estacionamiento', 'apto mascotas'];
    const caracteristicasInvalidas = caracteristicasArray.filter(c => !caracteristicasValidas.includes(c));
    
    if (caracteristicasInvalidas.length > 0) {
        throw new AlojamientoQueryParamsInvalidException(`Características no válidas: ${caracteristicasInvalidas.join(', ')}`);
    }

    const result = await this.alojamientoRepositorio.findByCaracteristicas(
        caracteristicasArray,
        parseInt(page),
        parseInt(limit)
    );

    if (result.items.length === 0) {
        throw new AlojamientoNotFoundException('No se encontraron alojamientos con las características especificadas');
    }

    return {
        ...result,
        items: result.items.map(alojamiento => this.toDTO(alojamiento))
    };
}
async findByUbicacion({ ciudadId, paisId }, page = 1, limit = 10) {
        if (!ciudadId && !paisId) {
            throw new AlojamientoQueryParamsInvalidException('Debe proporcionar ciudadId o paisId');
        }

        if (ciudadId && !mongoose.isValidObjectId(ciudadId)) {
            throw new AlojamientoQueryParamsInvalidException('ID de ciudad no válido');
        }
        if (paisId && !mongoose.isValidObjectId(paisId)) {
            throw new AlojamientoQueryParamsInvalidException('ID de país no válido');
        }

        const result = await this.alojamientoRepositorio.findByUbicacion(
            { ciudadId, paisId },
            parseInt(page),
            parseInt(limit)
        );

        if (result.items.length === 0) {
            throw new AlojamientoNotFoundException('No se encontraron alojamientos');
        }

        return {
            ...result,
            items: result.items.map(this.toDTO)
        };
    }

  validarAlojamiento(alojamientoData) {
    const errores = [];

    // Validaciones obligatorias
    if (!alojamientoData.nombre?.trim()) {
      errores.push('El nombre es obligatorio');
    }

    if (typeof alojamientoData.precioPorNoche !== 'number' || alojamientoData.precioPorNoche <= 0) {
      errores.push('El precio por noche debe ser un número positivo');
    }

    if (!alojamientoData.anfitrion) {
      errores.push('El anfitrión es obligatorio');
    }

    if (!alojamientoData.moneda) {
      errores.push('La moneda es obligatoria');
    } else if (!['USD', 'EUR', 'ARS'].includes(alojamientoData.moneda)) {
      errores.push('Moneda no válida. Debe ser USD, EUR o ARS');
    }

    // Validación de horarios
    if (!alojamientoData.horarioCheckIn || !this.validarFormatoHora(alojamientoData.horarioCheckIn)) {
      errores.push('Formato de hora de check-in inválido (HH:MM)');
    }

    if (!alojamientoData.horarioCheckOut || !this.validarFormatoHora(alojamientoData.horarioCheckOut)) {
      errores.push('Formato de hora de check-out inválido (HH:MM)');
    }

    if (alojamientoData.horarioCheckIn && alojamientoData.horarioCheckOut) {
      const checkIn = this.convertirHoraAMinutos(alojamientoData.horarioCheckIn);
      const checkOut = this.convertirHoraAMinutos(alojamientoData.horarioCheckOut);
      
      if (checkOut <= checkIn) {
        errores.push('El horario de check-out debe ser posterior al check-in');
      }
    }

    // Validación de capacidad
    if (!alojamientoData.cantHuespedesMax || alojamientoData.cantHuespedesMax < 1) {
      errores.push('Debe permitir al menos 1 huésped');
    }

    // Validación de dirección
    if (!alojamientoData.direccion?.ciudad?.trim()) {
      errores.push('La ciudad es obligatoria');
    }

    if (!alojamientoData.direccion?.pais?.trim()) {
      errores.push('El país es obligatorio');
    }

    return errores;
  }

  validarFormatoHora(hora) {
    return /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(hora);
  }

  convertirHoraAMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);
    return horas * 60 + minutos;
  }

  async delete(id) {
    const deleted = await this.alojamientoRepositorio.delete(id);
    if (!deleted) {
      throw new AlojamientoNotFoundException(`Alojamiento con id ${id} no encontrado`);
    }
    return deleted;
  }

  toDTO(alojamiento) {
        return {
            id: alojamiento._id,
            nombre: alojamiento.nombre,
            descripcion: alojamiento.descripcion,
            precioPorNoche: alojamiento.precioPorNoche,
            moneda: alojamiento.moneda,
            direccion: {
                calle: alojamiento.direccion?.calle,
                ciudad: {
                    id: alojamiento.direccion?.ciudad?._id,
                    nombre: alojamiento.direccion?.ciudad?.nombre,
                    pais: {
                        id: alojamiento.direccion?.ciudad?.pais?._id,
                        nombre: alojamiento.direccion?.ciudad?.pais?.nombre
                    }
                },
                coordenadas: {
                    lat: alojamiento.direccion?.lat,
                    long: alojamiento.direccion?.long
                }
            },
            caracteristicas: alojamiento.caracteristicas,
            fotos: alojamiento.fotos
        };
    }
}