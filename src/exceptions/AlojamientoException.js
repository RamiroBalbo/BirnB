import {AppError} from "./AppError.js";

export class AlojamientoAlreadyExistsException extends AppError {
    constructor(nombre) {
        super(`Alojamiento con nombre "${nombre}" ya existe`, 409);
    }
}

export class AlojamientoNotFoundException extends AppError {
    constructor(message = "Alojamiento no encontrado") {
        super(message, 404);
    }
}