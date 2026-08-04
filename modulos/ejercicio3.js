export function procesarCompra(cliente, productos) {
  try {
    if (!cliente.nombre || !cliente.correo || !Array.isArray(productos) || productos.length === 0) {
      throw new Error("Error: Datos del cliente incompletos o lista de productos inválida.");
    }

    const informacionCliente = { ...cliente };
    const [primerProducto, ...restoProductos] = productos;

    let precioTotal = 0;
    for (let i = 0; i < productos.length; i++) {
      precioTotal += productos[i].precio;
    }

    return {
      cliente: informacionCliente,
      totalProductos: productos.length,
      precioTotal,
      primerProductoAdquirido: primerProducto
    };

  } catch (error) {
    console.log(error.message);
  }
}