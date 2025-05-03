import { alojamientosMock } from '../fixtures/alojamientosFixtures.js';

export class AlojamientoRepositorioMock {
  constructor() {
    this.alojamientos = [...alojamientosMock];
  }

  async findByFilters(filters = {}) {
    return this.alojamientos.filter(alojamiento => {
      if (filters.precioMin && alojamiento.precioPorNoche < filters.precioMin) return false;
      if (filters.precioMax && alojamiento.precioPorNoche > filters.precioMax) return false;
      if (filters.ubicacion && !`${alojamiento.direccion.ciudad} ${alojamiento.direccion.pais}`
        .toLowerCase()
        .includes(filters.ubicacion.toLowerCase())) return false;
      return true;
    });
  }
}