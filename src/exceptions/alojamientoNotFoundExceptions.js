export class alojamientoNotFoundException extends Error {
  constructor(message) {
    super(message);
    this.name = "Alojamiento no encontrado";
  }
} // luego completo con id o filtros