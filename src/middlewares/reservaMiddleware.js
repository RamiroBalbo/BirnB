import ReservaBadRequest from "../exceptions/reservaBadRequest.js";
import {ReservaConflict} from "../exceptions/reservaConflict.js";
import {ReservaNotFound} from "../exceptions/reservaNotFound.js";

export function reservaErrorHandler(err, req, res, next) {
    console.error(err)

    if (err.constructor.name == ReservaBadRequest.name) {
        res.status(400).json({error: err.detail})
        return
    }

    if (err.constructor.name == ReservaConflict.name) {
        res.status(409).json({error: err.message})
        return
    }

    if (err.constructor.name == ReservaNotFound.name) {
        res.status(404).json({error: err.message})
    }

    return res.status(500).json({"error": err.stack})
}