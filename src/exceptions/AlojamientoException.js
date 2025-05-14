import {AppError} from "./AppError.js";

export class AlojamientoAlreadyExistsException extends AppError {
    constructor(nombre) {
        super(`Alojamiento con nombre "${nombre}" ya existe`, 409);
    }
}

export class AlojamientoNotFoundException extends AppError {
    constructor(message) {
        super(message, 404);
    }
}
export class AlojamientoQueryParamsInvalidException extends AppError {
    constructor(message) {
        super(message, 400);
    }
}
export class AlojamientoAtributosNoValidosException extends AppError {
    constructor(message) {
        super(message.toString(), 400);
    }
}//TODO a la hora de crear alojaiento está, chequear si el alojamiento tiene los atributos correctos