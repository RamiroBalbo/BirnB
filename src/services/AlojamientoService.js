import { Alojamiento } from "../models/entidades/Alojamiento.js";
import {
  AlojamientoAlreadyExistsException,
  AlojamientoNotFoundException,
  AlojamientoQueryParamsInvalidException,
} from "../exceptions/AlojamientoException.js";
import { CARACTERISTICAS_VALIDAS } from "../models/entidades/enums/Caracteristica.js";
import { AlojamientoAtributosNoValidosException } from "../exceptions/AlojamientoException.js";
import { MONEDAS } from "../models/entidades/enums/Moneda.js";

export class AlojamientoService {
  constructor(alojamientoRepositorio) {
    this.alojamientoRepositorio = alojamientoRepositorio;
  }

  async create(alojamientoData) {
    const errores = this.validarAlojamiento(alojamientoData);
    if (errores.length > 0) {
      throw new AlojamientoAtributosNoValidosException(errores);
    }
    const existe = await this.alojamientoRepositorio.findByName(
      alojamientoData.nombre
    );
    if (existe) {
      throw new AlojamientoAlreadyExistsException(
        `Ya existe un alojamiento con el nombre ${alojamientoData.nombre}`
      );
    }
    const alojamiento = new Alojamiento(alojamientoData);
    const alojamientoCreado = await this.alojamientoRepositorio.create(
      alojamiento
    );
    return this.toDTO(alojamientoCreado);
  }

  async findAll(page = 1, limit = 10) {
    const result = await this.alojamientoRepositorio.findAll(
      parseInt(page),
      parseInt(limit)
    );

    return {
      ...result,
      items: result.items.map((alojamiento) => this.toDTO(alojamiento)),
    };
  }

  async findByName(name) {
    const alojamiento = await this.alojamientoRepositorio.findByName(name);
    if (!alojamiento) {
      throw new AlojamientoNotFoundException(
        `Alojamiento con id ${name} no encontrado`
      );
    }
    return this.toDTO(alojamiento);
  }

  async findByRangoPrecio(min, max, page = 1, limit = 10) {
    if (isNaN(min) || isNaN(max)) {
      throw new AlojamientoQueryParamsInvalidException(
        "Los valores de precio deben ser números"
      );
    }

    if (min < 0 || max < 0) {
      throw new AlojamientoQueryParamsInvalidException(
        "Los precios no pueden ser negativos"
      );
    }

    if (min > max) {
      throw new AlojamientoQueryParamsInvalidException(
        "El precio mínimo no puede ser mayor al máximo"
      );
    }

    const result = await this.alojamientoRepositorio.findByRangoPrecio(
      parseFloat(min),
      parseFloat(max),
      parseInt(page),
      parseInt(limit)
    );

    if (result.items.length === 0) {
      throw new AlojamientoNotFoundException(
        "No se encontraron alojamientos en el rango de precio especificado"
      );
    }

    return {
      ...result,
      items: result.items.map((alojamiento) => this.toDTO(alojamiento)),
    };
  }

  async findByCantidadHuespedes(cantidad, page = 1, limit = 10) {
    if (isNaN(cantidad)) {
      throw new AlojamientoQueryParamsInvalidException(
        "La cantidad de huéspedes debe ser un número"
      );
    }

    if (cantidad < 1) {
      throw new AlojamientoQueryParamsInvalidException(
        "La cantidad de huéspedes debe ser al menos 1"
      );
    }

    const result = await this.alojamientoRepositorio.findByCantidadHuespedes(
      parseInt(cantidad),
      parseInt(page),
      parseInt(limit)
    );

    if (result.items.length === 0) {
      throw new AlojamientoNotFoundException(
        "No se encontraron alojamientos con esa capacidad"
      );
    }

    return {
      ...result,
      items: result.items.map((alojamiento) => this.toDTO(alojamiento)),
    };
  }

  async findByCaracteristicas(caracteristicas, page = 1, limit = 10) {
    if (
      !caracteristicas ||
      (Array.isArray(caracteristicas) && caracteristicas.length === 0)
    ) {
      throw new AlojamientoQueryParamsInvalidException(
        "Debe proporcionar al menos una característica"
      );
    }

    const caracteristicasArray = (
      Array.isArray(caracteristicas) ? caracteristicas : [caracteristicas]
    )
      .map((c) => c.trim().toUpperCase())
      .filter((c) => c);

    const caracteristicasInvalidas = caracteristicasArray.filter(
      (c) => !Object.values(CARACTERISTICAS_VALIDAS).includes(c)
    );

    if (caracteristicasInvalidas.length > 0) {
      throw new AlojamientoQueryParamsInvalidException(
        `Características no válidas: ${caracteristicasInvalidas.join(", ")}. ` +
          `Valores permitidos: ${Object.values(CARACTERISTICAS_VALIDAS).join(
            ", "
          )}`
      );
    }

    const result = await this.alojamientoRepositorio.findByCaracteristicas(
      [...new Set(caracteristicasArray)],
      page,
      limit
    );

    if (result.items.length === 0) {
      throw new AlojamientoNotFoundException(
        `No se encontraron alojamientos con las características: ${caracteristicasArray.join(
          ", "
        )}`
      );
    }

    return {
      ...result,
      items: result.items.map((alojamiento) => this.toDTO(alojamiento)),
    };
  }

  async findByUbicacion(ciudad, pais, page = 1, limit = 10) {

  const result = await this.alojamientoRepositorio.findByUbicacion(
    ciudad, 
    pais,
    parseInt(page),
    parseInt(limit)
  );

  if (result.items.length === 0) {
    throw new AlojamientoNotFoundException("No se encontraron alojamientos");
  }

  return {
    ...result,
    items: result.items.map(this.toDTO),
  };
}

  async findByMultipleFilters(filters, page = 1, limit = 10) {
    if (isNaN(page) || isNaN(limit)) {
      throw new AlojamientoQueryParamsInvalidException(
        "Los parámetros de paginación deben ser números"
      );
    }
    
    if (page < 1 || limit < 1) {
      throw new AlojamientoQueryParamsInvalidException(
        "Los parámetros de paginación deben ser positivos"
      );
    }
    
    const result = await this.alojamientoRepositorio.findByMultipleFilters(
      filters,
      parseInt(page),
      parseInt(limit)
    );
    
    if (result.items.length === 0) {
      throw new AlojamientoNotFoundException(
        "No se encontraron alojamientos con los filtros especificados"
      );
    }
    
    return {
      ...result,
      items: result.items.map((alojamiento) => this.toDTO(alojamiento)),
    };
  }

  validarAlojamiento(alojamientoData) {
    const errores = [];

    if (!alojamientoData.nombre?.trim()) {
      errores.push("El nombre es obligatorio");
    }

    if (
      typeof alojamientoData.precioPorNoche !== "number" ||
      alojamientoData.precioPorNoche <= 0
    ) {
      errores.push("El precio por noche debe ser un número positivo");
    }

    if (!alojamientoData.anfitrion) {
      errores.push("El anfitrión es obligatorio");
    }

    if (!alojamientoData.moneda) {
      errores.push("La moneda es obligatoria");
    } else if (!MONEDAS.includes(alojamientoData.moneda)) {
      errores.push(
        `Moneda no válida: ${alojamientoData.moneda}. ` +
          `Valores permitidos: ${MONEDAS.join(", ")}`
      );
    }

    if (
      !alojamientoData.cantHuespedesMax ||
      alojamientoData.cantHuespedesMax < 1
    ) {
      errores.push("Debe permitir al menos 1 huésped");
    }

    if (!alojamientoData.direccion?.ciudad?.nombre?.trim()) {
      errores.push("El nombre de la ciudad es obligatorio");
    }

    if (!alojamientoData.direccion?.ciudad?.pais?.nombre?.trim()) {
      errores.push("El nombre del país es obligatorio");
    }

    return errores;
  }

  toDTO(alojamiento) {
    if (!alojamiento) return null;

    return {
      id: alojamiento._id?.toString() || alojamiento.id,
      nombre: alojamiento.nombre?.trim() || "",
      descripcion: alojamiento.descripcion?.trim() || "",
      precioPorNoche: Number(alojamiento.precioPorNoche) || 0,
      moneda: MONEDAS.includes(alojamiento.moneda?.toUpperCase())
        ? alojamiento.moneda.toUpperCase()
        : "PESO_ARG",
      cantHuespedesMax: alojamiento.cantHuespedesMax || 1,
      direccion: {
        calle: alojamiento.direccion?.calle?.trim() || "",
        ciudad: {
          id:
            alojamiento.direccion?.ciudad?._id?.toString() ||
            alojamiento.direccion?.ciudad?.id ||
            null,
          nombre: alojamiento.direccion?.ciudad?.nombre?.trim() || "",
          pais: {
            id:
              alojamiento.direccion?.ciudad?.pais?._id?.toString() ||
              alojamiento.direccion?.ciudad?.pais?.id ||
              null,
            nombre: alojamiento.direccion?.ciudad?.pais?.nombre?.trim() || "",
          },
        },
        coordenadas: {
          lat: parseFloat(alojamiento.direccion?.lat) || 0,
          long: parseFloat(alojamiento.direccion?.long) || 0,
        },
      },
      caracteristicas: (alojamiento.caracteristicas || [])
        .map((c) => c?.trim().toUpperCase())
        .filter((c) => c && Object.values(CARACTERISTICAS_VALIDAS).includes(c)),
      fotos: (alojamiento.fotos || []).map((foto) => ({
        url: foto?.url?.trim() || "",
        descripcion: foto?.descripcion?.trim() || "",
      })),
    };
  }
}