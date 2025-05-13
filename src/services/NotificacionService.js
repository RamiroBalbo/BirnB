import { Notificacion } from "../models/entidades/Notificacion.js"
import { NotificationDoesNotBelongToUserError } from "../exceptions/notificationException/notificationDoesNotBelongToUser.js"
import { NotificationNotFoundError } from "../exceptions/notificationException/notificationNotFound.js"

//Agregar el retorno de los distintos errores en esta capa 

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findAllByUser(userId, {page = 1, limit = 10}) {
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId}, page, limit)
        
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

    async findLeidasByUser(userId, {page = 1, limit = 10}) {
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: true}, page, limit)
        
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

    async findNoLeidasByUser(userId, {page = 1, limit = 10}) {
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: false}, page, limit)
        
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

    async findById(id) {
        const notificacion = await this.notificacionRepo.findById(id)

        return notificacion ? this.toDTO(notificacion) : null 
    }

    async findByUser(userId, notiId) {
        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        return notificacion ? this.toDTO(notificacion) : null
    }

    async marcarNotificacionComoLeida(userId, notificacion) {
        const notisNoLeid = await this.notificacionRepo.findAllByUser(userId)
        if(notisDeUsuario.includes(notificacion)) {
           try {
            notificacion.marcarComoLeida()

            const marcada = await this.notificacionRepo.update(notificacion)
            return this.toDTO(marcada)
           }
           catch (error) {
            throw error
           }
        }
        throw new NotificationDoesNotBelongToUserError(notificacion.id, userId) //cambiar
    }

    async create({mensaje, usuario}) {
        const nuevaNoti = new Notificacion(mensaje, usuario)
        const notiGuardada = await this.notificacionRepo.save(nuevaNoti)
        
        return this.toDTO(notiGuardada)
    }

    async update(id, {leida}) {
        const notificacion = await this.notificacionRepo.findBy(id)
        if (!notificacion) return new NotificationNotFoundError(id) //cambiar

        if (typeof leida !== "boolean") {
        throw new Error("El campo 'leida' debe ser un booleano.")
        }

        notificacion.leida = leida

        const notiActualizada = await this.notificacionRepo.update(notificacion)
        return this.toDTO(notiActualizada)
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
