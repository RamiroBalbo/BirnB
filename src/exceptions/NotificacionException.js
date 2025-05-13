import {AppError} from "./AppError.js";

export class NotificationAlreadyReadError extends AppError {
    constructor(notiId) {
        super(`Notification with ID ${notiId} has already been read`, )
    }
}

export class NotificationDoesNotBelongToUserError extends AppError {
    constructor(notiId, userId) {
        super(`Notification with ID ${notiId} does not belong to the user with ID ${userId}`, )
    }
}

export class NotificationNotFoundError extends AppError {
    constructor(notiId) {
        super(`Notification with ID ${notiId} not found`)
    }
}