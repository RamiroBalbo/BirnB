import { describe, expect, jest, test } from "@jest/globals";
import { Alojamiento } from "../../../models/entidades/Alojamiento.js";
import {Moneda} from "../../../models/entidades/enums/Moneda.js";
import {Caracteristica} from "../../../models/entidades/enums/Caracteristica.js";

describe("Clase Alojamiento - Pruebas Básicas", () => {
  const datosBasicos = {
    anfitrion: "Juan Pérez",
    nombre: "Cabaña en el bosque",
    descripcion: "Acogedora cabaña con vista al bosque",
    precioPorNoche: 80,
    moneda: Moneda.PESO_ARG,
    horarioCheckIn: "10:00",
    horarioCheckOut: "14:00",
    direccion: {
      ciudad: "Bariloche",
      pais: "Argentina",
    },
    cantHuespedesMax: 4,
    caracteristicas: [Caracteristica.WIFI, Caracteristica.ESTACIONAMIENTO],
    reservas: [],
    fotos: [],
  };

  test("debería crear una instancia correctamente", () => {
    const alojamiento = new Alojamiento(datosBasicos);
    expect(alojamiento).toBeInstanceOf(Alojamiento);
    expect(alojamiento.nombre).toBe("Cabaña en el bosque");
    expect(alojamiento.precioPorNoche).toBe(80);
  });
});
//   test("debería estar disponible cuando no tiene reservas", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     const rangoFechas = {
//       fechaInicio: new Date("2023-11-01"),
//       fechaFin: new Date("2023-11-10"),
//     };
//     expect(alojamiento.estasDisponibleEn(rangoFechas)).toBe(true);
//   });

//   test("debería tener las características correctas", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     expect(alojamiento.tenesCaracteristica(WIFI)).toBe(true);
//     expect(alojamiento.tenesCaracteristica(ESTACIONAMIENTO)).toBe(true);
//     expect(alojamiento.tenesCaracteristica(PISCINA)).toBe(false);
//   });

//   test("debería aceptar huéspedes según capacidad máxima", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     expect(alojamiento.puedenAlojarse(3)).toBe(true);
//     expect(alojamiento.puedenAlojarse(4)).toBe(true);
//     expect(alojamiento.puedenAlojarse(5)).toBe(false);
//   });

//   test("debería determinar si el precio está en un rango", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     expect(alojamiento.tuPrecioEstaDentroDe(50, 100)).toBe(true);
//     expect(alojamiento.tuPrecioEstaDentroDe(80, 100)).toBe(true);
//     expect(alojamiento.tuPrecioEstaDentroDe(90, 120)).toBe(false);
//   });

//   test("debería devolver false si la cantidad de huéspedes es 0 o negativa", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     expect(alojamiento.puedenAlojarse(0)).toBe(false);
//     expect(alojamiento.puedenAlojarse(-2)).toBe(false);
//   });

//   test("debería devolver false si el rango de precio es inválido", () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     expect(alojamiento.tuPrecioEstaDentroDe(100, 50)).toBe(false);
//   });
// });

// describe("Alojamiento con reservas", () => {
//   const datosConReserva = {
//     anfitrion: "Juan Pérez",
//     nombre: "Cabaña con reserva",
//     precioPorNoche: 100,
//     moneda: "USD",
//     direccion: {
//       ciudad: "Bariloche",
//       pais: "Argentina",
//     },
//     cantHuespedesMax: 4,
//     reservas: [{
//       fechaInicio: new Date("2023-11-05"),
//       fechaFin: new Date("2023-11-08"),
//       ocupaElRango: function(rango) {
//         return this.fechaInicio <= rango.fechaFin && 
//                this.fechaFin >= rango.fechaInicio;
//       }
//     }]
//   };

//   test("debería estar NO disponible si hay una reserva que se superpone", () => {
//     const alojamiento = new Alojamiento(datosConReserva);
//     const rangoFechas = {
//       fechaInicio: new Date("2023-11-06"),
//       fechaFin: new Date("2023-11-09"),
//     };
//     expect(alojamiento.estasDisponibleEn(rangoFechas)).toBe(false);
//   });

//   test("debería estar disponible si el rango no se superpone", () => {
//     const alojamiento = new Alojamiento(datosConReserva);
//     const rangoFechas = {
//       fechaInicio: new Date("2023-11-09"),
//       fechaFin: new Date("2023-11-12"),
//     };
//     expect(alojamiento.estasDisponibleEn(rangoFechas)).toBe(true);
//   });