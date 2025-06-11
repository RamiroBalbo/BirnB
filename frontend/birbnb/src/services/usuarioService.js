import axios from 'axios';

const BACKEND_URL = 'localhost:3000'

export const loginUsuario = async (email, password) => {
    const url = `http://${BACKEND_URL}/usuario/login`

    try {
        const response = await axios.post(url, {
            email,
            password
        });

        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.mensaje || 'Error al iniciar sesión');
    }
}

export const registrarUsuario = async (email, password, nombre) => {
    const url = `http://${BACKEND_URL}/usuario/signup`

    try {
        const response = await axios.post(url, {
            nombre,
            email, 
            password
        });

        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.mensaje || 'Error al crear la cuenta');
    }
}