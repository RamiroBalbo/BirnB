export class NotificacionRepositorio {
    constructor() {
        this.notificaciones = []
        this.nextId = 1 //Lo hacemos de esta manera hasta aprender a usar mongoDB como BD
    }

    findAll() {
        return this.notificaciones
    }

    findById(id) {
        return this.notificaciones.find(n => n.id === id)
    }

    findByUsuario(usuario) {
        return this.notificaciones.filter(n => n.usuario === usuario)
    }

    notificacionDeUnUsuario({usuario, id}) {
        const notificacionesDeUsuario = this.findByUsuario(usuario)
        return notificacionesDeUsuario.find(n => n.id === id)
    }

    save(notificacion) { //Corregir entorno a moongose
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