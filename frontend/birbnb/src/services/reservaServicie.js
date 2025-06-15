import axios from 'axios';

const BACKEND_URL = 'http://localhost:3000'


export async function saveReserva(reservaData) {
  try {
    const response = await axios.post(`${BACKEND_URL}/reserva`, reservaData)

    return response.data

  } catch (error) {
    const mensajeError = error.response?.data?.message || "Error al crear una reserva";
    throw new Error(mensajeError);
  }
}
export async function ConsultarDisponibilidad(reservaData, id) {
  try {  
    const response = await axios.get(`${BACKEND_URL}/alojamiento/${id}/disponible`, {
      params: reservaData
    });
    return response.data;
  } catch (error) {
    const mensajeError = error.response?.data?.message || "Error consultar disponibilidad del alojamiento";
    throw new Error(mensajeError);
  }
}