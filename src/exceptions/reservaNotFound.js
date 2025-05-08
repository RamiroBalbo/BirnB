export class ReservaNotFound extends Error {
    constructor(reserva) {
        super();
        this.message = "Not found: " + reserva + "";
    }
}