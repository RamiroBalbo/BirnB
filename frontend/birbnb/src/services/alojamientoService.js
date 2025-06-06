export const getAlojamientosByMultipleFilters = async (filters) => {
    return await fetch(`http://localhost:3000/alojamientos?pais=${filters.pais}&ciudad=${filters.ciudad}&min=${filters.min}&max=${filters.max}&cantidad=${filters.cantidad}&caracteristicas=${filters.caracteristicas}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    }) 
    .then((res) => res.json());
}