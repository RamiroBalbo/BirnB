// import { ApiError } from '../utils/ApiError.js';

// /**
//  * Valida que los parámetros de consulta sean correctos
//  * @throws {ApiError} Si algún parámetro es inválido
//  */
// export const validateFilters = (req, res, next) => {
//   const { precioMin, precioMax, page, pageSize } = req.query;
//   const errors = [];

//   if (precioMin && isNaN(precioMin)) errors.push("precioMin debe ser un número");
//   if (precioMax && isNaN(precioMax)) errors.push("precioMax debe ser un número");
//   if (page && isNaN(page)) errors.push("page debe ser un número");
//   if (pageSize && isNaN(pageSize)) errors.push("pageSize debe ser un número");

//   if (errors.length > 0) {
//     throw new ApiError(400, "Parámetros inválidos", { errors });
//   }

//   next(); // Si todo está OK, pasa al controlador
// };