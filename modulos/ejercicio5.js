export function configFinal(...configs) {
  try {
    let configuracionFinal = {};

    for (let i = 0; i < configs.length; i++) {
      if (typeof configs[i] !== 'object' || Array.isArray(configs[i]) || configs[i] === null) {
        throw new Error("Error: Se recibió una configuración que no es un objeto válido.");
      }
      
      configuracionFinal = { ...configuracionFinal, ...configs[i] };
    }

    return {
      ...configuracionFinal,
      validacion: true
    };

  } catch (error) {
    console.log(error.message);
    return { validacion: false };
  }
}