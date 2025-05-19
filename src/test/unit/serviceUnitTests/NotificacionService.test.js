import { NotificacionService } from "../../../services/NotificacionService.js"
import { NotFoundError, AtributosNoValidosException, CreationError, ConflictError } from "../../../exceptions/ErroresComunes.js"
import { NotificationAlreadyReadError, NotificationDoesNotBelongToUserError } from "../../../exceptions/NotificacionException.js"
import { UsuarioNotFoundException } from "../../../exceptions/UsuarioExceptions.js"
import { beforeEach, describe, expect, it, jest } from '@jest/globals';


describe("Testeo de la capa de SERVICE - Notificacion", () => {
  let service, mockRepo

  const mockNotificacion = {
    id: "507f1f77bcf86cd799439011",
    mensaje: "Hola",
    usuario: "507f1f77bcf86cd799433456",
    leida: false,
    fechaAlta: new Date(),
    fechaLeida: null
  }

  beforeEach(() => {
    mockRepo = {
      findAllByFilter: jest.fn(),
      countAllByFilter: jest.fn(),
      findById: jest.fn(),
      findByUser: jest.fn(),
      update: jest.fn(),
      save: jest.fn()
    }

    service = new NotificacionService(mockRepo)
  })

  describe("findByUserWithFiltro", () => {
    test("devuelve notificaciones paginadas correctamente", async () => {
      mockRepo.findAllByFilter.mockResolvedValue([mockNotificacion])
      mockRepo.countAllByFilter.mockResolvedValue(1)

      const result = await service.findByUserWithFiltro("507f1f77bcf86cd799433456")

      expect(result.page).toBe(1)
      expect(result.limit).toBe(10)
      expect(result.total).toBe(1)
      expect(result.data[0].id).toBe("507f1f77bcf86cd799439011")
    })

    test("lanza error si el userId es inválido", async () => {
      await expect(service.findByUserWithFiltro("")).rejects.toThrow(AtributosNoValidosException)
    })

    test("lanza error si alguna notificación no tiene usuario", async () => {
      mockRepo.findAllByFilter.mockResolvedValue([{ ...mockNotificacion, usuario: null }])
      await expect(service.findByUserWithFiltro("507f1f77bcf86cd799433456")).rejects.toThrow(UsuarioNotFoundException)
    })
  })

  describe("findById", () => {
    test("devuelve la notificación correctamente", async () => {
      mockRepo.findById.mockResolvedValue(mockNotificacion)
      const result = await service.findById("507f1f77bcf86cd799439011")
      expect(result.id).toBe("507f1f77bcf86cd799439011")
    })

    test("lanza error si no se encuentra la notificación", async () => {
      mockRepo.findById.mockResolvedValue(null)
      await expect(service.findById("507f1f77bcf86cd799439011")).rejects.toThrow(NotFoundError)
    })

    test("lanza error si el id es inválido", async () => {
      await expect(service.findById("")).rejects.toThrow(AtributosNoValidosException)
    })
  })

  describe("marcarNotificacionComoLeida", () => {
    test("marca la notificación como leída si todo es válido", async () => {
      const noti = { ...mockNotificacion, marcarComoLeida: jest.fn(), usuario: "507f1f77bcf86cd799433456", leida: false }
      mockRepo.findByUser.mockResolvedValue(noti)
      mockRepo.update.mockResolvedValue({ ...noti, leida: true })

      const result = await service.marcarNotificacionComoLeida("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")
      expect(result.leida).toBe(true)
    })

    test("lanza error si ya está leída", async () => {
      const noti = { ...mockNotificacion, leida: true }
      mockRepo.findByUser.mockResolvedValue(noti)

      await expect(service.marcarNotificacionComoLeida("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")).rejects.toThrow(NotificationAlreadyReadError)
    })

    test("lanza error si no pertenece al usuario", async () => {
      const noti = { ...mockNotificacion, usuario: "otroUser" }
      mockRepo.findByUser.mockResolvedValue(noti)

      await expect(service.marcarNotificacionComoLeida("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")).rejects.toThrow(NotificationDoesNotBelongToUserError)
    })

    test("lanza error si no se encuentra", async () => {
      mockRepo.findByUser.mockResolvedValue(null)
      await expect(service.marcarNotificacionComoLeida("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")).rejects.toThrow(NotFoundError)
    })
  })

  describe("create", () => {
    test("crea una notificación correctamente", async () => {
      const nueva = { mensaje: "Hola", usuario: "507f1f77bcf86cd799433456" }
      mockRepo.save.mockResolvedValue({ ...mockNotificacion })

      const result = await service.create(nueva)
      expect(result.mensaje).toBe("Hola")
    })

    test("lanza error si faltan datos", async () => {
      await expect(service.create({ mensaje: "", usuario: "" })).rejects.toThrow(AtributosNoValidosException)
    })

    test("lanza error si no se puede guardar", async () => {
      mockRepo.save.mockResolvedValue(null)
      await expect(service.create({ mensaje: "Hola", usuario: "507f1f77bcf86cd799433456" })).rejects.toThrow(CreationError)
    })
  })

  describe("findByUser", () => {
    test("devuelve una notificación si es válida", async () => {
      mockRepo.findByUser.mockResolvedValue(mockNotificacion)
      const result = await service.findByUser("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")
      expect(result.id).toBe("507f1f77bcf86cd799439011")
    })

    test("lanza error si la notificación no existe", async () => {
      mockRepo.findByUser.mockResolvedValue(null)
      await expect(service.findByUser("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")).rejects.toThrow(NotFoundError)
    })

    test("lanza error si el usuario no está en la notificación", async () => {
      mockRepo.findByUser.mockResolvedValue({ ...mockNotificacion, usuario: null })
      await expect(service.findByUser("507f1f77bcf86cd799433456", "507f1f77bcf86cd799439011")).rejects.toThrow(UsuarioNotFoundException)
    })
  })
})
