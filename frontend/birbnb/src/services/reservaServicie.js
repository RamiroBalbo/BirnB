import axios from 'axios';

const BACKEND_URL = 'localhost:3000'


export async function saveReserva(reservaData) {
  try {
    const response = await axios.post(`${BACKEND_URL}/reserva`, reservaData)

    return response.data

  } catch (error) {
    const mensajeError = error.response?.data?.message || "Error al crear una reserva";
    throw new Error(mensajeError);
  }
}