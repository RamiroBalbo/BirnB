import { NotificacionModel } from "../dbModels/NotificacionModel.js"

export class NotificacionRepositorio {
    constructor() {
        this.model = NotificacionModel
    }

    async findAllByFilter(filter, pageNum, limitNum) {
        const skip = (pageNum - 1) * limitNum

        return await this.model
            .find(filter)
            .skip(skip)
            .limit(limitNum)
            .populate('usuario')
            .lean()
    }

    async findById(id) {
        return await this.model
            .findById(id)
            .populate('usuario')
    }

    async findByUser(userId, notiId) {
        return await this.model
            .findOne({ usuario: userId, _id: notiId })
            .populate('usuario')
            .lean()
    }

    async countAll() {
        return await this.model.countDocuments()
    }

    async countAllByFilter(filtro) {
        return await this.model.countDocuments(filtro)
    }

    async save(notificacion) {
        const nuevo = new this.model(notificacion);
        await nuevo.save();
        await nuevo.populate('usuario');
        return nuevo.toObject();
    }

    async update(notificacionActualizada) {
        const actualizada = await this.model
            .findOneAndUpdate(
                { _id: notificacionActualizada.id },
                notificacionActualizada,
                { new: true, lean: true }
            )

        if (actualizada) {
            return actualizada
                .populate('usuario')
        } else {
            throw new Error("No se pudo actualizar notificacion")
        }
    }

}
