import { z } from "zod"

const validarNotificacion = z.object({
    mensaje: z.string().min(1),
    usuario: z.object({
        idUsuario: z.string().or(z.number())
    }),
    fechaAlta: z.date(),
    leida: z.boolean(),
    fechaLeida: z.date()
})
export default validarNotificacion