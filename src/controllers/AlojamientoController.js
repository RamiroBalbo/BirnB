export class AlojamientoController {
  constructor(alojamientoService) {
    this.alojamientoService = alojamientoService;
  }

  async findAll(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query; // Parámetros opcionales
      const result = await this.alojamientoService.findAll(page, limit);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const alojamiento = await this.alojamientoService.create(req.body);
      res.status(201).json(alojamiento);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await this.alojamientoService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async findByCantHuespedesMax(req, res, next) {
    try {
      const { cantidad } = req.query;
      const { page = 1, limit = 10 } = req.query;
      const result = await this.alojamientoService.findByCantidadHuespedes(
        cantidad,
        page,
        limit
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async findByRangoPrecio(req, res, next) {
    try {
      const { min, max, page = 1, limit = 10 } = req.query;
      const result = await this.alojamientoService.findByRangoPrecio(
        min,
        max,
        page,
        limit
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async findByCaracteristicas(req, res, next) {
    try {
      const { caracteristicas } = req.query;
      const { page = 1, limit = 10 } = req.query;

      // Convertir query param a array si viene como string separado por comas
      const caracteristicasArray =
        typeof caracteristicas === "string"
          ? caracteristicas.split(",")
          : caracteristicas;

      const result = await this.alojamientoService.findByCaracteristicas(
        caracteristicasArray,
        page,
        limit
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async findByUbicacion(req, res, next) {
    try {
      const { ciudadId, paisId, page = 1, limit = 10 } = req.query;
      const result = await this.alojamientoService.findByUbicacion(
        { ciudadId, paisId },
        page,
        limit
      );
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
