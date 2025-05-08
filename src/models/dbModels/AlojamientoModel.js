import { Schema, model } from "mongoose"

const AlojamientoSchema = new Schema(/*{
    nombre: String,
    ubicacion: String,
    precioPorNoche: Number
}*/)

export const AlojamientoModel = model("Alojamiento", AlojamientoSchema)
