import { Reserva } from "./../models/entidades/Reserva.js";

export class ReservaService {
    constructor(reservaRepo) {
      this.reservaRepo = reservaRepo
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
        
        await this.reservaRepo.save(nuevaReserva)
        

         return this.toDTO(nuevaReserva)
    }













      
    toDTO(reserva) {
        return {
          estado: reserva.estado,
          reservaid : reserva.id,
          fechaAlta: reserva.fechaAlta,
          huespedReservador: reserva.huespedReservador,
          cantidadHuespedes: reserva.cantHuespedes,
          alojamiento: reserva.alojamiento,
          rangoFechas: reserva.rangoFechas,
          precioPorNoche: reserva.precioPorNoche
        };
    }
}