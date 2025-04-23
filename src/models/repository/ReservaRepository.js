export class ReservaRepository {
    constructor() {
        this.reserva = [];
        this.nextId = 1;
    }

    findById(id) {
        return this.reserva.find(r => r.id === id)
    }

    save(reserva){
        reserva.id = this.nextId++
        this.reserva.push(reserva);
        return reserva; 
        
    }

}