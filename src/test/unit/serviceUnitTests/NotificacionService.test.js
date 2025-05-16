// NotificacionService.test.js
import { NotificacionService } from "../../../services/NotificacionService.js"
import { NotFoundError, CreationError, AtributosNoValidosException } from "../../../exceptions/ErroresComunes.js"
import { Notificacion } from "../../../models/entidades/Notificacion.js"
import { jest } from '@jest/globals'

const mockRepo = {
  findAllByFilter: jest.fn(),
  countAll: jest.fn(),
  findById: jest.fn(),
  findByUser: jest.fn(),
  update: jest.fn(),
  save: jest.fn()
}

describe("Testeo de la capa de Service - Notificacion", () => {
  let service
  const userId = 1
  const notiId = 10
  const notiBase = {
    id: notiId,
    mensaje: "Mensaje",
    usuario: userId,
    fechaAlta: new Date(),
    leida: false,
    fechaLeida: null
  }

  beforeEach(() => {
    service = new NotificacionService(mockRepo)
    jest.clearAllMocks()
  })

  test("findAllByUser devuelve lista paginada", async () => {
    mockRepo.findAllByFilter.mockResolvedValue([notiBase])
    mockRepo.countAll.mockReturnValue(1)

    const result = await service.findAllByUser(userId)

    expect(result.data.length).toBe(1)
    expect(result.total).toBe(1)
    expect(mockRepo.findAllByFilter).toHaveBeenCalledWith({ usuario: userId }, 1, 10)
  })

  test("findLeidasByUser lanza error si no encuentra notificaciones", async () => {
    mockRepo.findAllByFilter.mockResolvedValue(null)

    await expect(service.findLeidasByUser(userId)).rejects.toThrow(NotFoundError)
  })

  test("findNoLeidasByUser devuelve notificaciones no leidas", async () => {
    mockRepo.findAllByFilter.mockResolvedValue([notiBase])
    mockRepo.countAll.mockReturnValue(1)

    const result = await service.findNoLeidasByUser(userId)

    expect(result.data[0].leida).toBe(false)
  })

  test("findById devuelve notificacion si existe", async () => {
    mockRepo.findById.mockResolvedValue(notiBase)

    const result = await service.findById(notiId)
    expect(result.id).toBe(notiId)
  })

  test("findById lanza NotFoundError si no encuentra notificacion", async () => {
    mockRepo.findById.mockResolvedValue(null)

    await expect(service.findById(notiId)).rejects.toThrow(NotFoundError)
  })

  test("findByUser devuelve notificacion correctamente", async () => {
    mockRepo.findByUser.mockResolvedValue(notiBase)

    const result = await service.findByUser(userId, notiId)
    expect(result.usuario).toBe(userId)
  })

  test("marcarNotificacionComoLeida cambia estado y llama update", async () => {
    mockRepo.findByUser.mockResolvedValue(notiBase)
    mockRepo.update.mockResolvedValue({ ...notiBase, leida: true })

    const result = await service.marcarNotificacionComoLeida(userId, notiId)

    expect(mockRepo.update).toHaveBeenCalled()
    expect(result.leida).toBe(true)
  })

    test("create guarda y devuelve notificacion nueva", async () => {
    const notificacionData = {
      mensaje: "Nueva notificación",
      userId: userId,
      usuario: `${userId}`
    }

    const mockGuardada = {
      id: 123,
      mensaje: "Nueva notificación",
      usuario: userId,
      fechaAlta: new Date(),
      leida: false,
      fechaLeida: null
    }

    mockRepo.save.mockResolvedValue(mockGuardada)

    const result = await service.create(notificacionData)

    expect(mockRepo.save).toHaveBeenCalled()
    expect(result.mensaje).toBe("Nueva notificación")
  })


  test("create lanza AtributosNoValidosException si datos inválidos", async () => {
    const notificacionData = {
      mensaje: "",
      usuario: ""
    }

    await expect(service.create(notificacionData)).rejects.toThrow(AtributosNoValidosException)
  })

  test("create lanza CreationError si no se puede guardar", async () => {
    const notificacionData = {
      mensaje: "Fallo al guardar",
      userId: userId,
      usuario: `${userId}`
    }

    mockRepo.save.mockResolvedValue(null)

    await expect(service.create(notificacionData)).rejects.toThrow(CreationError)
  })
})
