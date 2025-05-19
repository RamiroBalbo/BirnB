import { AppError } from "./AppError.js";

export class NotFoundError extends AppError {
  constructor(message = 'Recurso no encontrado') {
    super(message, 404);
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Datos de validación inválidos') {
    super(message, 400);
  }
}

export class CreationError extends AppError {
  constructor(message = 'El recurso no se ha podido crear') {
    super(message, 400)
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflicto con el recurso existente') {
    super(message, 409);
  }
} 

export class AtributosNoValidosException extends AppError {
  constructor(message = 'Atributos de creacion no validos') {
    super(message.toString(), 400);
  }
}