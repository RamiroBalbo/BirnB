import { between } from '../../utils/between.js';

export class Alojamiento {
    // Propiedades no persistentes (no van en el schema)
    disponibilidad = null;
    
    // Constructor simplificado (solo propiedades obligatorias)
    constructor({ anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, caracteristicas, reservas, fotos }) {
        this.nombre = nombre
        this.precioPorNoche = precioPorNoche
        this.anfitrion = anfitrion;
        this.descripcion = descripcion || '';
        this.moneda = moneda ||'ARS'; // Valor por defecto
        this.horarioCheckIn = horarioCheckIn;
        this.horarioCheckOut = horarioCheckOut;
        this.direccion = direccion || { ciudad: '', pais: '' };
        this.cantHuespedesMax = cantHuespedesMax || 1; // Valor por defecto
        this.caracteristicas = caracteristicas || [];
        this.reservas = reservas || [];
        this.fotos = fotos || [];   
    }

    // Métodos para establecer propiedades opcionales
    setDescripcion(descripcion) {
        this.descripcion = descripcion;
    }

    setMoneda(moneda) {
        const monedasValidas = ['USD', 'EUR', 'ARS'];
        if (!monedasValidas.includes(moneda)) {
            throw new Error(`Moneda no válida. Las opciones son: ${monedasValidas.join(', ')}`);
        }
        this.moneda = moneda;
    }

    setHorarios(checkIn, checkOut) {
        if (!this.validarFormatoHora(checkIn) || !this.validarFormatoHora(checkOut)) {
            throw new Error('Formato de hora inválido (HH:MM)');
        }
        this.horarioCheckIn = checkIn;
        this.horarioCheckOut = checkOut;
    }

    setDireccion(ciudad, pais, coordenadas = null) {
        this.direccion = { ciudad, pais };
        if (coordenadas) {
            this.direccion.coordenadas = coordenadas;
        }
    }

    setCapacidad(cantHuespedesMax) {
        if (cantHuespedesMax < 1) {
            throw new Error('Debe permitir al menos 1 huésped');
        }
        this.cantHuespedesMax = cantHuespedesMax;
    }

    // Métodos de negocio
    agregarCaracteristica(caracteristica) {
        if (!this.caracteristicas) {
            this.caracteristicas = [];
        }
        const caracteristicasValidas = ['wifi', 'piscina', 'aire acondicionado', 'cocina', 'tv', 'estacionamiento', 'apto mascotas'];
        if (!caracteristicasValidas.includes(caracteristica)) {
            throw new Error(`Característica no válida. Opciones: ${caracteristicasValidas.join(', ')}`);
        }
        this.caracteristicas.push(caracteristica);
    }

    agregarFoto(url, descripcion = '') {
        if (!this.fotos) {
            this.fotos = [];
        }
        this.fotos.push({ url, descripcion });
    }

    agregarReserva(reserva) {
        if (!this.reservas) {
            this.reservas = [];
        }
        this.reservas.push(reserva);
    }

    // Métodos de consulta
    estasDisponibleEn(rangoDeFechas) {
        if (!this.reservas) return true;
        return this.reservas.every(reserva => !reserva.ocupaElRango(rangoDeFechas));
    }

    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return between(this.precioPorNoche, valorMinimo, valorMaximo);
    }

    tenesCaracteristica(caracteristica) {
        if (!this.caracteristicas) return false;
        return this.caracteristicas.includes(caracteristica);
    }

    puedenAlojarse(cantHuespedes) {
        return this.cantHuespedesMax >= cantHuespedes;
    }
}