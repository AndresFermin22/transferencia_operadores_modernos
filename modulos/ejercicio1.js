export function crearEstudiante(nombre, ...notas) {
  try {
    for (let i = 0; i < notas.length; i++) {
      if (typeof notas[i] !== 'number') {
        throw new Error("Error: Todas las notas deben ser números.");
      }
    }

    const [primeraNota, ...restoNotas] = notas;
    
    let suma = 0;
    for (let i = 0; i < restoNotas.length; i++) {
      suma += restoNotas[i];
    }

    let promedioResto = 0;
    if (restoNotas.length > 0) {
      promedioResto = suma / restoNotas.length;
    }

    return {
      nombre,
      primeraNota,
      promedioResto,
      totalNotas: notas.length
    };

  } catch (error) {
    console.log(error.message);
  }
}