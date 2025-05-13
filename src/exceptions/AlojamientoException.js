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
export class AlojamientoQueryParamsInvalidException extends AppError {
    constructor(message = "Query params invalidos") {
        super(message, 400);
    }
}
// export class AlojamientoAtributosNoValidosException extends AppError {
//     constructor(message = "Atributos no validos") {
//         super(message, 400);
//     }
// }//TODO a la hora de crear alojaiento está, chequear si el alojamiento tiene los atributos correctos