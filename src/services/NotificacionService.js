import { Notificacion } from "../models/entidades/Notificacion.js"
import { NotFoundError, CreationError, AtributosNoValidosException} from "../exceptions/ErroresComunes.js" 

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findAllByUser(userId, page = 1, limit = 10) {
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId}, page, limit)

        if(!notificaciones) throw new NotFoundError(`Notificaciones del usuario con ID ${userId} no encontradas`)
        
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
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: true}, page, limit)

        if(!notificaciones) throw new NotFoundError(`Notificaciones leidas del usuario con ID ${userId} no encontradas`)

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
        let notificaciones = await this.notificacionRepo.findAllByFilter({usuario: userId, leida: false}, page, limit)
        
        if(!notificaciones) throw new NotFoundError(`Notificaciones no leidas del usuario con ID ${userId} no encontradas`)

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

        if(!notificacion) throw new NotFoundError(`Notificacion de ID ${id} no encontrada`)

        return notificacion ? this.toDTO(notificacion) : null 
    }

    async findByUser(userId, notiId) {
        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if(!notificacion) throw new NotFoundError
                            (`Notificacion de ID ${notiId} del usuario con ID ${userId} no encontrada`)

        return notificacion ? this.toDTO(notificacion) : null
    }

    async marcarNotificacionComoLeida(userId, notiId) {
        const notificacion = await this.notificacionRepo.findByUser(userId, notiId)

        if (notificacion) {
            const instanciaDeNotificacion = new Notificacion(notificacion)
            const notiLeida = instanciaDeNotificacion.marcarComoLeida()

            return await this.notificacionRepo.update(notiLeida)
        }
        else {
            throw new NotFoundError(`Notificacion de ID ${notiId} del usuario con ID ${userId} no encontrada`)
        }
    }

    async create(notificacionData) {
        const errores = this.validarNotificacion(notificacionData)
        if (errores.length > 0) {
              throw new AtributosNoValidosException(errores);
        }

        const mensaje = notificacionData.mensaje
        const userId = notificacionData.userId

        const nuevaNoti = new Notificacion(mensaje, userId)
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
