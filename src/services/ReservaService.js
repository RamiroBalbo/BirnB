import { Reserva } from "./../models/entidades/Reserva.js";
import {ReservaConflict} from "../exceptions/reservaConflict.js";
import {CambioEstadoReserva} from "../models/entidades/CambioEstadoReserva.js"
import {ReservaNotFound, ReservaValidationError} from "../exceptions/AppError.js";
import reservaSchema from "../schemas/reservaSchema.js";
import {idSchema} from "../schemas/idSchema.js";

export class ReservaService {
    constructor(reservaRepo) {
      this.reservaRepository = reservaRepo
    }
   
    async create(reserva) {
        const {
            huespedReservador,
            cantidadHuespedes,
            alojamiento,
            rangoFechas,
            precioNoche
        }  = reserva
         //Falta tarer el alojamiento

        // const Alojamiento = await this.alojamientoRepositorio.findById(alojamiento.id)

        // if(!Alojamiento){
        //     return {error:"Alojamiento no encontrado"}
        // }
        
        // if(!alojamiento.estaDisponibleEn(rangoFechas)){
        //     return {error : "No esta disponible en las fechas seleccionadas"}
        // }

        const nuevaReserva = new Reserva({
            huespedReservador,
            cantidadHuespedes,
            alojamiento,
            rangoFechas,
            precioNoche,
        })
        
        await this.reservaRepository.save(nuevaReserva)
        

         return this.toDTO(nuevaReserva)
    }
    async post(idReserva, cambioEstadoReserva) {
        const reserva = await this.reservaRepository.findById(idReserva);
    
        if (!reserva) {
          return { error: "Reserva no encontrada" };
        }
        const fechaActual = new Date();
        const fechaInicio = new Date(reserva.rangoFechas.fechaInicio);
    
        const { fecha, estado, motivo, usuario } = cambioEstadoReserva;
    
        if (fechaActual > fechaInicio) {
          return { error: "No se puede cancelar la reserva" };
        }
        if (reserva.estado === estado) {
          return { error: "La reserva ya tiene el estado" };
        }
    
        new CambioEstadoReserva({
          fecha,
          estado,
          reserva,
          usuario,
          motivo,
        });
    
        const reservaActualizada = await this.reservaRepository.saveUpdate(
          reserva
        );
        return this.toDTO(reservaActualizada);
      }



    async findById(id) {
        let reserva = await this.reservaRepository.findById(id)
        if (!reserva) {
            throw new ReservaNotFound(id)
        }

        return this.toDTO(reserva)
    }

    async findAllByUser(userId, {page = 1, limit = 10}) {
        const resultUserId = idSchema.safeParse(req.params.userId);
        if (!resultUserId.success) { throw new ReservaValidationError(resultUserId.error.issues) }

        const resultPage = paginacionSchema.safeParse({page, limit})
        if (!resultPage.success) { throw new ReservaValidationError(resultPage.error.issues) }

        let reservas = await this.reservaRepository.findAllByUser(userId, page, limit)

        const total = this.reservaRepository.countAll();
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

        if (rangoFechas) {
            if (!reserva.alojamiento.estasDisponibleEn(rangoFechas)) {
                throw new ReservaConflict("No está disponible en las fechas seleccionadas");
            } else {
                reserva.rangoFechas = rangoFechas;
            }
        }

        if (cantHuespedes) {
            if (!reserva.alojamiento.puedenAlojarse(cantHuespedes)) {
                throw new ReservaConflict("La cantidad de huéspedes excede la capacidad");
            } else {
                reserva.cantHuespedes = cantHuespedes;
            }
        }

        await this.reservaRepository.update(reserva);
        return this.toDTO(reserva);
    }

      
    toDTO(reserva) {
        return {
          reservaid: reserva.id,
          alojamiento: {
            id: reserva.alojamiento.id,
            nombre: reserva.alojamiento.nombre,
            precioPorNoche: reserva.precioPorNoche, 
            direccion: reserva.alojamiento.direccion?.ciudad,
            caracteristica : reserva.alojamiento.caracteristica
          },
          huespedReservador: {
            id: reserva.huespedReservador.id,
            nombre: reserva.huespedReservador.nombre,
          },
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