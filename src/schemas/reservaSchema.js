import { z } from "zod"

 const validarReserva = z.object({
  huespedReservador: z.object({
    id: z.string().or(z.number()),
  }),
  alojamiento: z.object({
    id: z.string().or(z.number()),
  }),
  cantidadHuespedes: z.number().min(1, "Debe haber al menos un huésped"),
  rangoFechas: z.object({
    fechaInicio: z.string().refine(val => !isNaN(Date.parse(val)), {
      message: "fechaInicio no es una fecha válida",
    }),
    fechaFin: z.string().refine(val => !isNaN(Date.parse(val)), {
      message: "fechaFin no es una fecha válida",
    }),
  }),
});
export default validarReserva