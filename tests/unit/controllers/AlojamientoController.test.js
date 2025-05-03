import { AlojamientoController } from '../../controllers/AlojamientoController.js';

// Mock manual del servicio
const mockService = {
  search: jest.fn().mockResolvedValue({
    data: [{ id: 1, nombre: "Test" }],
    pagination: { page: 1, total: 1 }
  })
};

describe('AlojamientoController', () => {
  let controller;
  let req, res;

  beforeEach(() => {
    controller = new AlojamientoController(mockService);
    req = { query: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  test('search devuelve 200 con datos válidos', async () => {
    await controller.search(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});