export class ReservaConflict extends Error {
    constructor(mensaje) {
        super();
        this.message = mensaje;
    }
}