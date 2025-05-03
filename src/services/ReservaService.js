import { Reserva } from "./../models/entidades/Reserva.js";
import {ReservaConflict} from "../exceptions/reservaConflict.js";

export class ReservaService {
    constructor(reservaRepo) {
      this.reservaRepository = reservaRepo
    }
   
    async create(reserva) {
        const {
            usuario,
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
            huespedReservador: usuario,
            cantidadHuespedes,
            alojamiento,
            rangoFechas,
            precioNoche,
        })
        
        await this.reservaRepository.save(nuevaReserva)
        

         return this.toDTO(nuevaReserva)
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
            reservaid : reserva.id,
            estado: reserva.estado,
            fechaAlta: reserva.fechaAlta,
            huespedReservador: reserva.huespedReservador,
            cantidadHuespedes: reserva.cantHuespedes,
            alojamiento: reserva.alojamiento,
            rangoFechas: reserva.rangoFechas,
            precioPorNoche: reserva.precioPorNoche
        };
    }
}