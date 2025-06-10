import axios from 'axios';

const BACKEND_URL = 'http://localhost:3000'

export const loginUsuario = async (email, password) => {
    try {
        const response = await axios.post(`${BACKEND_URL}/usuario/login`, {
            email,
            password
        });

        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.mensaje || 'Error al iniciar sesión');
    }
}

export const registrarUsuario = async (email, password, nombre) => {
    try {
        const response = await axios.post(`${BACKEND_URL}/usuario/signup`, {
            nombre,
            email, 
            password
        });

        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.mensaje || 'Error al crear la cuenta');
    }
}