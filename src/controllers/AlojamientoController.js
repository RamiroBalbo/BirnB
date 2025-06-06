export class AlojamientoController {
  constructor(alojamientoService) {
    this.alojamientoService = alojamientoService;
  }

  async findAll(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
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
    const { ciudad, pais, page = 1, limit = 10 } = req.query;
    const result = await this.alojamientoService.findByUbicacion(
      ciudad,
      pais,
      page,
      limit
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

  async findByMultipleFilters(req, res, next) {
    try {
      const { 
        cantidad, 
        min, 
        max, 
        caracteristicas, 
        ciudad, 
        pais,
        page = 1, 
        limit = 10 
      } = req.query;
      
      const filters = {};
      
      if (cantidad) {
        filters.cantHuespedesMax = { $gte: parseInt(cantidad) };
      }
      
      if (min && max) {
        filters.precioPorNoche = { $gte: parseFloat(min), $lte: parseFloat(max) };
      } else if (min) {
        filters.precioPorNoche = { $gte: parseFloat(min) };
      } else if (max) {
        filters.precioPorNoche = { $lte: parseFloat(max) };
      }
      
      if (caracteristicas) {
        const caracteristicasArray = typeof caracteristicas === "string" 
          ? caracteristicas.split(",") 
          : caracteristicas;
        filters.caracteristicas = { $all: caracteristicasArray };
      }
      
      if (ciudad && pais) {
        filters.$and = [];
          filters.$and.push({ "direccion.ciudad.nombre": ciudad });
          filters.$and.push({ "direccion.ciudad.pais.nombre": pais });
      } else if (ciudad) {
        filters["direccion.ciudad.nombre"] = ciudad;
      } else if (pais) {
        filters["direccion.ciudad.pais.nombre"] = pais;
      }
    
      const result = await this.alojamientoService.findByMultipleFilters(
        filters,
        parseInt(page),
        parseInt(limit)
      );
      
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}