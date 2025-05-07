export class NotificationDoesNotBelongToUserError extends Error {
    constructor(notiId, userId) {
        super()
        this.notiId = notiId
        this.userId = userId
        this.message = `Notification with ID ${this.notiId} does not belong to the user with ID ${this.userId}`
    }
}
