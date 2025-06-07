import axios from 'axios';

export const getAlojamientosByMultipleFilters = async (filters) => {
  const response = await axios.get(
    `http://localhost:3000/alojamientos?pais=${filters.pais}&ciudad=${filters.ciudad}&min=${filters.min}&max=${filters.max}&cantidad=${filters.cantidad}&caracteristicas=${filters.caracteristicas}&page=${filters.page}&limit=${filters.limit}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    }
  );
  return response.data;
};