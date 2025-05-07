import { Notificacion } from "../entidades/Notificacion.js"
import { NotificationNotFoundError } from "../../exceptions/notificationException/notificationNotFound.js"
import path from "node:path"
import fs from "node:fs/promises"

export class NotificacionRepositorio {
    static notificacionesPath = path.join("data", "notificaciones.json")

    async findAll() {
        const data = await fs.readFile(NotificacionRepositorio.notificacionesPath)
        const dataObjects = JSON.parse(data)
        const notificaciones = mapToNotificaciones(dataObjects)
        return notificaciones
    }

    async findById(id) {
        const notis = await this.findAll()
        const notificacion = notis.find(n => n.id === id)
        if(!notificacion) { throw new NotificationNotFoundError(id)}
        return notificacion
    }

    async findByUsuario(userId) {
        const notis = await this.findAll()
        const notificaciones = notis.filter(n => n.usuario.id === userId)
        return notificaciones
    }
    
    async countAll() {
        const notis = await this.findAll()
        return notis.length
    }

    async notificacionDeUnUsuario(userId, notiId) {
        const notificacionesDeUsuario = await this.findByUsuario(userId)
        const notificacion = notificacionesDeUsuario.find(n => n.id === notiId)
        if(!notificacion) {return new NotificationNotFoundError(notiId)}
        return notificacion
    }

    async save(notificacion) { 
        const notis = await this.findAll()
        notificacion.id = notis.length + 1
        notis.push(notificacion)
        const dataObjects = mapToDataObjects(notis)
        await fs.writeFile(NotificacionRepositorio.notificacionesPath, JSON.stringify(dataObjects))
        return notificacion //A modo de que salio todo bien
    }

    async update(notificacion) {
        const notificaciones = await this.findAll()
        const index = NotificacionService.findIndex(n => n.id === notificacion.id)
        if (index === -1) return null
        notificaciones[index] = notificacion
        const dataObjects = mapToDataObjects(notificaciones)
        await fs.writeFile(NotificacionRepositorio.notificacionesPath, JSON.stringify(dataObjects))
        return notificacion
    }
}

function mapToNotificaciones(dataObjects) {
    return dataObjects.map(mapToNotificacion)
}

function mapToNotificacion(dataObject) {
    const { mensaje, usuario, fechaAlta, leida, fechaLeida } = dataObject
    const noti = new Notificacion(mensaje, usuario, fechaAlta, leida, fechaLeida)
    noti.id = dataObject.id
    return noti
}

function mapToDataObject(notificacion) {
    const { mensaje, usuario, fechaAlta, leida, fechaLeida } = notificacion
    return {
        id: notificacion.id,
        mensaje,
        usuario,
        fechaAlta,
        leida,
        fechaLeida
    }
}

function mapToDataObjects(notificaciones) {
    return notificaciones.map(mapToDataObject)
}
