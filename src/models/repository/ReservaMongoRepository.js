import { ReservaModel } from "../dbModels/ReservaModel.js"


export class ReservaMongoRepository {
    constructor() {
        this.model = ReservaModel
    }


    async findById(id) {
        return await this.model
        .findOne({ _id: id })
        .populate('huespedReservador')
        .populate('alojamiento')
        .lean();
    }

    async findAllByUserId(userId, {pageNum = 1, limitNum = 10}) {
        const skip = (pageNum - 1) * limitNum;
        return await this.model
            .find({ huespedReservador: userId })
            .skip(skip)
            .limit(limitNum)
            .populate('huespedReservador')
            .populate('alojamiento')
            .lean();
    }

    async countAllByUserId(userId) {
        return await this.model.countDocuments();
    }

    async save(reserva) {
        const nuevo = new this.model(reserva);
        await nuevo.save();
        return nuevo
            .toObject()
            .populate('huespedReservador')
            .populate('alojamiento');
    }

    async saveUpdate(reservaActualizada) {
        const updated = await this.model.findOneAndUpdate(
            { _id: reservaActualizada._id },        // criterio de búsqueda
            reservaActualizada,                   // nuevos valores
            { new: true, lean: true }             // devuelve el documento actualizado
        );

        if (updated) {
            return updated
                .populate('huespedReservador')
                .populate('alojamiento');
        } else {
            throw new Error("No se pudo actualizar reserva"); //TODO cambiar error
        }
    }

}