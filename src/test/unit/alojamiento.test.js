// import { Alojamiento } from "../../models/entidades/Alojamiento";

// // Empecemos con pruebas básicas del constructor y propiedades
// describe('Clase Alojamiento - Pruebas Básicas', () => {
//   // Datos básicos para crear un alojamiento
//   const datosBasicos = {
//     anfitrion: "Juan Pérez", // String por simplicidad (en realidad sería un objeto Usuario)
//     nombre: "Cabaña en el bosque",
//     descripcion: "Acogedora cabaña con vista al bosque",
//     precioPorNoche: 80,
//     moneda: "USD",
//     horarioCheckIn: "15:00",
//     horarioCheckOut: "11:00",
//     direccion: { ciudad: "Bariloche", pais: "Argentina" }, // Objeto simple por ahora
//     cantHuespedesMax: 4,
//     caracteristicas: ["wifi", "chimenea"],
//     reservas: [], // Array vacío inicialmente
//     fotos: [] // Array vacío inicialmente
//   };

//   // Test 1: Creación básica del alojamiento
//   test('debería crear una instancia de Alojamiento correctamente', () => {
//     const alojamiento = new Alojamiento(datosBasicos);
    
//     // Verificamos que se creó la instancia
//     expect(alojamiento).toBeInstanceOf(Alojamiento);
    
//     // Verificamos algunas propiedades básicas
//     expect(alojamiento.nombre).toBe("Cabaña en el bosque");
//     expect(alojamiento.precioPorNoche).toBe(80);
//   });

//   // Test 2: Disponibilidad sin reservas
//   test('debería estar disponible cuando no tiene reservas', () => {
//     const alojamiento = new Alojamiento(datosBasicos);
//     const rangoFechas = {
//       fechaInicio: new Date('2023-11-01'),
//       fechaFin: new Date('2023-11-10')
//     };
    
//     // Como no hay reservas, siempre debería estar disponible
//     expect(alojamiento.estasDisponibleEn(rangoFechas)).toBe(true);
//   });

//   // Test 3: Verificación de características
//   test('debería tener las características correctas', () => {
//     const alojamiento = new Alojamiento(datosBasicos);
    
//     // Verificamos características existentes
//     expect(alojamiento.tenesCaracteristica("wifi")).toBe(true);
//     expect(alojamiento.tenesCaracteristica("chimenea")).toBe(true);
    
//     // Verificamos característica que no existe
//     expect(alojamiento.tenesCaracteristica("piscina")).toBe(false);
//   });

//   // Test 4: Capacidad de huéspedes
//   test('debería aceptar huéspedes según capacidad máxima', () => {
//     const alojamiento = new Alojamiento(datosBasicos);
    
//     // Caso dentro de la capacidad
//     expect(alojamiento.puedenAlojarse(3)).toBe(true); // 3 < 4
//     expect(alojamiento.puedenAlojarse(4)).toBe(true); // 4 == 4
    
//     // Caso que excede capacidad
//     expect(alojamiento.puedenAlojarse(5)).toBe(false); // 5 > 4
//   });

//   // Test 5: Rango de precios
//   test('debería determinar si el precio está en un rango', () => {
//     const alojamiento = new Alojamiento(datosBasicos);
    
//     // Precio dentro del rango
//     expect(alojamiento.tuPrecioEstaDentroDe(50, 100)).toBe(true); // 80 está entre 50-100
    
//     // Precio en el límite inferior
//     expect(alojamiento.tuPrecioEstaDentroDe(80, 100)).toBe(true); // 80 es el límite inferior
    
//     // Precio fuera del rango
//     expect(alojamiento.tuPrecioEstaDentroDe(90, 120)).toBe(false); // 80 < 90
//   });
// });