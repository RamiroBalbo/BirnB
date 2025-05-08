export class alojamientoAlreadyExistsException extends Error {
    constructor(nombre) {
      super();
      this.message ="Alojamiento con nombre " + nombre + " ya existe";
    }
  } // luego completo con id o filtros