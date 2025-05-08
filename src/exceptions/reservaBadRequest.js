export class ReservaBadRequest extends Error {
    constructor(detalle) {
        super();
        this.detail = detalle;
    }
}