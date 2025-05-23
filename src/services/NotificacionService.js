import { Notificacion } from "../models/entidades/Notificacion.js"
import mongoose from "mongoose"
import { NotFoundException, CreationException, ValidationException, ConflictException, DoesNotBelongToUserException} 
from "../exceptions/ErroresComunes.js" 

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findByUserWithFiltro(userId, filtroExtra = {}, page = 1, limit = 10) {
        validarObjectId(userId, "userId")
        
        const filtro = { usuario: userId, ...filtroExtra }
        const notificaciones = await this.notificacionRepo.findAllByFilter(filtro, page, limit)

        if(!notificaciones) {
            throw new NotFoundException(`No se encontraron notificaciones con el filtro proporcionado`)
        }

        if(notificaciones.some(n => !n.usuario)) {
            throw new NotFoundException(`No se encontro el usuario con ID ${userId}`)
        }

        const total = await this.notificacionRepo.countAllByFilter(filtro) 
        const total_pages = Math.ceil(total / limit)
        const data = notificaciones.map(n => this.toDTO(n))

        return {
            page,
            limit,
            total,
            total_pages,
            data
        }
    }

    async findAllByUser(userId, page = 1, limit = 10) {
        return this.findByUserWithFiltro(userId, {}, page, limit)
    }

    async findLeidasByUser(userId, page = 1, limit = 10) {
        return this.findByUserWithFiltro(userId, { leida: true }, page, limit)
    }

    async findNoLeidasByUser(userId, page = 1, limit = 10) {
        return this.findByUserWithFiltro(userId, { leida: false }, page, limit)
    }

    async findById(notiId) {
        validarObjectId(notiId, "notiId")

        const notificacion = await this.notificacionRepo.findById(notiId)

        if (!notificacion) {
            throw new NotFoundException(`Notificacion de ID ${notiId} no encontrada`)
        }

        return this.toDTO(notificacion)
    }

    async findByUser(userId, notiId) {
        validarObjectId(userId, "userId")
        validarObjectId(notiId, "notiId")

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if(!notificacion) {
            throw new NotFoundException(`Notificacion de ID ${notiId} no encontrada`)
        }
        if(!notificacion.usuario) {
            throw new NotFoundException(`No se encontro el usuario con ID ${userId}`)
        }

        return this.toDTO(notificacion)
    }

    async marcarNotificacionComoLeida(userId, notiId) {
        validarObjectId(userId, "usuario")
        validarObjectId(notiId, "notiId")

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if (!notificacion) {
            throw new NotFoundException(`Notificacion de ID ${notiId} no encontrada`)
        }

        if (notificacion.usuario.toString() !== userId) {
            throw new DoesNotBelongToUserException(`
                Notificacion de ID ${notiId} no pertenece al usuario de ID ${userId}`)
        }

        if (notificacion.leida) {
            throw new ConflictException(`La Notificacion con ID ${notiId} ya fue marcada como leida`)
        }

        const instanciaDeNotificacion = new Notificacion(notificacion)
        instanciaDeNotificacion.marcarComoLeida() 

        const notiActualizada = await this.notificacionRepo.update(instanciaDeNotificacion)
        if (!notiActualizada) {
            throw new ConflictException(`No se pudo actualizar la notificacion con ID ${notiId}`)
        }

        return this.toDTO(notiActualizada)
    }


    async create(notificacionData) {
        const errores = this.validarNotificacion(notificacionData)
        if (errores.length > 0) {
              throw new ValidationException(errores);
        }

        const nuevaNoti = new Notificacion(notificacionData.mensaje, notificacionData.usuario)
        const notiGuardada = await this.notificacionRepo.save(nuevaNoti)

        if(!notiGuardada) throw new CreationException(`No se ha podido crear la notificacion`)
        
        return this.toDTO(notiGuardada)
    }

    validarNotificacion(notificacionData) {
        const errores = []

        if(!notificacionData.mensaje?.trim()) {
            errores.push("El mensaje de la notificacion es obligatorio")
        }

        try {
            validarObjectId(notificacionData.usuario, "usuario")
        } catch (error) {
            errores.push(error.message)
        }

        return errores
    }

    toDTO(notificacion) {
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            usuario: notificacion.usuario,
            fechaAlta: notificacion.fechaAlta,
            leida: notificacion.leida,
            fechaLeida: notificacion.fechaLeida
        }
    }
}   

function validarObjectId(id, nombreCampo) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ValidationException(`El ID de ${nombreCampo} no es válido`)
  }
}