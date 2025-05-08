import { Schema, model } from "mongoose"
import Usuario from "../entidades/Usuario"
import { TipoUsuario } from "../entidades/enums/TipoUsuario"

const usuarioSchema = new Schema({
    nombre: String,             
    email: String,
    tipo: {
        type: String,
        enum: Object.values(TipoUsuario),
        required: true
    }
})

usuarioSchema.loadClass(Usuario)
export const UsuarioModel = model('Usuario', usuarioSchema)