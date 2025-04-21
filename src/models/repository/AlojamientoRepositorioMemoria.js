export class AlojamientoRepositorioMemoria {
    constructor() {
        this.alojamientos = [];
        this.nextId = 1;
    }

    async findByFilters(filters = {}) {
        return this.alojamientos.filter(alojamiento => {
            return Object.entries(filters).every(([key, value]) => {
                if (!value) return true;
                
                switch(key) {
                    case 'ubicacion':
                        return this.matchUbicacion(alojamiento.direccion, value);
                    case 'precioMin':
                        return alojamiento.precioPorNoche >= value;
                    case 'precioMax':
                        return alojamiento.precioPorNoche <= value;
                    case 'huespedes':
                        return alojamiento.cantHuespedesMax >= value;
                    case 'caracteristicas':
                        return value.every(c => alojamiento.caracteristicas.includes(c));
                    default:
                        return true;
                }
            });
        });
    }

    async save(alojamiento) {
        const nuevoAlojamiento = {
            id: this.nextId++,
            ...alojamiento,
            caracteristicas: alojamiento.caracteristicas || [],
            reservas: alojamiento.reservas || [],
            fotos: alojamiento.fotos || []
        };
        this.alojamientos.push(nuevoAlojamiento);
        return nuevoAlojamiento;
    }

    matchUbicacion(direccion, query) {
        const searchStr = `${direccion.ciudad} ${direccion.pais} ${direccion.calle}`.toLowerCase();
        return searchStr.includes(query.toLowerCase());
    }
}