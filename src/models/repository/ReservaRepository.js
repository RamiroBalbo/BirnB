export class ReservaRepository {
    constructor() {
        this.reservas = [];
        this.nextId = 1;
    }

    findById(id) {
        return this.reservas.find(r => r.id === id)
    }

    findAllByUser(userId, pageNum, limitNum) {
        return this.reservas
    }

    countAll() {
        return null
    }

    save(reserva){
        reserva.id = this.nextId++
        this.reservas.push(reserva);
        return reserva; 
        
    }

}