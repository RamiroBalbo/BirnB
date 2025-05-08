import { Router } from 'express';
import { AlojamientoController } from '../controllers/AlojamientoController.js';
import { AlojamientoService } from '../services/AlojamientoService.js';
import { AlojamientoRepositorioMemoria } from '../models/repository/AlojamientoRepositorioMemoria.js';

const router = Router();

// Configuración de dependencias
const repositorio = new AlojamientoRepositorioMemoria();
const servicio = new AlojamientoService(repositorio);
const controller = new AlojamientoController(servicio);

// Rutas
// router.post('/', controller.crearAlojamiento); // POST /alojamiento
router.get('/', controller.obtenerTodos);
router.post('/', controller.crearAlojamiento)      // GET /alojamiento

export default router;