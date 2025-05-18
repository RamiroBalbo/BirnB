import { NotificacionService } from '../../../services/NotificacionService.js'
import { AtributosNoValidosException, NotFoundError, ConflictError } from '../../../exceptions/ErroresComunes.js'
import { UsuarioNotFoundException } from '../../../exceptions/UsuarioExceptions.js'
import { jest } from '@jest/globals'

describe('NotificacionService', () => {
    let notificacionRepoMock
    let service

    beforeEach(() => {
        notificacionRepoMock = {
            findAllByFilter: jest.fn(),
            findById: jest.fn(),
            findByUser: jest.fn(),
            update: jest.fn(),
            save: jest.fn(),
            countAll: jest.fn().mockReturnValue(20)
        }
        service = new NotificacionService(notificacionRepoMock)
    })

    describe('findAllByUser', () => {
        test('lanza AtributosNoValidosException si el ID es inválido', async () => {
            await expect(service.findAllByUser('', 1, 10)).rejects.toThrow(AtributosNoValidosException)
        })

        test('lanza UsuarioNotFoundException si una notificación no tiene usuario', async () => {
            notificacionRepoMock.findAllByFilter.mockResolvedValue([{ id: 1, usuario: null }])
            await expect(service.findAllByUser('123', 1, 10)).rejects.toThrow(UsuarioNotFoundException)
        })

        test('retorna DTOs paginados correctamente', async () => {
            const notis = [{ id: 1, mensaje: 'Hola', usuario: '123', fechaAlta: new Date(), leida: false }]
            notificacionRepoMock.findAllByFilter.mockResolvedValue(notis)
            const result = await service.findAllByUser('123', 1, 10)
            expect(result.data.length).toBe(1)
            expect(result.page).toBe(1)
            expect(result.total_pages).toBe(2)
        })
    })

    describe('findLeidasByUser', () => {
        test('retorna notificaciones leídas', async () => {
            const notis = [{ id: 1, mensaje: 'Hola', usuario: '123', leida: true, fechaAlta: new Date() }]
            notificacionRepoMock.findAllByFilter.mockResolvedValue(notis)
            const result = await service.findLeidasByUser('123', 1, 10)
            expect(result.data[0].leida).toBe(true)
        })
    })

    describe('findNoLeidasByUser', () => {
        test('retorna notificaciones no leídas', async () => {
            const notis = [{ id: 1, mensaje: 'Hola', usuario: '123', leida: false, fechaAlta: new Date() }]
            notificacionRepoMock.findAllByFilter.mockResolvedValue(notis)
            const result = await service.findNoLeidasByUser('123', 1, 10)
            expect(result.data[0].leida).toBe(false)
        })
    })

    describe('findById', () => {
        test('lanza NotFoundError si no se encuentra', async () => {
            notificacionRepoMock.findById.mockResolvedValue(null)
            await expect(service.findById('999')).rejects.toThrow(NotFoundError)
        })

        test('retorna una notificación convertida a DTO', async () => {
            const noti = { id: '1', mensaje: 'Test', usuario: '321', fechaAlta: new Date(), leida: false }
            notificacionRepoMock.findById.mockResolvedValue(noti)
            const result = await service.findById('1')
            expect(result.id).toBe('1')
            expect(result.mensaje).toBe('Test')
        })
    })

    describe('marcarNotificacionComoLeida', () => {
        test('lanza UsuarioNotFoundException si la notificación no tiene usuario', async () => {
            notificacionRepoMock.findByUser.mockResolvedValue({ usuario: null })
            await expect(service.marcarNotificacionComoLeida('1', '1')).rejects.toThrow(UsuarioNotFoundException)
        })

        test('lanza ConflictError si falla la actualización', async () => {
            notificacionRepoMock.findByUser.mockResolvedValue({
                id: '1', mensaje: 'Hola', usuario: '1', fechaAlta: new Date(), leida: false,
                marcarComoLeida: () => ({ id: '1', mensaje: 'Hola', usuario: '1', leida: true })
            })
            notificacionRepoMock.update.mockResolvedValue(null)
            await expect(service.marcarNotificacionComoLeida('1', '1')).rejects.toThrow(ConflictError)
        })

        test('marca una notificación como leída', async () => {
            const noti = {
                id: '1',
                mensaje: 'Hola',
                usuario: '1',
                fechaAlta: new Date(),
                leida: false,
                marcarComoLeida: function () {
                    return { ...this, leida: true, fechaLeida: new Date() }
                }
            }
            notificacionRepoMock.findByUser.mockResolvedValue(noti)
            notificacionRepoMock.update.mockResolvedValue({ ...noti, leida: true, fechaLeida: new Date() })

            const result = await service.marcarNotificacionComoLeida('1', '1')
            expect(result.leida).toBe(true)
        })
    })

    describe('create', () => {
        test('lanza error si el mensaje está vacío', async () => {
            const datos = { mensaje: ' ', usuario: '123' }
            await expect(service.create(datos)).rejects.toThrow(AtributosNoValidosException)
        })

        test('crea una notificación correctamente', async () => {
            const datos = { mensaje: 'Nueva noti', usuario: '123' }
            const mockNoti = { id: '1', ...datos, fechaAlta: new Date(), leida: false }

            notificacionRepoMock.save.mockResolvedValue(mockNoti)

            const result = await service.create(datos)
            expect(result.mensaje).toBe('Nueva noti')
        })
    })
})
