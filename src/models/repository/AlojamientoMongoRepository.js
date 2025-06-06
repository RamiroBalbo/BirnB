import { AlojamientoModel } from "../dbModels/AlojamientoModel.js";

export class AlojamientoMongoRepository {
  constructor() {
    this.model = AlojamientoModel;
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const totalItems = await this.model.countDocuments();
    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find()
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page: parseInt(page),
      limit: parseInt(limit),
      totalItems,
      totalPages,
      items,
    };
  }

  async findByName(nombre) {
    return await this.model
      .findOne({ nombre })
      .populate("anfitrion")
      .populate("reservas")
      .lean();
  }

  async findById(id) {
    return this.model
      .findOne({ _id: id })
      .populate("anfitrion")
      .populate("reservas")
      .lean();
  }

  async save(alojamiento) {
    const nuevo = new this.model(alojamiento);
    await nuevo.save();
    return nuevo.toObject().populate("anfitrion").populate("reservas");
  }

  async findByRangoPrecio(min, max, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const totalItems = await this.model.countDocuments({
      precioPorNoche: { $gte: min, $lte: max },
    });
    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find({
        precioPorNoche: { $gte: min, $lte: max },
      })
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page,
      limit,
      totalItems,
      totalPages,
      items,
    };
  }

  async findByCantidadHuespedes(cantidad, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const totalItems = await this.model.countDocuments({
      cantHuespedesMax: { $gte: cantidad },
    });
    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find({
        cantHuespedesMax: { $gte: cantidad },
      })
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page,
      limit,
      totalItems,
      totalPages,
      items,
    };
  }

  async findByCaracteristicas(caracteristicas, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const caracteristicasArray = Array.isArray(caracteristicas)
      ? caracteristicas
      : [caracteristicas];

    const totalItems = await this.model.countDocuments({
      caracteristicas: { $all: caracteristicasArray },
    });
    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find({
        caracteristicas: { $all: caracteristicasArray },
      })
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page,
      limit,
      totalItems,
      totalPages,
      items,
    };
  }

  async findByUbicacion(ciudad, pais, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const totalItems = await this.model.countDocuments({
      $and: [
        { "direccion.ciudad.nombre": ciudad },
        { "direccion.ciudad.pais.nombre": pais },
      ],
    });

    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find({
        $and: [
          { "direccion.ciudad.nombre": ciudad },
          { "direccion.ciudad.pais.nombre": pais },
        ],
      })
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page,
      limit,
      totalItems,
      totalPages,
      items,
    };
  }

  async findByMultipleFilters(filters, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    const totalItems = await this.model.countDocuments(filters);
    const totalPages = Math.ceil(totalItems / limit);

    const items = await this.model
      .find(filters)
      .skip(skip)
      .limit(limit)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return {
      page: parseInt(page),
      limit: parseInt(limit),
      totalItems,
      totalPages,
      items,
    };
  }

  async create(alojamiento) {
    const nuevo = new this.model(alojamiento);
    await nuevo.save();

    const populated = await this.model
      .findById(nuevo._id)
      .populate("anfitrion")
      .populate("reservas")
      .lean();

    return populated;
  }
}