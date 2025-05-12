import { registerAlojamientoRoutes } from './alojamientoRoutes.js';
import { registerReservaRoutes } from './reservaRoutes.js';
import { registerNotificacionRoutes } from './notificacionRoutes.js';


export function configureRoutes(app, getController) {
    registerAlojamientoRoutes(app, getController);
    //TODO: cada uno debe agregar su route
} 