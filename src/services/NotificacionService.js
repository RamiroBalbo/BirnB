import { Notificacion } from "../models/entidades/Notificacion.js"
import { idSchema } from "../schemas/idSchema.js"
import { NotFoundError, CreationError, AtributosNoValidosException, ConflictError} from "../exceptions/ErroresComunes.js" 
import { NotificationAlreadyReadError, NotificationDoesNotBelongToUserError} from "../exceptions/NotificacionException.js"
import { UsuarioNotFoundException } from "../exceptions/UsuarioExceptions.js"
import { paginacionSchema } from "../schemas/paginacionSchema.js"

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findAllByUser(userId, page = 1, limit = 10) {
        const resultUserId = idSchema.safeParse(userId)
        if(!resultUserId.success) { throw new AtributosNoValidosException(resultUserId.error.issues) }

        const resultPage = paginacionSchema.safeParse({ page, limit })
        if (!resultPage.success) { throw new AtributosNoValidosException(resultPage.error.issues) }

        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId}, page, limit)

        if(notificaciones.some(n => !n.usuario)) { 
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }
        if(!notificaciones) { 
            throw new NotFoundError(`Notificaciones del usuario con ID ${userId} no encontradas`) 
        }

        const total = this.notificacionRepo.countAll()
        const total_pages = Math.ceil(total / limit)
        const data = notificaciones.map(n => this.toDTO(n))
        return {
            page: page,
            limit: limit,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async findLeidasByUser(userId, page = 1, limit = 10) {
        const resultUserId = idSchema.safeParse(userId)
        if(!resultUserId.success) { throw new AtributosNoValidosException(resultUserId.error.issues) }

        const resultPage = paginacionSchema.safeParse({ page, limit })
        if (!resultPage.success) { throw new AtributosNoValidosException(resultPage.error.issues) }

        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: true}, page, limit)

        if(notificaciones.some(n => !n.usuario)) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }
        if(!notificaciones) {
            throw new NotFoundError(`Notificaciones leidas del usuario con ID ${userId} no encontradas`)
        }

        const total = this.notificacionRepo.countAll()
        const total_pages = Math.ceil(total / limit)
        const data = notificaciones.map(n => this.toDTO(n))
        return {
            page: page,
            limit: limit,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async findNoLeidasByUser(userId, page = 1, limit = 10) {
        const resultUserId = idSchema.safeParse(userId)
        if(!resultUserId.success) { throw new AtributosNoValidosException(resultUserId.error.issues) }

        const resultPage = paginacionSchema.safeParse({ page, limit })
        if (!resultPage.success) { throw new AtributosNoValidosException(resultPage.error.issues) }

        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: false}, page, limit)
        
        if(notificaciones.some(n => !n.usuario)) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }
        if(!notificaciones) {
            throw new NotFoundError(`Notificaciones no leidas del usuario con ID ${userId} no encontradas`)
        }

        const total = this.notificacionRepo.countAll()
        const total_pages = Math.ceil(total / limit)
        const data = notificaciones.map(n => this.toDTO(n))
        return {
            page: page,
            limit: limit,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async findById(notiId) {
        const resultNotiId = idSchema.safeParse(notiId)
        if(!resultNotiId.success) { throw new AtributosNoValidosException(resultNotiId.error.issues) }

        const notificacion = await this.notificacionRepo.findById(notiId)

        if(!notificacion) {
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }

        return notificacion ? this.toDTO(notificacion) : null 
    }

    async findByUser(userId, notiId) {
        const resultNotiId = idSchema.safeParse(notiId)
        if(!resultNotiId.success) { throw new AtributosNoValidosException(resultNotiId.error.issues) }

        const resultUserId = idSchema.safeParse(userId)
        if(!resultUserId.success) { throw new AtributosNoValidosException(resultUserId.error.issues)}

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if(!notificacion.usuario) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }
        if(!notificacion) {
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }

        return notificacion ? this.toDTO(notificacion) : null
    }

    async marcarNotificacionComoLeida(userId, notiId) {
        const resultNotiId = idSchema.safeParse(notiId)
        if(!resultNotiId.success) { throw new AtributosNoValidosException(resultNotiId.error.issues) }

        const resultUserId = idSchema.safeParse(userId)
        if(!resultUserId.success) { throw new AtributosNoValidosException(resultUserId.error.issues)}

        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if(!notificacion.usuario) {
            throw new UsuarioNotFoundException(`No se encontro el usuario con ID ${userId}`)
        }
        if(!notificacion) {
            throw new NotFoundError(`Notificacion de ID ${notiId} no encontrada`)
        }
        
        const instanciaDeNotificacion = new Notificacion(notificacion)
        const notiLeida = instanciaDeNotificacion.marcarComoLeida()
            
        const notiActualizada = await this.notificacionRepo.update(notiLeida)
        if(!notiActualizada) {
            throw new ConflictError(`No se pudo actualizar la notificacion con ID ${notiId} `)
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

        if(!notificacionData.usuario?.trim()) {
            errores.push("El ID del usuario es obligatorio")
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
