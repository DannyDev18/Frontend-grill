/**
 * Formatea un número como moneda colombiana
 */
export const formatearPrecio = (precio: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(precio);
};

/**
 * Valida un número de teléfono
 */
export const validarTelefono = (telefono: string): boolean => {
  const telefonoLimpio = telefono.replace(/\D/g, '');
  return telefonoLimpio.length >= 8;
};

/**
 * Limpia un número de teléfono dejando solo dígitos
 */
export const limpiarTelefono = (telefono: string): string => {
  return telefono.replace(/\D/g, '');
};

/**
 * Genera un enlace de WhatsApp con mensaje
 */
export const generarEnlaceWhatsApp = (numero: string, mensaje: string): string => {
  const numeroLimpio = limpiarTelefono(numero);
  const mensajeCodificado = encodeURIComponent(mensaje);
  return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
};

/**
 * Valida si una cadena de texto no está vacía
 */
export const validarTextoRequerido = (texto: string): boolean => {
  return texto.trim().length > 0;
};

/**
 * Capitaliza la primera letra de cada palabra
 */
export const capitalizarTexto = (texto: string): string => {
  return texto
    .toLowerCase()
    .split(' ')
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(' ');
};

/**
 * Trunca un texto a una longitud específica
 */
export const truncarTexto = (texto: string, longitud: number): string => {
  if (texto.length <= longitud) return texto;
  return texto.substring(0, longitud) + '...';
};

/**
 * Calcula el tiempo estimado de preparación basado en la cantidad de items
 */
export const calcularTiempoEstimado = (cantidadItems: number): string => {
  const tiempoBase = 20; // minutos
  const tiempoExtra = Math.ceil(cantidadItems / 3) * 5; // 5 minutos extra cada 3 items
  const tiempoTotal = tiempoBase + tiempoExtra;
  
  if (tiempoTotal <= 60) {
    return `${tiempoTotal} minutos`;
  } else {
    const horas = Math.floor(tiempoTotal / 60);
    const minutos = tiempoTotal % 60;
    return `${horas}h ${minutos}min`;
  }
};