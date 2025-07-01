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
        if(error.response) {
            throw error.response.data
        } else {
            throw new Error("Error de conexión al servidor")
        }       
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
        if(error.response) {
            throw error.response.data
        } else {
            throw new Error("Error de conexión al servidor")
        }       
    }
}