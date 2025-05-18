// ReservaService.test.js
import {ReservaConflict, ReservaNotFound, ReservaValidationError} from '../../../exceptions/ReservaException.js';
import {beforeEach, describe, expect, it, jest} from '@jest/globals';
import {ReservaService} from "../../../services/ReservaService.js";


const mockReservaRepository = {
    findById: jest.fn(),
    update: jest.fn(),
    findAllByUserId: jest.fn(), // Añadido
    countAllByUserId: jest.fn() // Añadido
}
const mockAlojamientoRepository = {
    findById: jest.fn()
}
const mockUsuarioRepository = {}

describe('ReservaService - update method', () => {
    let reservaService

    beforeEach(() => {
        reservaService = new ReservaService(
            mockReservaRepository,
            mockAlojamientoRepository,
            mockUsuarioRepository
        )
    })

    it('Debe actualizar la reserva si se proporcionan entradas válidas', async () => {
        const mockAlojamiento = {
            id: 1,
            estasDisponibleEn: jest.fn().mockReturnValue(true),
            puedenAlojarse: jest.fn().mockReturnValue(true),
        };

        const mockReserva = {
            id: 1,
            alojamiento: 1, // ID del alojamiento en lugar del objeto
            rangoFechas: {fechaInicio: '2023-12-01', fechaFin: '2023-12-10'},
            cantHuespedes: 2,
        }

        mockReservaRepository.findById.mockResolvedValue(mockReserva);
        mockAlojamientoRepository.findById.mockResolvedValue(mockAlojamiento);

        const updatedReserva = {
            ...mockReserva,
            rangoFechas: {fechaInicio: '2024-01-01', fechaFin: '2024-01-05'},
            cantHuespedes: 4,
        }

        mockReservaRepository.update.mockResolvedValue(updatedReserva);

        const result = await reservaService.update(1, {
            rangoFechas: updatedReserva.rangoFechas,
            cantHuespedes: updatedReserva.cantHuespedes,
        })

        expect(mockReservaRepository.findById).toHaveBeenCalledWith(1)
        expect(mockAlojamientoRepository.findById).toHaveBeenCalledWith(1)
        expect(mockReservaRepository.update).toHaveBeenCalledWith(expect.objectContaining(updatedReserva))
        expect(result).toEqual(reservaService.toDTO(updatedReserva))
    })

    // También necesitamos actualizar los otros tests
    it('Debería lanzar ReservaConflict si las nuevas fechas no están disponibles', async () => {
        const mockAlojamiento = {
            id: 1,
            estasDisponibleEn: jest.fn().mockReturnValue(false),
            puedenAlojarse: jest.fn().mockReturnValue(true),
        };

        const mockReserva = {
            id: 1,
            alojamiento: 1,
            rangoFechas: {fechaInicio: '2023-12-01', fechaFin: '2023-12-10'},
        }

        mockReservaRepository.findById.mockResolvedValue(mockReserva)
        mockAlojamientoRepository.findById.mockResolvedValue(mockAlojamiento);

        await expect(
            reservaService.update(1, {
                rangoFechas: {fechaInicio: '2024-01-01', fechaFin: '2024-01-05'},
            })
        ).rejects.toThrow(ReservaConflict);

        expect(mockAlojamiento.estasDisponibleEn).toHaveBeenCalledWith({
            fechaInicio: '2024-01-01',
            fechaFin: '2024-01-05',
        })
    })

    it('Debería lanzar ReservaConflict si el número de huéspedes excede la capacidad de alojamiento', async () => {
        const mockAlojamiento = {
            id: 1,
            estasDisponibleEn: jest.fn().mockReturnValue(true),
            puedenAlojarse: jest.fn().mockReturnValue(false),
        };

        const mockReserva = {
            id: 1,
            alojamiento: 1,
            rangoFechas: {fechaInicio: '2023-12-01', fechaFin: '2023-12-10'},
        }

        mockReservaRepository.findById.mockResolvedValue(mockReserva)
        mockAlojamientoRepository.findById.mockResolvedValue(mockAlojamiento);

        await expect(
            reservaService.update(1, {cantHuespedes: 5})
        ).rejects.toThrow(ReservaConflict)

        expect(mockAlojamiento.puedenAlojarse).toHaveBeenCalledWith(5)
    })

})

describe('ReservaService - findAllByUserId method', () => {
    let reservaService;

    beforeEach(() => {
        reservaService = new ReservaService(
            mockReservaRepository,
            mockAlojamientoRepository,
            mockUsuarioRepository
        )
    })

    it('Debe devolver las reservas si se proporciona una identificación de usuario válida', async () => {
        const mockUserId = 1;
        const paginacion = {page: 1, limit: 2}

        const mockReservas = [
            {
                id: 1,
                alojamiento: {id: 10},
                huespedReservador: {id: 1},
                cantidadHuespedes: 2,
                rangoFechas: {fechaInicio: '2024-01-01', fechaFin: '2024-01-05'},
                precioPorNoche: 100
            },
            {
                id: 2,
                alojamiento: {id: 11},
                huespedReservador: {id: 1},
                cantidadHuespedes: 3,
                rangoFechas: {fechaInicio: '2024-02-01', fechaFin: '2024-02-05'},
                precioPorNoche: 150
            },
        ];

        mockReservaRepository.findAllByUserId.mockResolvedValue(mockReservas)
        mockReservaRepository.countAllByUserId.mockResolvedValue(10)

        const result = await reservaService.findAllByUserId(mockUserId, paginacion)

        expect(mockReservaRepository.findAllByUserId).toHaveBeenCalledWith(mockUserId, paginacion)
        expect(mockReservaRepository.countAllByUserId).toHaveBeenCalledWith(mockUserId)
        expect(result.page).toBe(1)
        expect(result.limit).toBe(2)
        expect(result.total).toBe(10)
        expect(result.total_pages).toBe(5)
        expect(result.data).toEqual(mockReservas.map(reserva => reservaService.toDTO(reserva)))
    })

})