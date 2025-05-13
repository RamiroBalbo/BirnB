import { z } from "zod"

const validarNotificacion = z.object({
    mensaje: z.string().min(1),
    usuario: z.object({
        nombre: z.string().min(1),
        email: z.string().min(1),
        tipo: z.enum(['HUESPED', 'ANFITRION'])
    }),
    fechaAlta: z.date(),
    leida: z.boolean(),
    fechaLeida: z.date()
})
export default validarNotificacion