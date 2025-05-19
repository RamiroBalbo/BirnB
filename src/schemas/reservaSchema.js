import { z } from "zod"

 const validarReserva = z.object({
  huespedReservador: z.object({
    idhuespedReservador: z.string().or(z.number()),
  }),
  alojamiento: z.object({
    idalojamiento: z.string().or(z.number()),
  }),
  fechaAlta: z.string().refine(val => !isNaN(Date.parse(val)), {
    message: "fechaAlta no es una fecha válida",
  }),
  cantHuespedes: z.number().min(1, "Debe haber al menos un huésped"),
  rangoFechas: z.object({
    fechaInicio: z.string().refine(val => !isNaN(Date.parse(val)), {
      message: "fechaInicio no es una fecha válida",
    }),
    fechaFin: z.string().refine(val => !isNaN(Date.parse(val)), {
      message: "fechaFin no es una fecha válida",
    }),
  }),
  estado: z.enum(["PENDIENTE", "CONFIRMADA", "CANCELADA"]),
  precioPorNoche: z.number().min(0),
});
export default validarReserva