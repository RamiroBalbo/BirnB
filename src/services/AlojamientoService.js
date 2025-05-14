import { Alojamiento } from "../models/entidades/Alojamiento.js";
import { AlojamientoAlreadyExistsException, AlojamientoNotFoundException, AlojamientoQueryParamsInvalidException } from "../exceptions/AlojamientoException.js";
import mongoose from "mongoose"
import { CARACTERISTICAS_VALIDAS } from "../models/entidades/enums/Caracteristica.js"
import { AlojamientoAtributosNoValidosException } from "../exceptions/AlojamientoException.js";
import { MONEDAS } from "../models/entidades/enums/Moneda.js";

export class AlojamientoService {
  constructor(alojamientoRepositorio) {
    this.alojamientoRepositorio = alojamientoRepositorio;
  }

  async findAll(page = 1, limit = 10) {
    const result = await this.alojamientoRepositorio.findAll(
      parseInt(page),
      parseInt(limit)
    );

    return {
      ...result,
      items: result.items.map(alojamiento => this.toDTO(alojamiento))
    };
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
    const errores = this.validarAlojamiento(alojamientoData);
    const erroresCaracteristicas = this.validarCaracteristicas(alojamientoData.caracteristicas);
    errores.push(...erroresCaracteristicas);

    if (errores.length > 0) {
      throw new AlojamientoAtributosNoValidosException(errores);
    }
    const existe = await this.alojamientoRepositorio.findByName(alojamientoData.nombre);
    if (existe) {
      throw new AlojamientoAlreadyExistsException(`Ya existe un alojamiento con el nombre ${alojamientoData.nombre}`);
    }

    const alojamiento = new Alojamiento(alojamientoData);
    const alojamientoCreado = await this.alojamientoRepositorio.create(alojamiento);
    return this.toDTO(alojamientoCreado);
  }
  async findByCaracteristicas(caracteristicas, page = 1, limit = 10) {
    // Validar parámetros básicos
    if (!caracteristicas || (Array.isArray(caracteristicas) && caracteristicas.length === 0)) {
      throw new AlojamientoQueryParamsInvalidException('Debe proporcionar al menos una característica');
    }

    // Normalizar entrada a array y estandarizar formato (mayúsculas, trim)
    const caracteristicasArray = (Array.isArray(caracteristicas) ? caracteristicas : [caracteristicas])
      .map(c => c.trim().toUpperCase())
      .filter(c => c); // Elimina strings vacíos

    // Validar caracteristicas contra el enum
    const caracteristicasInvalidas = caracteristicasArray.filter(
      c => !Object.values(CARACTERISTICAS_VALIDAS).includes(c)
    );

    if (caracteristicasInvalidas.length > 0) {
      throw new AlojamientoQueryParamsInvalidException(
        `Características no válidas: ${caracteristicasInvalidas.join(', ')}. ` +
        `Valores permitidos: ${Object.values(CARACTERISTICAS_VALIDAS).join(', ')}`
      );
    }

    // Validar paginación
    page = Math.max(1, parseInt(page) || 1);
    limit = Math.min(100, Math.max(1, parseInt(limit) || 10));

    // Ejecutar consulta
    const result = await this.alojamientoRepositorio.findByCaracteristicas(
      [...new Set(caracteristicasArray)], // Elimina duplicados
      page,
      limit
    );

    if (result.items.length === 0) {
      throw new AlojamientoNotFoundException(
        `No se encontraron alojamientos con las características: ${caracteristicasArray.join(', ')}`
      );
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
    } else if (!MONEDAS.includes(alojamientoData.moneda)) {
      errores.push(
        `Moneda no válida: ${alojamientoData.moneda}. ` +
        `Valores permitidos: ${MONEDAS.join(', ')}`
      );
    }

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

    if (!alojamientoData.cantHuespedesMax || alojamientoData.cantHuespedesMax < 1) {
      errores.push('Debe permitir al menos 1 huésped');
    }

    if (!alojamientoData.direccion?.ciudad?.nombre?.trim()) {
      errores.push('El nombre de la ciudad es obligatorio');
    }

    if (!alojamientoData.direccion?.ciudad?.pais?.nombre?.trim()) {
      errores.push('El nombre del país es obligatorio');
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
  validarCaracteristicas(caracteristicas) {
    const errores = [];

    if (!Array.isArray(caracteristicas)) {
      errores.push('Las características deben ser un array');
      return errores;
    }

    caracteristicas.forEach(caracteristica => {
      if (!CARACTERISTICAS_VALIDAS.includes(caracteristica)) {
        errores.push(
          `Característica no válida: ${caracteristica}. ` +
          `Valores permitidos: ${CARACTERISTICAS_VALIDAS.join(', ')}`
        );
      }
    });

    return errores;
  }

  toDTO(alojamiento) {
    if (!alojamiento) return null;

    return {
      id: alojamiento._id?.toString() || alojamiento.id,
      nombre: alojamiento.nombre?.trim() || '',
      descripcion: alojamiento.descripcion?.trim() || '',
      precioPorNoche: Number(alojamiento.precioPorNoche) || 0,
      moneda: MONEDAS.includes(alojamiento.moneda?.toUpperCase())
        ? alojamiento.moneda.toUpperCase()
        : 'ARS', // Valor por defecto

      // Dirección con protección contra null/undefined
      direccion: {
        calle: alojamiento.direccion?.calle?.trim() || '',
        ciudad: {
          id: alojamiento.direccion?.ciudad?._id?.toString() || alojamiento.direccion?.ciudad?.id || null,
          nombre: alojamiento.direccion?.ciudad?.nombre?.trim() || '',
          pais: {
            id: alojamiento.direccion?.ciudad?.pais?._id?.toString() || alojamiento.direccion?.ciudad?.pais?.id || null,
            nombre: alojamiento.direccion?.ciudad?.pais?.nombre?.trim() || ''
          }
        },
        coordenadas: {
          lat: parseFloat(alojamiento.direccion?.lat) || 0,
          long: parseFloat(alojamiento.direccion?.long) || 0
        }
      },

      // Características normalizadas
      caracteristicas: (alojamiento.caracteristicas || [])
        .map(c => c?.trim().toUpperCase())
        .filter(c => c && Object.values(CARACTERISTICAS_VALIDAS).includes(c)),

      // Fotos con valores por defecto
      fotos: (alojamiento.fotos || []).map(foto => ({
        url: foto?.url?.trim() || '',
        descripcion: foto?.descripcion?.trim() || ''
      }))
    };
  }
}