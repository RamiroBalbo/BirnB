export class NotificationAlreadyReadError extends Error {
    constructor(notiId) {
        super()
        this.notiId = notiId
        this.message = `Notification with ID ${this.notiId} has already been read`
    }
}