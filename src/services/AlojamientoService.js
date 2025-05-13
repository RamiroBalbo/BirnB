import { Alojamiento } from "../models/entidades/Alojamiento";
import {AlojamientoNotFoundException} from "../exceptions/AlojamientoException.js";

export class AlojamientoService {
  constructor(alojamientoRepositorio) {
    this.alojamientoRepositorio = alojamientoRepositorio;
  }

  async findAll() {
    const alojamientos = await this.alojamientoRepositorio.findAll();
    return alojamientos.map(alojamiento => this.toDTO(alojamiento));
  }

  async findById(id) {
    const alojamiento = await this.alojamientoRepositorio.findById(id);
    if (!alojamiento) {
      throw new AlojamientoNotFoundException(`Alojamiento con id ${id} no encontrado`);
    }
    return this.toDTO(alojamiento);
  }
  async findByRangoPrecio(min, max) {
    const alojamientos = await this.alojamientoRepositorio.findByRangoPrecio(min, max);
    if (alojamientos.length === 0) {
      throw new AlojamientoNotFoundException('No se encontraron alojamientos en el rango de precio especificado');
    }
    return alojamientos.map(alojamiento => this.toDTO(alojamiento));
  }

  async create(alojamientoData) {
    // Validaciones completas
    const errores = this.validarAlojamiento(alojamientoData);
    if (errores.length > 0) {
      throw new ValidationError('Error de validación', errores);
    }

    // Verificar unicidad del nombre
    const existe = await this.alojamientoRepositorio.findByName(alojamientoData.nombre);
    if (existe) {
      throw new ConflictError(`Ya existe un alojamiento con el nombre ${alojamientoData.nombre}`);
    }

    // Verificar que el anfitrión existe
    const anfitrion = await this.usuarioRepository.findById(alojamientoData.anfitrion);
    if (!anfitrion) {
      throw new AlojamientoNotFoundException(`El anfitrión con id ${alojamientoData.anfitrion} no existe`);
    }

    // Crear instancia después de validar
    const alojamiento = new Alojamiento(alojamientoData);
    const alojamientoCreado = await this.alojamientoRepositorio.create(alojamiento);
    return this.toDTO(alojamientoCreado);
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
      id: alojamiento._id || alojamiento.id,
      nombre: alojamiento.nombre,
      descripcion: alojamiento.descripcion,
      precioPorNoche: alojamiento.precioPorNoche,
      moneda: alojamiento.moneda,
      horarioCheckIn: alojamiento.horarioCheckIn,
      horarioCheckOut: alojamiento.horarioCheckOut,
      direccion: alojamiento.direccion,
      cantHuespedesMax: alojamiento.cantHuespedesMax,
      caracteristicas: alojamiento.caracteristicas || [],
      fotos: alojamiento.fotos || [],
      anfitrionId: alojamiento.anfitrion
    };
  }
}