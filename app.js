import { 
  crearEstudiante, 
  fusionarCatalogos, 
  procesarCompra, 
  estadisticas, 
  configFinal 
} from './modulos/barril.js';

let ejecutar = true;

while (ejecutar) {
  const opcion = prompt("¿Qué ejercicio deseas probar? Escribe un número del 1 al 5. (Escribe 'salir' para terminar)");

  if (opcion === null || opcion.toLowerCase() === 'salir') {
    ejecutar = false;
    console.log("Programa finalizado.");
    break;
  }

  if (opcion === '1') {
    console.log("--- EJERCICIO 1 ---");
    const resultado = crearEstudiante("Andres", 4.5, 3.8, 5.0, 4.0);
    console.log(resultado);
  } 
  else if (opcion === '2') {
    console.log("--- EJERCICIO 2 ---");
    const catalogoA = [{ id: 1, nombre: "Curso JavaScript", precio: 40 }, { id: 2, nombre: "Curso HTML", precio: 35 }];
    const catalogoB = [{ id: 3, nombre: "Curso CSS", precio: 30 }];
    console.log(fusionarCatalogos(catalogoA, catalogoB));
  } 
  else if (opcion === '3') {
    console.log("--- EJERCICIO 3 ---");
    const cliente = { nombre: "Carlos", correo: "carlos@correo.com" };
    const productos = [{ nombre: "Laptop", precio: 1000 }, { nombre: "Mouse", precio: 20 }];
    console.log(procesarCompra(cliente, productos));
  } 
  else if (opcion === '4') {
    console.log("--- EJERCICIO 4 ---");
    const jugadores = [
      { nombre: "Ana", stats: { puntos: 20, asistencias: 5 } },
      { nombre: "Luis", stats: { puntos: 15, asistencias: 7 } }
    ];
    console.log(estadisticas(jugadores));
  } 
  else if (opcion === '5') {
    console.log("--- EJERCICIO 5 ---");
    const baseConfig = { modo: "producción", lenguaje: "es", nivel: 1 };
    const extraConfig = { nivel: 2, tema: "oscuro" };
    console.log(configFinal(baseConfig, extraConfig));
  } 
  else {
    alert("Opción no válida. Por favor, ingresa un número del 1 al 5.");
  }
}