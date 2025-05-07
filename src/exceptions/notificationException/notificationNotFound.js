export class NotificationNotFoundError extends Error {
    constructor(notiId) {
        super()
        this.notiId = notiId
        this.message = `Notification with ID ${this.notiId} not found`
    }
}
