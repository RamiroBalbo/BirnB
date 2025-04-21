export class AlojamientoService {
    constructor(alojamientoRepositorio) {
        this.alojamientoRepositorio = alojamientoRepositorio;
    }

    async search(filters, page, pageSize) {
        // Validación de negocio
        if (filters.precioMin && filters.precioMax && filters.precioMin > filters.precioMax) {
            throw new Error("El precio mínimo no puede ser mayor al máximo");
        }

        // Obtener datos
        const resultados = await this.alojamientoRepositorio.findByFilters(filters);
        
        // Paginación
        const startIndex = (page - 1) * pageSize;
        const paginatedResults = resultados.slice(startIndex, startIndex + pageSize);

        // Transformación
        return {
            data: paginatedResults.map(this.toDTO),
            pagination: {
                total: resultados.length,
                page,
                pageSize,
                totalPages: Math.ceil(resultados.length / pageSize)
            }
        };
    }

    async create(alojamientoData) {
        // Validación de datos
        this.validarAlojamiento(alojamientoData);
        
        // Guardar
        return await this.alojamientoRepositorio.save(alojamientoData);
    }

    toDTO(alojamiento) {
        return {
            id: alojamiento.id,
            nombre: alojamiento.nombre,
            precio: alojamiento.precioPorNoche,
            ubicacion: `${alojamiento.direccion.ciudad}, ${alojamiento.direccion.pais}`,
            capacidad: alojamiento.cantHuespedesMax,
            caracteristicas: alojamiento.caracteristicas
        };
    }

    validarAlojamiento(data) {
        const requiredFields = ['nombre', 'descripcion', 'precioPorNoche', 'direccion'];
        const missingFields = requiredFields.filter(field => !data[field]);
        
        if (missingFields.length > 0) {
            throw new Error(`Faltan campos requeridos: ${missingFields.join(', ')}`);
        }
    }
}