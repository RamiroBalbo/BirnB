import { NotificationNotFoundError } from "../exceptions/notificationException/notificationNotFound.js"
import { NotificationDoesNotBelongToUserError } from "../exceptions/notificationException/notificationDoesNotBelongToUser.js"
import { NotificationAlreadyReadError } from "../exceptions/notificationException/notificationAlreadyRead.js"

export function notificationErrorHandler(err, req, res, next) {
    console.error(err)

    if(err.constructor.name == NotificationNotFoundError.name) {
        res.status(404).json({id: err.notiId})
        return 
    }

    if(err.constructor.name == NotificationAlreadyReadError.name) {
        res.status(409).json({error: err.message})
        return
    }

    if(err.constructor.name == NotificationDoesNotBelongToUserError.name) {
        res.status(403).json({error: err.message})
        return
    }

    return res.status(500).json({ error: 'Error del servidor' })
}

