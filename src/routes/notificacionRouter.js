import { Router } from 'express'
import { NotificacionRepositorio } from '../models/repository/NotificacionRepositorio.js'
import { NotificacionController } from '../controllers/NotificacionController.js'
import { NotificacionService } from '../services/NotificacionService.js'
import { errorHandler } from '../middlewares/errorHandler.js'

const router = Router()

// Inyeccion de dependencias
const repositorio = new NotificacionRepositorio()
const servicio = new NotificacionService(repositorio)
const controller = new NotificacionController(servicio)

export default function registerNotificationRoutes(getController) {
    
    //Obtener una notificacion especifica de un usuario
    router.get("usuarios/:userId/notificaciones/:notiId", async (req, res, next) => {
        try {
            await getController(controller).findByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener todas las nofiticaciones de un usuario
    router.get("usuarios/:userId/notificaciones", async (req, res, next) => {
        try {
            await getController(controller).findAllByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener las notificaciones LEIDAS de un usuario
    router.get("usuarios/:userId/notificaciones/leidas", async (req, res, next) => {
        try {
            await getController(controller).findLeidasByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener las notificaciones NO LEIDAS de un usuario
    router.get("usuarios/:userId/notificaciones/no-leidas", async (req, res, next) => {
        try {
            await getController(controller).findNoLeidasByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Marcar una notificacion especifica como leida
    router.patch("usuarios/:userId/notificaciones/:notiId/leer", async (req, res, next) => {
        try {
            await getController(controller).marcarNotificacionComoLeida(req, res)
        } catch (error) {
            next(error)
        }
    })

    router.use(errorHandler)

    return router
}