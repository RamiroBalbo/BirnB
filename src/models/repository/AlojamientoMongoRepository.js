import { AlojamientoModel } from "../models/AlojamientoModel"

export class AlojamientoMongoRepository {
    async findAll(pageNum, limitNum) {
        const skip = (pageNum - 1) * limitNum;
        const totalItems = await AlojamientoModel.countDocuments();
        const totalPages = Math.ceil(totalItems / limitNum);

        const items = await AlojamientoModel
            .find()
            .skip(skip)
            .limit(limitNum)
            .lean(); // .lean() mejora performance si no necesitás instancias Mongoose

        return {
            page: pageNum,
            limit: limitNum,
            totalItems,
            totalPages,
            items
        };
    }

    async findByName(nombre) {
        return await AlojamientoModel.findOne({ nombre }).lean();
    }

    async save(alojamiento) {
        const nuevo = new AlojamientoModel(alojamiento);
        await nuevo.save();
        return nuevo.toObject();
    }

}