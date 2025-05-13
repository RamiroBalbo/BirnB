import reservaSchema from "../schemas/reservaSchema.js";
import validarCambioEstado from "../schemas/cambioEstadoSchema.js";

export class ReservaController {
  constructor(reservaService) {
    this.reservaService = reservaService;
  }

  create = async (req, res, next) => {
    try {
      const nuevaReserva = await this.reservaService.create(req.body);
      res.status(201).json(nuevaReserva);
    } catch (error) {
      next(error);
    }
  };

  cancel = async (req, res, next) => {
    try {
      const nuevaReserva = await this.reservaService.post(
        req.params.id,
        req.body
      );
      res.status(201).json(nuevaReserva);
    } catch (error) {
      next(error);
    }
  };

  findAllByUser = async (req, res, next) => {
    try {
      const reservasPaginadas = await this.reservaService.findAllByUser(
        req.params.userId,
        req.query
      );

      if (!reservasPaginadas) {
        return res
          .status(204)
          .json({ exception: "El ususario no tiene reservas hechas" });
      }

      return res.json(reservasPaginadas);
    } catch (error) {
      next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const actualizado = await this.reservaService.update(
        req.params.id,
        req.body
      );
      res.json(actualizado);
    } catch (error) {
      next(error);
    }
  };
}
