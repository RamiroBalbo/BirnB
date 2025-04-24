import { Router } from 'express'
import { NotificacionRepositorio } from '../models/repository/NotificacionRepositorio.js'
import { NotificacionController } from '../controllers/NotificacionController.js'
import { NotificacionService } from '../services/NotificacionService.js'

const router = Router()

// Inyeccion de dependencias
const repositorio = new NotificacionRepositorio()
const servicio = new NotificacionService(repositorio)
const controller = new NotificacionController(servicio)

// Rutas
router.get('/', (req, res) => {
    res.status(200).json({
        "Notificacion" : "Ok"
    })
})

router.get('/:id', (req, res) => {

})

router.get('/:usuario', (req, res) => {
    
})