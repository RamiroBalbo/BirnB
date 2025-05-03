import { AlojamientoService } from '../../../src/services/AlojamientoService.js';
import { AlojamientoRepositorioMock } from '../mocks/AlojamientoRepositorioMock.js';
import { alojamientosMock } from '../fixtures/alojamientosFixtures.js';

describe('AlojamientoService', () => {
  let service;
  let repositorioMock;

  beforeEach(() => {
    repositorioMock = new AlojamientoRepositorioMock();
    service = new AlojamientoService(repositorioMock);
  });

  describe('search()', () => {
    it('debe devolver alojamientos filtrados por precio', async () => {
      const resultados = await service.search({ precioMin: 100, precioMax: 300 });
      expect(resultados.data.length).toBe(2);
      expect(resultados.data[0].precio).toBe(200);
    });

    it('debe aplicar paginación correctamente', async () => {
      const resultados = await service.search({}, 1, 1);
      expect(resultados.data.length).toBe(1);
      expect(resultados.pagination.totalPages).toBe(2);
    });
  });
});