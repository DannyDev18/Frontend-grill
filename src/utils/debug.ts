// Función temporal para debuggear los productos disponibles
export const debugProductos = async () => {
  try {
    const response = await fetch('http://localhost:8000/api/productos/');
    const productos = await response.json();
    
    console.log('Productos disponibles en el backend:');
    console.table(productos);
    
    return productos;
  } catch (error) {
    console.error('Error al obtener productos del backend:', error);
    return [];
  }
};

// Función para verificar si un producto existe en el backend
export const verificarProducto = async (id: number) => {
  try {
    const response = await fetch(`http://localhost:8000/api/productos/${id}`);
    if (response.ok) {
      const producto = await response.json();
      console.log(`Producto ${id} encontrado:`, producto);
      return producto;
    } else {
      console.log(`Producto ${id} no encontrado. Status: ${response.status}`);
      return null;
    }
  } catch (error) {
    console.error(`Error al verificar producto ${id}:`, error);
    return null;
  }
};