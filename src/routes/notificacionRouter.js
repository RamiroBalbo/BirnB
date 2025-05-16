import { NotificacionController } from '../controllers/NotificacionController.js'
import { errorHandler } from '../middlewares/errorHandler.js'

export default function registerNotificationRoutes(app, getController) {
    
    //Obtener una notificacion especifica de un usuario
    app.get("/notificaciones/:notiId/:userId", async (req, res, next) => {
        try {
            await getController(NotificacionController).findByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener todas las nofiticaciones de un usuario
    app.get("/notificaciones/:userid", async (req, res, next) => {
        try {
            await getController(NotificacionController).findAllByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    app.post("/notificaciones", async (req, res, next) => {
        try {
            await getController(NotificacionController).crearNotificacion(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener las notificaciones LEIDAS de un usuario
    app.get("/notificaciones/:userId/leidas", async (req, res, next) => {
        try {
            await getController(NotificacionController).findLeidasByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Obtener las notificaciones NO LEIDAS de un usuario
    app.get("/notificaciones/:userId/no-leidas", async (req, res, next) => {
        try {
            await getController(NotificacionController).findNoLeidasByUser(req, res)
        } catch (error) {
            next(error)
        }
    })

    //Marcar una notificacion especifica como leida
    app.patch("/notificaciones/:notiId/:userId/leer", async (req, res, next) => {
        try {
            await getController(NotificacionController).marcarNotificacionComoLeida(req, res)
        } catch (error) {
            next(error)
        }
    })

    app.use(errorHandler)
}