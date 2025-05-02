import ReservaBadRequest from "../exceptions/reservaBadRequest.js";

export function reservaErrorHandler(err, req, res, next) {
    console.error(err)

    if (err.constructor.name == ReservaBadRequest.name) {
        res.status(400).json({error: err.detail})
        return
    }

    return res.status(500).json({"error": err.stack})
}