import { UsuarioModel } from "../dbModels/UsuarioModel.js"

export class UsuarioMongoRepository {
    constructor() {
        this.model = UsuarioModel;
    }

    async create(usuario) {
        const nuevo = new this.model(usuario);
        await nuevo.save();
        return nuevo.toObject();
    }

    async findAll(page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const totalItems = await this.model.countDocuments();
        const totalPages = Math.ceil(totalItems / limit);

        const items = await this.model.find()
            .skip(skip)
            .limit(limit)
            .lean();

        return {
            page: parseInt(page),
            limit: parseInt(limit),
            totalItems,
            totalPages,
            items,
        };
    }

}