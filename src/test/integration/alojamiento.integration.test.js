// import { buildTestServer } from '../../utils/testUtils.js';
// import alojamientoRouter from '../../routes/alojamiento.js';
// import { AlojamientoService } from '../../services/AlojamientoService.js';
// import { AlojamientoController } from '../../controllers/AlojamientoController.js';
// import { jest } from '@jest/globals';

// describe('Alojamiento API - Tests de Integración', () => {
//   let testServer;
//   let alojamientoRepository;
//   let alojamientoService;
//   let alojamientoController;

//   // Datos mock iniciales
//   const mockAlojamientos = [
//     {
//       id: 1,
//       nombre: 'Cabaña en el bosque',
//       precioPorNoche: 80,
//       capacidadMaxima: 4,
//       caracteristicas: ['wifi', 'chimenea'],
//       reservas: []
//     },
//     {
//       id: 2,
//       nombre: 'Casa de playa',
//       precioPorNoche: 120,
//       capacidadMaxima: 6,
//       caracteristicas: ['piscina', 'aire acondicionado'],
//       reservas: []
//     }
//   ];

//   beforeAll(() => {
//     // Configuración inicial antes de todos los tests
//     testServer = buildTestServer();
    
//     // Mock del repositorio
//     alojamientoRepository = {
//       findAll: jest.fn().mockResolvedValue(mockAlojamientos),
//       findByName: jest.fn().mockImplementation((nombre) => 
//         Promise.resolve(mockAlojamientos.find(a => a.nombre === nombre))
//     };

//     // Creación de servicio y controller
//     alojamientoService = new AlojamientoService(alojamientoRepository);
//     alojamientoController = new AlojamientoController(alojamientoService);

//     // Configuración del servidor de prueba
//     testServer.addRoute(alojamientoRouter);
//     testServer.setController(AlojamientoController, alojamientoController);
//     testServer.setService(AlojamientoService, alojamientoService);
//     testServer.configureRoutes();
//   });

//   afterEach(() => {
//     // Limpiar mocks después de cada test
//     jest.clearAllMocks();
//   });

//   describe('GET /alojamientos', () => {
//     test('debería devolver todos los alojamientos', async () => {
//       const response = await testServer.get('/alojamientos');
      
//       expect(response.status).toBe(200);
//       expect(response.body).toEqual({
//         items: mockAlojamientos,
//         page: 1,
//         limit: 10,
//         totalItems: mockAlojamientos.length,
//         totalPages: 1
//       });
//       expect(alojamientoRepository.findAll).toHaveBeenCalledTimes(1);
//     });

//     test('debería soportar paginación', async () => {
//       const response = await testServer.get('/alojamientos?page=2&limit=1');
      
//       expect(response.status).toBe(200);
//       expect(response.body.items.length).toBe(1);
//       expect(response.body.page).toBe(2);
//       expect(alojamientoRepository.findAll).toHaveBeenCalledWith(2, 1);
//     });
//   });

//   describe('POST /alojamientos', () => {
//     test('debería crear un nuevo alojamiento', async () => {
//       const nuevoAlojamiento = {
//         nombre: 'Departamento céntrico',
//         precioPorNoche: 90,
//         capacidadMaxima: 2,
//         caracteristicas: ['wifi']
//       };

//       // Mock para el caso de creación
//       alojamientoRepository.findByName.mockResolvedValueOnce(null);
//       alojamientoRepository.save = jest.fn().mockImplementation(alojamiento => 
//         Promise.resolve({ id: 3, ...alojamiento }));

//       const response = await testServer.post('/alojamientos').send(nuevoAlojamiento);
      
//       expect(response.status).toBe(201);
//       expect(response.body).toMatchObject({
//         id: 3,
//         nombre: 'Departamento céntrico'
//       });
//       expect(alojamientoRepository.save).toHaveBeenCalledTimes(1);
//     });

//     test('debería fallar si el alojamiento ya existe', async () => {
//       const alojamientoExistente = {
//         nombre: 'Cabaña en el bosque', // Nombre que ya existe
//         precioPorNoche: 100,
//         capacidadMaxima: 4
//       };

//       const response = await testServer.post('/alojamientos').send(alojamientoExistente);
      
//       expect(response.status).toBe(409);
//       expect(response.body.error).toContain('ya existe');
//     });
//   });
// });