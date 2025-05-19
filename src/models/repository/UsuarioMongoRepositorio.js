import { UsuarioModel } from "../dbModels/UsuarioModel.js"
import { UsuarioNotFoundException } from "../../exceptions/UsuarioExceptions.js";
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

    async delete(id) {
        const resultado = await this.model.findByIdAndDelete(id);
        if (!resultado) {
            throw new UsuarioNotFoundException(`Usuario con id ${id} no encontrado`);
        }
        return resultado.toObject();
    }

    async findEmail(email) {
        const usuario = await this.model.findOne({ email }).lean();
        return usuario;
    }

}