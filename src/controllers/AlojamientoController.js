export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService;
    }

    search = async (req, res) => {
        try {
            // Validación básica
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            
            if (isNaN(page) || isNaN(pageSize)) {
                return res.status(400).json({ error: "Parámetros de paginación inválidos" });
            }

            // Filtros
            const filters = {
                ubicacion: req.query.ubicacion,
                precioMin: req.query.precioMin ? Number(req.query.precioMin) : null,
                precioMax: req.query.precioMax ? Number(req.query.precioMax) : null,
                huespedes: req.query.huespedes ? Number(req.query.huespedes) : null,
                caracteristicas: req.query.caracteristicas?.split(',')
            };

            // Delegar al servicio
            const resultado = await this.alojamientoService.search(filters, page, pageSize);
            res.status(200).json(resultado);

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    };

    create = async (req, res) => {
        try {
            const nuevoAlojamiento = await this.alojamientoService.create(req.body);
            res.status(201).json(nuevoAlojamiento);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };
}