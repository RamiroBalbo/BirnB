export class NotificacionRepositorio {
    constructor() {
        this.notificaciones = []
        this.nextId = 1 //Lo hacemos de esta manera hasta aprender a usar mongoDB como BD
    }

    findAll() {
        return this.notificaciones
    }

    findById(id) {
        return this.notificaciones.find(n => n.getId() === id)
    }

    findByUsuario(usuario) {
        return this.notificaciones.filter(n => n.getUsuario() === usuario)
    }

    findByLeidasDeUnUsuario(usuario) {
        notificacionesDeUsuario = this.findByUsuario(usuario)
        return notificacionesDeUsuario.filter(n => n.getLeida())
    }

    findByNoLeidasDeUnUsuario(usuario) {
        notificacionesDeUsuario = this.findByUsuario(usuario)
        return notificacionesDeUsuario.filter(n => !n.getLeida())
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