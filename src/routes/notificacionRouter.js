import { Router } from 'express'
import { NotificacionRepositorio } from '../models/repository/NotificacionRepositorio.js'
import { NotificacionController } from '../controllers/NotificacionController.js'
import { NotificacionService } from '../services/NotificacionService.js'
// import { notificationErrorHandler } from '../middlewares/notificationsMiddleware.js'

const router = Router()

// Inyeccion de dependencias
const repositorio = new NotificacionRepositorio()
const servicio = new NotificacionService(repositorio)
const controller = new NotificacionController(servicio)

export default function registerNotificationRoutes(getController) {
    
    router.get("usuarios/:userId/notificaciones/:notiId", async (req, res, next) => {
        try {
            await getController(controller).findByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    router.get("usuarios/:userId/notificaciones", async (req, res, next) => {
        try {
            await getController(controller).findAllByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    router.patch("usuarios/:userId/notificaciones/:notiId/leer", async (req, res, next) => {
        try {
            await getController(controller).marcarNotificacionComoLeida(req, res)
        } catch (error) {
            next(error)
        }
    })

    // router.use(notificationErrorHandler)

    return router
}