import { z } from "zod"
import { Moneda } from '../models/entidades/enums/Moneda.js';
import { EstadoReserva } from "../models/entidades/enums/EstadoReserva.js";
import { TipoUsuario } from '../models/entidades/enums/TipoUsuario.js';
import {Caracteristica} from '../models/entidades/enums/Caracteristica.js';
import {paginacionSchema} from "./paginacionSchema.js";
export const crearReservaSchema =  z.object({
        fechaAlta: z.string(),
        huespedReservador: z.object({
          nombre: z.string(),
          email: z.string().email(),
          tipo: z.enum([TipoUsuario.HUESPED, TipoUsuario.ANFITRION])
        }),
        cantHuespedes: z.number().int().positive(),
        alojamiento: z.object({
          nombre: z.string(),
          descripcion: z.string(),
          precioPorNoche: z.number().positive(),
          moneda: z.enum([Moneda.DOLAR_USA, Moneda.PESO_ARG, Moneda.REALES]),
          horarioCheckIn: z.string(),
          horarioCheckOut: z.string(),
          cantHuespedes: z.number().int().positive(),
          caracteristicas: z.array(z.enum([
            Caracteristica.WIFI,
            Caracteristica.PISCINA,
            Caracteristica.MASCOTAS_PERMITIDAS,
            Caracteristica.ESTACIONAMIENTO
          ])),
          reservas: z.array(z.any()),
          fotos: z.array(z.object({
            descripcion: z.string(),
            path: z.string()
          })),
          direccion: z.object({
            calle: z.string(),
            altura: z.string(),
            ciudad: z.object({
              nombre: z.string(),
              pais: z.object({
                nombre: z.string()
              })
            }),
            lat: z.string(),
            long: z.string()
          })
        }),
        rangoFechas: z.object({
          fechaInicio: z.string(),
          fechaFin: z.string()
        }),
        precioPorNoche: z.number().positive(),
        estado: z.enum([
          EstadoReserva.PENDIENTE,
          EstadoReserva.CONFIRMADA,
          EstadoReserva.CANCELADA
        ]).optional()
      });

export const obtenerHistorialSchema = paginacionSchema.merge({
    params: z.object({
        idSchema: z.coerce.number().int().positive()
    })
})