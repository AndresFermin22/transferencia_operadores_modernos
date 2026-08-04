export function fusionarCatalogos(a, b) {
  try {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      throw new Error("Error: Ambos parámetros deben ser arreglos.");
    }

    const nuevoCatalogo = [...a, ...b];

    for (let i = 0; i < nuevoCatalogo.length; i++) {
      for (let j = 0; j < nuevoCatalogo.length - 1; j++) {
        if (nuevoCatalogo[j].precio > nuevoCatalogo[j + 1].precio) {
          const temporal = nuevoCatalogo[j];
          nuevoCatalogo[j] = nuevoCatalogo[j + 1];
          nuevoCatalogo[j + 1] = temporal;
        }
      }
    }

    return nuevoCatalogo;

  } catch (error) {
    console.log(error.message);
  }
}