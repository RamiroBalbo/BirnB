// // Versión corregida del archivo errorHandler.js
// export class ApiError extends Error {
//     constructor(statusCode, message, details = {}) {
//         super(message);
//         this.statusCode = statusCode;
//         this.details = details;
//     }
// }

// // Asegúrate de que la exportación sea nombrada (no default)
// export const errorHandler = (err, req, res, next) => {
//     if (err instanceof ApiError) {
//         return res.status(err.statusCode).json({
//             error: err.message,
//             details: err.details
//         });
//     }
//     console.error(err);
//     res.status(500).json({ error: 'Error interno del servidor' });
// };

// // Exporta ambos si los necesitas
// export default { ApiError, errorHandler };