import { ReservaModel } from "../dbModels/ReservaModel"


export class AlojamientoMongoRepository {
    contructor() {
        this.model = ReservaModel
    }


    async findById(id) {
        return await this.model.findOne({ _id: id }).lean();
    }

    async findAllByUser(userId, pageNum = 1, limitNum = 10) {
        const skip = (pageNum - 1) * limitNum;
        return await this.model.find({ userId })
            .skip(skip)
            .limit(limitNum)
            .lean();
    }

    async countAll() {
        return await this.model.countDocuments();
    }

    async save(reserva) {
        const nuevo = new this.model(reserva);
        await nuevo.save();
        return nuevo.toObject();
    }

    async saveUpdate(reservaActualizada) {
        const updated = await this.model.findOneAndUpdate(
            { id: reservaActualizada._id },        // criterio de búsqueda
            reservaActualizada,                   // nuevos valores
            { new: true, lean: true }             // devuelve el documento actualizado
        );

        if (updated) {
            return updated;
        } else {
            throw new Error("No se pudo actualizar reserva"); //TODO cambiar error
        }
    }

}