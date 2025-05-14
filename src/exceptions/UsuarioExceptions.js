import {AppError} from "./AppError.js";

export class UsuarioNotFoundException extends AppError {
    constructor(message) {
        super(message, 404);
    }
}