export class AlojamientoRepositorio {
    constructor() {
        this.alojamientos = [];
        this.nextId = 1;
    }

    findAll() {
        return this.alojamientos;
    }

    findById(id) {
        return this.alojamientos.find(a => a.id === id)
    }

    findByName(nombre) {
        return this.alojamientos.find(a => a.nombre === nombre) 
    }

    //luego podriamos agregar otros metodos que sean utiles dentro del repo

    save(alojamiento) {
        alojamiento.id = this.nextId++;
        this.alojamientos.push(alojamiento);
        return alojamiento; //opcional como para dar una respuesta de que salió todo ok
    }

    deleteById(id) {
        const index = this.alojamientos.findIndex(a => a.id === id);
        if (index === -1) return false; //podriamos lanzar error o algo asi tambien
        this.alojamientos.splice(index, 1);
        return true; //lo mismo que antes, da respuesta que salio todo bien
    }

    deleteByName(nombre) {
        const index = this.alojamientos.findIndex(a => a.nombre === nombre);
        if(index === -1) return false;
        this.alojamientos.splice(index, 1);
        return true;
    }

    //findByDate(fecha) {}

    //findByUbicacion(ubicacion) {}

    //findByCantHuespedes(cantidad) {}

    //findByCaracEspeciales(caracteristicas) {}

    //faltaria implementar la paginacion para la devolucion de resultados ante las peticiones
    
}