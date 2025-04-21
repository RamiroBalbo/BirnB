import { Router } from 'express';
import { AlojamientoController } from '../controllers/AlojamientoController.js';
import { AlojamientoService } from '../services/AlojamientoService.js';
import { AlojamientoRepositorioMemoria } from '../models/repository/AlojamientoRepositorioMemoria.js';

const router = Router();

// Inyección de dependencias
const repositorio = new AlojamientoRepositorioMemoria();
const servicio = new AlojamientoService(repositorio);
const controller = new AlojamientoController(servicio);

// Rutas
router.get('/', controller.search);
router.post('/', controller.create);

export default router;