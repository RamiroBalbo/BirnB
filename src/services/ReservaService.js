import { Reserva } from "./../models/entidades/Reserva.js";
import {ReservaConflict} from "../exceptions/reservaConflict.js";
import {CambioEstadoReserva} from "../models/entidades/CambioEstadoReserva.js"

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

        return reserva ? this.toDTO(reserva) : null
    }

    async findAllByUser(userId, {page, limit}) {
        const pageNum = Number(page)
        const limitNum = Number(limit)

        let reservas = await this.reservaRepository.findAllByUser(userId, pageNum, limitNum)

        const total = this.reservaRepository.countAll();
        const total_pages = Math.ceil(total / limitNum);

        const data = reservas.map(r => this.toDTO(r))

        return {
            page: pageNum,
            limit: limitNum,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async update(id, { rangoFechas, cantHuespedes }) {
        const reserva = await this.reservaRepository.findById(id);
        if (!reserva) return null; // o lanza NotFound

        if (rangoFechas) {
            if (!reserva.alojamiento.estasDisponibleEn(rangoFechas)) {
                throw new ReservaConflict("No está disponible en las fechas seleccionadas");
            } else {
                reserva.rangoFechas = rangoFechas;
            }
            return null;
        }

        if (cantHuespedes) {
            if (!reserva.alojamiento.puedenAlojarse(cantHuespedes)) {
                throw new ReservaConflict("La cantidad de huéspedes excede la capacidad");
            } else {
                reserva.cantHuespedes = cantHuespedes;
            }
            return null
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