import { Notificacion } from "../models/entidades/Notificacion.js"
import mongoose, { Schema, model } from "mongoose"
import { NotFoundError, CreationError, AtributosNoValidosException, ConflictError} from "../exceptions/ErroresComunes.js" 
import { NotificationAlreadyReadError, NotificationDoesNotBelongToUserError} from "../exceptions/NotificacionException.js"
import { UsuarioNotFoundException } from "../exceptions/UsuarioExceptions.js"
import { paginacionSchema } from "../schemas/paginacionSchema.js"

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findByUserWithFiltro(userId, filtroExtra = {}, page = 1, limit = 10) {
        validarObjectId(userId, "userId")
        
        const filtro = { usuario: userId, ...filtroExtra }
        const notificaciones = await this.notificacionRepo.findAllByFilter(filtro, page, limit)

        if(!notificaciones) {
            throw new NotFoundError(`No se encontraron notificaciones con el filtro proporcionado`)
        }

        if(notificaciones.some(n => !n.usuario)) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }

        const total = await this.notificacionRepo.countAll() // <-- IMPORTANTE: Debería ser countAllByFilter(filtro) .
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
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }

        return this.toDTO(notificacion)
    }

    async findByUser(userId, notiId) {
        validarObjectId(userId, "userId")
        validarObjectId(notiId, "notiId")

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if(!notificacion) {
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }
        if(!notificacion.usuario) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }

        return this.toDTO(notificacion)
    }

    async marcarNotificacionComoLeida(userId, notiId) {
        validarObjectId(userId, "userId")
        validarObjectId(notiId, "notiId")

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if (!notificacion) {
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }

        if (notificacion.usuario !== userId) {
            throw new NotificationDoesNotBelongToUserError()
        }

        if (notificacion.leida) {
            throw new NotificationAlreadyReadError()
        }

        const instanciaDeNotificacion = new Notificacion(notificacion)
        instanciaDeNotificacion.marcarComoLeida() 

        const notiActualizada = await this.notificacionRepo.update(instanciaDeNotificacion)
        if (!notiActualizada) {
            throw new ConflictError(`No se pudo actualizar la notificacion con ID ${notiId}`)
        }

        return this.toDTO(notiActualizada)
    }


    async create(notificacionData) {
        const errores = this.validarNotificacion(notificacionData)
        if (errores.length > 0) {
              throw new AtributosNoValidosException(errores);
        }

        const nuevaNoti = new Notificacion(notificacionData.mensaje, notificacionData.userId)
        const notiGuardada = await this.notificacionRepo.save(nuevaNoti)

        if(!notiGuardada) throw new CreationError(`No se ha podido crear la notificacion`)
        
        return this.toDTO(notiGuardada)
    }

    validarNotificacion(notificacionData) {
        const errores = []

        if(!notificacionData.mensaje?.trim()) {
            errores.push("El mensaje de la notificacion es obligatorio")
        }

        try {
            validarObjectId(notificacionData.usuario, "userId")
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
    throw new AtributosNoValidosException(`El ID de ${nombreCampo} no es válido`)
  }
}