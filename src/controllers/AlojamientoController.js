export class AlojamientoController {
    constructor(AlojamientoService) {
        this.AlojamientoService = AlojamientoService;
    }

    create = (req, res) => {
        const alojamiento = req.body;
        const { anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, caracteristicas, reservas, fotos } = alojamiento;

        if (
            !anfitrion ||
            !nombre ||
            !descripcion ||
            typeof precioPorNoche !== "number" ||
            !moneda ||
            !horarioCheckIn ||
            !horarioCheckOut ||
            !direccion ||
            typeof cantHuespedesMax !== "number" ||
            !caracteristicas ||
            !Array.isArray(caracteristicas) ||
            !reservas ||
            !Array.isArray(reservas) ||
            !fotos ||
            !Array.isArray(fotos)
        ) {
            return res.status(400).json({ 
                error: "Datos inválidos o faltantes",
                detalles: {
                    anfitrion: !anfitrion ? "Falta el anfitrión" : "OK",
                    nombre: !nombre ? "Falta el nombre" : "OK",
                    descripcion: !descripcion ? "Falta la descripción" : "OK",
                    precioPorNoche: typeof precioPorNoche !== "number" ? "Debe ser un número" : "OK",
                    moneda: !moneda ? "Falta la moneda" : "OK",
                    horarioCheckIn: !horarioCheckIn ? "Falta horario check-in" : "OK",
                    horarioCheckOut: !horarioCheckOut ? "Falta horario check-out" : "OK",
                    direccion: !direccion ? "Falta la dirección" : "OK",
                    cantHuespedesMax: typeof cantHuespedesMax !== "number" ? "Debe ser un número" : "OK",
                    caracteristicas: !caracteristicas ? "Faltan características" : (!Array.isArray(caracteristicas) ? "Debe ser un array" : "OK"),
                    reservas: !reservas ? "Faltan reservas" : (!Array.isArray(reservas) ? "Debe ser un array" : "OK"),
                    fotos: !fotos ? "Faltan fotos" : (!Array.isArray(fotos) ? "Debe ser un array" : "OK")
                }
            });
        }
    }
}