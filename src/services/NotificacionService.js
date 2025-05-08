import { Notificacion } from "../models/entidades/Notificacion.js"
import { NotificationDoesNotBelongToUserError } from "../exceptions/notificationException/notificationDoesNotBelongToUser.js"
import { NotificationNotFoundError } from "../exceptions/notificationException/notificationNotFound.js"

//Agregar el retorno de los distintos errores en esta capa 

export class NotificacionService {
    constructor(notificacionRepo) {
        this.notificacionRepo = notificacionRepo
    }

    async findAll({ page = 1, limit = 10 }) {
        const notis = await this.notificacionRepo.findAll()
        const paginadas = paginate(notis, page, limit)

        paginadas.data = paginadas.data.map(n => this.toDTO(n))
        return paginadas
    }

    async findByUser(userId, {page = 1, limit = 10}) {
        const notisDeUsuario = await this.notificacionRepo.findByUsuario(userId)
        const paginadas = paginate(notisDeUsuario, page, limit)

        paginadas.data = paginadas.data.map(n => this.toDTO(n))
        return paginadas
    }

    async findById(id) {
        const notificacion = await this.notificacionRepo.findById(id)
        return notificacion ? this.toDTO(notificacion) : null 
    }

    async findByUserAndId(userId, notiId) {
        const notificacion = await this.notificacionRepo.notificacionesDeUnUsuario(userId, notiId)
        return notificacion ? this.toDTO(notificacion) : null
    }

    async obtenerNotisLeidasDeUnUsuario(userId, {page = 1, limit = 10}) { 
        const notisDeUsuario = await this.notificacionRepo.findByUsuario(userId)
        const notificacionesLeidas = notisDeUsuario.filter(n => n.leida)

        const paginadas = paginate(notificacionesLeidas, page, limit)
        paginadas.data = paginadas.data.map(n => this.toDTO(n))
        return paginadas
    }

    async obtenerNotisNoLeidasDeUnUsuario(userId, {}) {  
        const notisDeUsuario = await this.notificacionRepo.findByUsuario(userId)
        const notificacionesNoLeidas = notisDeUsuario.filter(n => !n.leida)

        const paginadas = paginate(notificacionesNoLeidas, page, limit)
        paginadas.data = paginadas.data.map(n => this.toDTO(n))
        return paginadas
    }

    async marcarNotificacionComoLeidaDeUnUsuario(userId, notificacion) {
        const notisDeUsuario = await this.notificacionRepo.findByUsuario(userId)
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
        throw new NotificationDoesNotBelongToUserError(notificacion.id, userId)
    }

    async create(mensaje, usuario) {
        const nuevaNoti = new Notificacion(mensaje, usuario)
        await this.notificacionRepo.save(nuevaNoti)
        
        return this.toDTO(nuevaNoti)
    }

    async update(id, datos) {
        const notificacion = await this.notificacionRepo.findById(id)
        if (!notificacion) return new NotificationNotFoundError(id)

        notificacion.mensaje = datos.mensaje
        notificacion.usuario = datos.usuario

        const actualizado = await this.notificacionRepo.update(notificacion)
        return this.toDTO(actualizado)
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

function paginate(items, page = 1, limit = 10) {
    const pageNum = Math.max(Number(page), 1);
    const limitNum = Math.min(Math.max(Number(limit), 1), 100);

    const offset = (pageNum - 1) * limitNum;
    const paginados = items.slice(offset, offset + limitNum);
    const total = items.length;
    const totalPages = Math.ceil(total / limitNum);

    return {
        page: pageNum,
        per_page: limitNum,
        total: total,
        total_pages: totalPages,
        data: paginados
    };
}