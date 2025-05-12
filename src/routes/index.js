import registerAlojamientoRoutes from './alojamientoRoutes.js';
import registerReservaRoutes from './reservaRoutes.js';
import registerNotificationRoutes from "./notificacionRouter.js";


export function configureRoutes(app, getController) {
    registerAlojamientoRoutes(app, getController);
    registerReservaRoutes(app, getController);
    registerNotificationRoutes(app, getController);
    //TODO: Faltan los swagger routes
}