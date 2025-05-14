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

}