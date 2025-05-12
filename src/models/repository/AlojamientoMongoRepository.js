import { AlojamientoModel } from "../dbModels/AlojamientoModel"

export class AlojamientoMongoRepository {
    constructor() {
        this.model = AlojamientoModel
    }

    async findAll(pageNum, limitNum) {
        const skip = (pageNum - 1) * limitNum;
        const totalItems = await this.model.countDocuments();
        const totalPages = Math.ceil(totalItems / limitNum);

        const items = await this.model
            .find()
            .skip(skip)
            .limit(limitNum)
            .populate('anfitrion') 
            .populate('reservas')
            .lean();

        return {
            page: pageNum,
            limit: limitNum,
            totalItems,
            totalPages,
            items
        };
    }

    async findByName(nombre) {
        return await this.model
        .findOne({ nombre })
        .populate('anfitrion') 
        .populate('reservas')
        .lean();
    }

    async save(alojamiento) {
        const nuevo = new this.model(alojamiento);
        await nuevo.save();
        return nuevo
            .toObject()
            .populate('anfitrion') 
            .populate('reservas');
    }

}