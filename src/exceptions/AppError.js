export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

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

export class ReservaBadRequest extends AppError {
  constructor(detalle) {
    super(`Solicitud de reserva inválida: ${detalle}`, 400);
  }
}

export class ReservaConflict extends AppError {
  constructor(mensaje) {
    super(mensaje, 409);
  }
}

export class ReservaNotFound extends AppError {
  constructor(reserva) {
    super(`Reserva no encontrada: ${reserva}`, 404);
  }
}
