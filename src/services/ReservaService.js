import { Reserva } from "./../models/entidades/Reserva.js";
import { CambioEstadoReserva } from "../models/entidades/CambioEstadoReserva.js";
import reservaSchema from "../schemas/reservaSchema.js";
import { idSchema } from "../schemas/idSchema.js";
import { factoryNotificacion } from "../models/entidades/factories/FactoryNotificacion.js";
import { paginacionSchema } from "../schemas/paginacionSchema.js";
import validarCambioEstado from "../schemas/cambioEstadoSchema.js";
import { EstadoReserva } from "../models/entidades/enums/EstadoReserva.js";
import { Alojamiento } from "../models/entidades/Alojamiento.js";
import { sePuedeCancelar } from "../utils/sePuedeCancelar.js";
import { parseZodIssues} from "../utils/parseZodIssues.js"
import {NotFoundException , ConflictException, ValidationException} from "../exceptions/ErroresComunes.js"

export class ReservaService {
  constructor(
    reservaRepo,
    alojamientoRepository,
    usuarioRepository,
    notificacionRepository
  ) {
    this.reservaRepository = reservaRepo;
    this.alojamientoRepository = alojamientoRepository;
    this.usuarioRepository = usuarioRepository;
    this.notificacionRepository = notificacionRepository;
  }

  async create(reserva) {
    const resultBody = reservaSchema.safeParse(reserva);

    if (!resultBody.success) {
      const mensajeError = parseZodIssues(resultBody.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`); 
    }
    const {
      huespedReservador: { idhuespedReservador },
      alojamiento: { idalojamiento },
      cantHuespedes,
      rangoFechas,
      precioPorNoche,
      fechaAlta,
      estado,
    } = reserva;
    const rango = {
      fechaInicio: new Date(rangoFechas.fechaInicio),
      fechaFin: new Date(rangoFechas.fechaFin),
    };
    //TODO delegar a Service 
    const aloja = await this.alojamientoRepository.findByName(idalojamiento);
    
    if (!aloja) {
      throw new NotFoundException(
        `alojamiento con el nombre ${idalojamiento} no encontrado `
      );
    }
    //TODO no se tiene que instanciar un alojamiento
    const alojamiento = new Alojamiento(aloja);

    if (!alojamiento.estasDisponibleEn(rango)) {
      throw new ConflictException(
        `El alojamiento ${idalojamiento}} No esta disponible en las fechas seleccionadas`
      );
    }
    if (!alojamiento.puedenAlojarse(cantHuespedes)) {
      throw new ConflictException(
        `El alojamiento no admite esa cantidad de huéspedes , cantidadHuespedesPermitidos ${alojamiento.cantHuespedesMax}`
      );
    }
    //TODO delegar a Service
    const huespedReservador = await this.usuarioRepository.findEmail(
      idhuespedReservador
    );
    if (!huespedReservador) {
      throw new NotFoundException(
        `el Email ${idhuespedReservador} no se encuentra registrado`
      );
    }

    const ReservaEntidad = new Reserva({
      huespedReservador: huespedReservador._id,
      cantHuespedes: cantHuespedes,
      alojamiento: aloja._id,
      rangoFechas: rango,
      estado,
      fechaAlta: new Date(fechaAlta),
      precioPorNoche,
    });

    const nuevaReserva = await this.reservaRepository.save(ReservaEntidad);
    if (!nuevaReserva) {
      throw new ConflictException("No se pudo crear la reserva"); 
    }

    const notificacion = factoryNotificacion.crearReserva(nuevaReserva);
    //TODO delegar a Service
    const notifiacionActualizada = await this.notificacionRepository.save(
      notificacion
    );

    if (!notifiacionActualizada) {
      throw new ConflictException("No se pudo actualizar la notificacion");
    }

    return this.toDTO(nuevaReserva);
  }

  async post(idReserva, cambioEstadoReserva) {
    const resultUserId = idSchema.safeParse(idReserva);

    if (!resultUserId.success) {
      const mensajeError = parseZodIssues(resultUserId.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`); 
    }

    const reservaPlano = await this.reservaRepository.findById(idReserva);

    if (!reservaPlano) {
      throw new NotFoundException(
        `Reserva no encontrada: ${JSON.stringify(reserva)}`
      );
    }

    //TODO no se debe instanciar una reserva
    const reserva = new Reserva(reservaPlano);

    const { fecha, estado, motivo, usuario } = cambioEstadoReserva;

    const resultBody = validarCambioEstado.safeParse(cambioEstadoReserva);
    if (!resultBody.success) {
      const mensajeError = parseZodIssues(resultBody.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`); 
    }
    if (reserva.huespedReservador.email != usuario.email) {
      throw new ConflictException(
        `Solo el huesped reservador ${reserva.huespedReservador.nombre}  puede cancelar la reserva`
      );
    }

    if (!sePuedeCancelar(reserva)) {
      throw new ConflictException(
        `No se puede cancelar la reserva , la reserva con fecha ${reserva.rangoFechas.fechaInicio} ya ah comenzado `
      ); 
    }

    if (reserva.estado === estado) {
      throw new ConflictException(`La reserva ya fue ${estado}`); 
    }
    //TODO persistir el cambio de estado
    const cambioEstado = new CambioEstadoReserva({
      fecha,
      estado,
      reserva,
      usuario,
      motivo,
    });

    if (estado === EstadoReserva.CONFIRMADA) {
      const notificacionConfirmada =
        factoryNotificacion.confirmarReserva(reserva);
      await this.notificacionRepository.save(notificacionConfirmada);
    }

    if (estado === EstadoReserva.CANCELADA) {
      const notificacionCancelada = factoryNotificacion.cancelarReserva(
        reserva,
        motivo
      );
      await this.notificacionRepository.save(notificacionCancelada);
    }

    if (estado === EstadoReserva.RECHAZADA) {
      const notificacionRechazada = factoryNotificacion.rechazarReserva(
        reserva,
        motivo
      );
      await this.notificacionRepository.save(notificacionRechazada);
    }

    const reservaActualizada = await this.reservaRepository.saveUpdate(reserva);
    if (!reservaActualizada) {
      throw new ConflictException("No se pudo actualizar la reserva"); 
    }
    return this.toDTO(reservaActualizada);
  }
  //TODO enpoint para confirmar , rechazar  , checkIn checkOut

  async findById(id) {
    let reserva = await this.reservaRepository.findById(id);
    if (!reserva) {
      throw new NotFoundException(`Reserva no encontrada: ${JSON.stringify(reserva)}`); 
    }

    return this.toDTO(reserva);
  }

  async findAllByUserId(userId, { page = 1, limit = 10 }) {
    const resultUserId = idSchema.safeParse(userId);
    if (!resultUserId.success) {
      const mensajeError = parseZodIssues(resultUserId.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`); 
    }

    page = Number(page);
    limit = Number(limit);
    const resultPage = paginacionSchema.safeParse({ page, limit });
    if (!resultPage.success) {
      const mensajeError = parseZodIssues(resultPage.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`);
    }

    let reservas = await this.reservaRepository.findAllByUserId(userId, {
      page,
      limit,
    });
    if (!reservas) {
      throw new NotFoundException(
        "No se encontraron reservas para el usuario con ID: " + userId + ""
      );
    }

    const total = await this.reservaRepository.countAllByUserId(userId);
    const total_pages = Math.ceil(total / limit);

    const data = reservas.map((r) => this.toDTO(r));

    return {
      page: page,
      limit: limit,
      total: total,
      total_pages: total_pages,
      data: data,
    };
  }

  async update(id, { rangoFechas, cantHuespedes }) {
    const resultUserId = idSchema.safeParse(id);
    if (!resultUserId.success) {
      const mensajeError = parseZodIssues(resultUserId.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`);
    }

    if (!rangoFechas && !cantHuespedes) {
      throw new ValidationException(
        "No se envio ningun parametro para modificar"
      );
    }

    const updateReservaSchema = reservaSchema
      .pick({ cantidadHuespedes: true, rangoFechas: true })
      .partial();
    const resultBody = updateReservaSchema.safeParse({
      rangoFechas,
      cantHuespedes,
    });

    if (!resultBody.success) {
      const mensajeError = parseZodIssues(resultBody.error.issues)
      throw new ValidationException(`Error en la validacion: ${mensajeError}`);
    }

    const reserva = await this.reservaRepository.findById(id);
    if (!reserva) {
      throw new NotFoundException(`Reserva no encontrada: ${JSON.stringify(reserva)}`);
    }

    let alojamiento = await this.alojamientoRepository.findById(
      reserva.alojamiento
    );
    if (!alojamiento) {
      throw new NotFoundException(
        "No se encontró el alojamiento con ID: " + reserva.alojamientoId + ""
      );
    }
    alojamiento = new Alojamiento(alojamiento);

    if (rangoFechas) {
      if (!alojamiento.estasDisponibleEn(rangoFechas)) {
        throw new ConflictException(
          "No está disponible en las fechas seleccionadas"
        );
      } else {
        reserva.rangoFechas = rangoFechas;
      }
    }

    if (cantHuespedes) {
      if (!alojamiento.puedenAlojarse(cantHuespedes)) {
        throw new ConflictException(
          "La cantidad de huéspedes excede la capacidad"
        );
      } else {
        reserva.cantHuespedes = cantHuespedes;
      }
    }

    const reservaActualizada = await this.reservaRepository.saveUpdate(reserva);
    if (!reservaActualizada) {
      throw new ConflictException("No se pudo actualizar la reserva");
    }

    return this.toDTO(reservaActualizada);
  }

  toDTO(reserva) {
    return {
      reservaId: reserva.id,
      alojamientoId: reserva.alojamiento?.id,
      huespedReservadorId: reserva.huespedReservador?.id,
      estado: reserva.estado,
      fechaAlta: reserva.fechaAlta,
      cantidadHuespedes: reserva.cantHuespedes,
      rangoFechas: {
        fechaInicio: reserva.rangoFechas.fechaInicio,
        fechaFin: reserva.rangoFechas.fechaFin,
      },
      precioNoche: reserva.precioPorNoche,
    };
  }
}
