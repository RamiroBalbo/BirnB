export class RangoFechas {
    #fechaInicio        // Date
    #fechaFin           // Date

    constructor(fechaInicio, fechaFin) {
        this.#fechaInicio = fechaInicio
        this.#fechaFin = fechaFin
    }


    get fechaInicio() {
        return this.#fechaInicio
    }
    
    get fechaFin() {
        return this.#fechaFin
    }

    
    seSolapaCon(otroRango) {
        return (
            this.#fechaInicio <= otroRango.fechaFin &&
            this.#fechaFin >= otroRango.fechaInicio
        )
    }
}