export class AlojamientoController {
  constructor(alojamientoService) {
    this.alojamientoService = alojamientoService; 
}
async findAll(req, res, next) {
  try {
    const alojamientos = await this.alojamientoService.findAll();
    res.status(200).json(alojamientos);
  }catch (error) {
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
  }
  catch (error) {
    next(error);
  }
}
async findByCantHuespedesMax(req, res, next) {
  try {
    const { cantHuespedesMax } = req.params;
    const alojamientos = await this.alojamientoService.findByCantHuespedesMax(cantHuespedesMax);
    if (alojamientos.length === 0) {
      return res.status(404).json({ message: 'No se encontraron alojamientos' });
    }
    res.status(200).json(alojamientos);
  } catch (error) {
    next(error);
  }
}
async findByRangoPrecio(req, res, next) {
  try {
    const { min, max } = req.query;
    const alojamientos = await this.alojamientoService.findByRangoPrecio(min, max);
    if (alojamientos.length === 0) {
      return res.status(404).json({ message: 'No se encontraron alojamientos' });
    }
    res.status(200).json(alojamientos);
  } catch (error) {
    next(error);
  }
}
async findByCaracteristicas(req, res, next) {
  try {
    const { caracteristicas } = req.query;
    const alojamientos = await this.alojamientoService.findByCaracteristicas(caracteristicas);
    if (alojamientos.length === 0) {
      return res.status(404).json({ message: 'No se encontraron alojamientos' });
    }
    res.status(200).json(alojamientos);
  } catch (error) {
    next(error);
  }
}
// DEBERIA MOSTRAR UN DESPLEGABLE EN EL FRONT CON LAS CIUDADES Y PAISES
// LA PERSONA ELIGE DE AHI Y ENVIA EL ID DE LA UBICACION
// async findByUbicacion(req, res, next) {
//   try {
//     const { ciudad, pais } = req.query;
//     const alojamientos = await this.alojamientoService.findByUbicacion(ciudad, pais);
//     if (alojamientos.length === 0) {
//       return res.status(404).json({ message: 'No se encontraron alojamientos' });
//     }
//     res.status(200).json(alojamientos);
//   } catch (error) {
//     next(error);
//   }
// }
}