import {AppError} from "./AppError.js";

export class UsuarioNotFoundException extends AppError {
    constructor(message) {
        super(message, 404);
    }
}
export class UsuarioAlreadyExistsException extends AppError {
  constructor(message) {
    super(message, 409);
  }
}

export class UsuarioAtributosNoValidosException extends AppError {
  constructor(message) {
    super(message.toString(), 400);
  }
}