import {AppError} from "./AppError.js";

export class ReservaValidationError extends AppError {
    constructor(mensaje) {
        super(`Solicitud de reserva inválida: ${JSON.stringify(mensaje)}`, 400);
    }
}

export class ReservaConflict extends AppError {
    constructor(mensaje) {
        super(mensaje, 409);
    }
}

export class ReservaNotFound extends AppError {
    constructor(reserva) {
        super(`Reserva no encontrada: ${JSON.stringify(reserva)}`, 404);
    }
}