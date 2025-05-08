import { AlojamientoModel } from "../models/AlojamientoModel"

export class AlojamientoMongoRepository {
    /*
    async crear(alojamiento) {
        const creado = await AlojamientoModel.create(alojamiento)
        return creado.toObject()
    }

    async buscarPorId(id) {
        return AlojamientoModel.findById(id).lean()
    }

    async listar() {
        return AlojamientoModel.find().lean()
    }

    async actualizar(id, data) {
        return AlojamientoModel.findByIdAndUpdate(id, data, { new: true }).lean()
    }

    async eliminar(id) {
        const res = await AlojamientoModel.findByIdAndDelete(id)
        return res !== null
    }
    */
}