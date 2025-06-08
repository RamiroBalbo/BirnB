import axios from 'axios';

const BACKEND_URL = 'localhost:3000'


export const getAlojamientosByMultipleFilters = async (filters) => {
  const response = await axios.get(
    `http://${BACKEND_URL}/alojamientos?pais=${filters.pais}&ciudad=${filters.ciudad}&min=${filters.min}&max=${filters.max}&cantidad=${filters.cantidad}&caracteristicas=${filters.caracteristicas}&page=${filters.page}&limit=${filters.limit}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    }
  );
  return response.data;
};


export const getAlojamientoById = async (id) => {
  try {
    const response = await axios.get(`https://${BACKEND_URL}/alojamientos/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el alojamiento');
  }
};