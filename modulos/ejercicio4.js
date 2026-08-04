export function estadisticas(jugadores) {
  try {
    if (!Array.isArray(jugadores) || jugadores.length === 0 || !jugadores[0].stats) {
      throw new Error("Error: Estructura de datos inválida.");
    }

    const [{ stats: { puntos: puntosPrimerJugador } }] = jugadores;

    let puntosTotales = 0;
    for (let i = 0; i < jugadores.length; i++) {
      puntosTotales += jugadores[i].stats.puntos;
    }

    const jugadoresProcesados = [...jugadores];

    return {
      puntosPrimerJugador,
      puntosTotales,
      jugadoresProcesados
    };

  } catch (error) {
    console.log(error.message);
  }
}