export class NotificacionRepositorio {
    constructor() {
        this.notificaciones = []
        this.nextId = 1
    }

    findAll() {
        return this.notificaciones
    }

    findById(id) {
        return this.notificaciones.find(n => n.id === id)
    }

    findByFecha(fechaBuscada) {
        return this.notificaciones.filter(n => n.fechaAlta == fechaBuscada)
    }

    findByUsuario(usuarioBuscado) {
        return this.notificaciones.filter(n => n.usuario === usuarioBuscado)
    }

    save(notificacion) {
        notificacion.id = this.nextId++
        this.notificaciones.push(notificacion)
        return notificacion
    }

    deleteById(id) {
        const index = this.notificaciones.findIndex(a => a.id === id);
        if(index === -1) return false;
        this.notificaciones.splice(index, 1);
        return true;
    }
}