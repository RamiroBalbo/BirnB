import { z } from "zod";
import { EstadoReserva } from "../models/entidades/enums/EstadoReserva.js";
import { TipoUsuario } from "../models/entidades/enums/TipoUsuario.js";
const validarCambioEstado = z.object({
  estado: z.enum([
    EstadoReserva.PENDIENTE,
    EstadoReserva.CONFIRMADA,
    EstadoReserva.CANCELADA,
  ]),
  motivo: z.string().optional(),
  fecha: z.coerce.date(), 
  usuario: z.object({
    nombre: z.string(),
    email: z.string().email(),
    tipo: z.enum([TipoUsuario.HUESPED, TipoUsuario.ANFITRION]),
  }),
});

export default validarCambioEstado;