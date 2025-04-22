export class ReservaRepositorio {
    constructor() {
        this.reservas = []
        this.nextId = 1 //Lo hacemos de esta manera hasta aprender a usar mongoDB como BD
    }

    findByHuesped(huesped) {
        return this.reservas.filter(r => r.huesped === huesped)
    }
}