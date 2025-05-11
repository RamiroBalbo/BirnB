import { alojamientoNotFoundException } from "../exceptions/alojamientoNotFoundExceptions.js";
import { alojamientoAlreadyExistsException } from "../exceptions/alojamientoAlreadyExistsException.js"; 

export function alojamientoExceptionMiddleware(err, res) {
    if (err.constructor.name == alojamientoNotFoundException.name) {
        return res.status(404).json({ error: err.message });
    } 
    
    if (err.constructor.name == alojamientoAlreadyExistsException.name) {
        return res.status(409).json({ error: err.message });
    }

    return res.status(500).json({ error: 'Error del servidor' });
}   