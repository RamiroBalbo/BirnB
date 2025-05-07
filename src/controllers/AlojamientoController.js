import { z } from "zod";
import { alojamientoNotFoundException } from "../exceptions/alojamientoNotFoundExceptions.js";
import { alojamientoAlreadyExistsException } from "../exceptions/alojamientoAlreadyExistsException.js";

// Esquema de validación para crear un alojamiento
const alojamientoSchema = z.object({
  anfitrion: z.string().min(1),
  nombre: z.string().min(1),
  descripcion: z.string().min(1),
  precioPorNoche: z.number().positive(),
  moneda: z.enum(['USD', 'EUR', 'ARS']),
  horarioCheckIn: z.string().min(1),
  horarioCheckOut: z.string().min(1),
  direccion: z.object({
    ciudad: z.string().min(1),
    pais: z.string().min(1)
  }),
  cantHuespedesMax: z.number().positive(),
  caracteristicas: z.array(z.string()).nonempty()
});

export class AlojamientoController {
  constructor(servicio) {
    this.servicio = servicio;
  }

  // GET /alojamientos
  obtenerTodos = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    try {
      const alojamientosPaginados = await this.servicio.getAll({ page, limit });
      res.status(200).json(alojamientosPaginados);
    } catch (e) {
      if(e.constructor.name === alojamientoNotFoundException.name) {
        return res.status(404).json({ error: e.message });
      }
      res.status(500).json({ error: 'Error del servidor al obtener los alojamientos' });
    }
  };

  // POST /alojamientos
  crearAlojamiento = async (req, res) => {
    const body = req.body;
    const resultBody = alojamientoSchema.safeParse(body);

    if (resultBody.error) {
      res.status(400).json(resultBody.error.issues);
      return;
    }

    try {
      const nuevoAlojamiento = await this.servicio.create(body);
      return res.status(201).json(nuevoAlojamiento);
    } catch (e) {
      if(e.constructor.name === alojamientoAlreadyExistsException.name) {
        return res.status(404).json({ error: e.message });
      }
      res.status(500).json({ error: 'Error del servidor al crear el alojamiento' });
    }
  };
}
