import { Router } from 'express'
import { NotificacionRepositorio } from '../models/repository/NotificacionRepositorio.js'
import { NotificacionController } from '../controllers/NotificacionController.js'
import { NotificacionService } from '../services/NotificacionService.js'
import { notificationErrorHandler } from '../middlewares/notificationsMiddleware.js'

const router = Router()

// Inyeccion de dependencias
const repositorio = new NotificacionRepositorio()
const servicio = new NotificacionService(repositorio)
const controller = new NotificacionController(servicio)

export default function registerNotificationRoutes(getController) {
    
    router.get("/notificaciones", async (req, res, next) => {
        try {
           await getController(controller).findAll(req, res)
        } catch (error) {
            next(error)
        }
    })

    router.get("notificaciones/:id", async (req, res, next) => {
        try {
            await getController(controller).findById(req, res)
        } catch (error) {
            next(error)
        }
    })

    

    router.use(notificationErrorHandler)

    return router
}