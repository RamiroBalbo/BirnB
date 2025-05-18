import { Reserva } from "./../models/entidades/Reserva.js";
import {CambioEstadoReserva} from "../models/entidades/CambioEstadoReserva.js"
import reservaSchema from "../schemas/reservaSchema.js";
import {idSchema} from "../schemas/idSchema.js";
import { factoryNotificacion } from "../models/entidades/factories/FactoryNotificacion.js"
import {ReservaConflict, ReservaValidationError , ReservaNotFound} from "../exceptions/ReservaException.js";
import {paginacionSchema} from "../schemas/paginacionSchema.js";
import validarCambioEstado from "../schemas/cambioEstadoSchema.js"
import{ EstadoReserva} from "../models/entidades/enums/EstadoReserva.js"
import {AlojamientoNotFoundException} from "../exceptions/AlojamientoException.js";
import {UsuarioNotFoundException} from "../exceptions/UsuarioExceptions.js";

export class ReservaService {
    constructor(reservaRepo ,alojamientoRepository,usuarioRepository,notificacionRepository) {
      this.reservaRepository = reservaRepo
      this.alojamientoRepository = alojamientoRepository
      this.usuarioRepository = usuarioRepository
      this.notificacionRepository = notificacionRepository
    }
   
   async create(reserva) {
    const resultBody = reservaSchema.safeParse(reserva);
    const {
      idalojamiento,
      idhuespedReservador,
      cantidadHuespedes,
      rangoFechas,
      precioNoche,
    } = reserva;

    if (!resultBody) {
        throw new ReservaValidationError("Datos invalidos");
    }

    //TODO: Mati te cambie el findBtName por un findById
    const alojamiento = await this.alojamientoRepository.findById(idalojamiento);

    if (!alojamiento) {
      throw new ReservaNotFound("Alojamiento no encontrado");
    }
   
    if (!alojamiento.estasDisponibleEn(reserva.rangoFechas)) {
      throw new ReservaConflict("No esta disponible en las fechas seleccionadas");
    }
    if (!alojamiento.puedenAlojarse(reserva.cantidadHuespedes)) {
      throw new ReservaConflict(
        "El alojamiento no admite esa cantidad de huéspedes"
      );
    }
    const huespedReservador = await this.usuarioRepository.findEmail(idhuespedReservador)
    if(!huespedReservador)
    {
      throw new ReservaNotFound("No se encontro al usuario")
    }

    
    const nuevaReserva = new Reserva({
      huespedReservador,
      cantidadHuespedes,
      alojamiento,
      rangoFechas,
      precioNoche,
    });

    alojamiento.agregarReserva(nuevaReserva)

    const reservaActualizada = await this.reservaRepository.save(nuevaReserva);
    if (!reservaActualizada) {
        throw new ReservaConflict("No se pudo actualizar la reserva");
    }

    const notificacion = factoryNotificacion.crearReserva(nuevaReserva)

    const notifiacionActualizada = await this.notificacionRepository.save(notificacion)

    if (!notifiacionActualizada) {
        throw new ReservaConflict("No se pudo actualizar la notificacion");
    }

    return this.toDTO(reserva);
  }

  async post(idReserva, cambioEstadoReserva) {
    if (!idReserva) {
      throw new ReservaValidationError("id" + idReserva + "es invalida");
    }
    const reserva = await this.reservaRepository.findById(idReserva);

    if (!reserva) {
      throw new ReservaNotFound("Reserva no encontrada");
    }
    const fechaActual = new Date();
    const fechaInicio = new Date(reserva.rangoFechas.fechaInicio);

    const { fecha, estado, motivo, usuario } = cambioEstadoReserva;

    const resultBody = validarCambioEstado.safeParse(cambioEstadoReserva.data);
    if (!resultBody) {
      throw new ReservaValidationError("Datos invalidos");
    }

    if (fechaActual > fechaInicio) {
      throw new ReservaConflict("No se puede cancelar la reserva");
    }

    if (reserva.estado === estado) {
      throw new ReservaConflict("La reserva ya tiene el estado");
    }

    new CambioEstadoReserva({
      fecha,
      estado,
      reserva,
      usuario,
      motivo,
    });
     
      
        if (estado === EstadoReserva.CONFIRMADA) {
                const notificacionConfirmada = factoryNotificacion.confirmarReserva(reserva)
                await this.notificacionRepository.save(notificacionConfirmada)
        }

        if (estado === EstadoReserva.CANCELADA) {
            const notificacionCancelada = factoryNotificacion.cancelarReserva(reserva, motivo)
            await this.notificacionRepository.save(notificacionCancelada)
        }

        if (estado === EstadoReserva.RECHAZADA) {
              const notificacionRechazada = factoryNotificacion.rechazarReserva(reserva, motivo)
              await this.notificacionRepository.save(notificacionRechazada)
        }
    
    const reservaActualizada = await this.reservaRepository.saveUpdate(reserva);
    return this.toDTO(reservaActualizada);
  }



    async findById(id) {
        let reserva = await this.reservaRepository.findById(id)
        if (!reserva) {
            throw new ReservaNotFound(id)
        }

        return this.toDTO(reserva)
    }

    async findAllByUserId(userId, {page = 1, limit = 10}) {
        const resultUserId = idSchema.safeParse(userId);
        if (!resultUserId.success) { throw new ReservaValidationError(resultUserId.error.issues) }

        const resultPage = paginacionSchema.safeParse({page, limit})
        if (!resultPage.success) { throw new ReservaValidationError(resultPage.error.issues) }

        let reservas = await this.reservaRepository.findAllByUserId(userId, {page, limit})
        if (reservas.some(reserva => !reserva.huespedReservador)) {
            throw new UsuarioNotFoundException("No se encontró el usuario con ID: " + userId);
        }

        if (!reservas) {
            throw new ReservaNotFound("No se encontraron reservas para el usuario con ID: " + userId + "")
        }

        const total = await this.reservaRepository.countAllByUserId(userId);
        const total_pages = Math.ceil(total / limit);

        const data = reservas.map(r => this.toDTO(r))

        return {
            page: page,
            limit: limit,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async update(id, { rangoFechas, cantHuespedes }) {
        const resultUserId = idSchema.safeParse(id);
        if (!resultUserId.success) { throw new ReservaValidationError(resultUserId.error.issues) }

        if (!rangoFechas && !cantHuespedes) {
            throw new ReservaValidationError("No se envio ningun parametro para modificar")
        }

        const updateReservaSchema = reservaSchema.pick({cantidadHuespedes: true, rangoFechas: true }).partial()
        const resultBody = updateReservaSchema.safeParse({rangoFechas, cantHuespedes})

        if (!resultBody.success) { throw new ReservaValidationError(resultBody.error.issues)}

        const reserva = await this.reservaRepository.findById(id);
        if (!reserva) {
            throw new ReservaNotFound(id)
        }

        const alojamiento = await this.alojamientoRepository.findById(reserva.alojamiento);
        if (!alojamiento) {
            throw new AlojamientoNotFoundException("No se encontró el alojamiento con ID: " + reserva.alojamientoId + "")
        }

        if (rangoFechas) {
            if (!alojamiento.estasDisponibleEn(rangoFechas)) {
                throw new ReservaConflict("No está disponible en las fechas seleccionadas");
            } else {
                reserva.rangoFechas = rangoFechas;
            }
        }

        if (cantHuespedes) {
            if (!alojamiento.puedenAlojarse(cantHuespedes)) {
                throw new ReservaConflict("La cantidad de huéspedes excede la capacidad");
            } else {
                reserva.cantHuespedes = cantHuespedes;
            }
        }

        const reservaActualizada = await this.reservaRepository.update(reserva);
        if (!reservaActualizada) {
            throw new ReservaConflict("No se pudo actualizar la reserva");
        }

        return this.toDTO(reserva);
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