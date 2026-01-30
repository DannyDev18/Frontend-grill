import type { Pedido, ItemCarritoType } from '../types';

export const formatearPrecio = (precio: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(precio);
};

export const generarMensajeWhatsApp = (pedido: Pedido): string => {
  const fecha = new Date().toLocaleDateString('es-CO', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  let mensaje = `🍖 *NUEVO PEDIDO - GRILL RESTAURANT* 🍖\n\n`;
  
  mensaje += `📋 *CÓDIGO DEL PEDIDO:* #${pedido.id || 'PENDIENTE'}\n`;
  mensaje += `📅 *FECHA:* ${fecha}\n\n`;
  
  mensaje += `👤 *DATOS DEL CLIENTE:*\n`;
  mensaje += `• Nombre: ${pedido.cliente_nombre}\n`;
  mensaje += `• Teléfono: ${pedido.cliente_telefono}\n\n`;
  
  mensaje += `🛒 *PRODUCTOS PEDIDOS:*\n`;
  let subtotalGeneral = 0;
  
  pedido.items.forEach((item, index) => {
    const precioUnitario = item.precio_unitario || 0;
    const subtotal = item.cantidad * precioUnitario;
    subtotalGeneral += subtotal;
    
    const nombreProducto = item.producto?.nombre || `Producto ID: ${item.producto_id}`;
    
    mensaje += `${index + 1}. *${nombreProducto}*\n`;
    mensaje += `   • Cantidad: ${item.cantidad}\n`;
    mensaje += `   • Precio unitario: ${formatearPrecio(precioUnitario)}\n`;
    mensaje += `   • Subtotal: ${formatearPrecio(subtotal)}\n\n`;
  });
  
  mensaje += `💰 *RESUMEN DEL PEDIDO:*\n`;
  mensaje += `• Subtotal: ${formatearPrecio(subtotalGeneral)}\n`;
  mensaje += `• *TOTAL: ${formatearPrecio(pedido.total || subtotalGeneral)}*\n\n`;
  
  mensaje += `📍 *INFORMACIÓN DE ENTREGA:*\n`;
  mensaje += `⚠️ *IMPORTANTE:* El cliente debe enviar su ubicación exacta por WhatsApp para coordinar la entrega.\n\n`;
  
  mensaje += `💬 *NOTAS ADICIONALES:*\n`;
  mensaje += pedido.notas ? `"${pedido.notas}"` : 'Sin notas adicionales';
  
  mensaje += `\n\n✅ *El pedido ha sido registrado en el sistema y está listo para procesar.*`;
  mensaje += `\n📱 *Por favor, confirme la recepción del pedido y coordine la entrega con el cliente.*`;
  
  return mensaje;
};

export const generarMensajeCarrito = (items: ItemCarritoType[], total: number): string => {
  let mensaje = `🍖 *CONSULTA - GRILL RESTAURANT* 🍖\n\n`;
  
  mensaje += `Hola! Me interesa hacer un pedido con los siguientes productos:\n\n`;
  
  mensaje += `🛒 *PRODUCTOS:*\n`;
  items.forEach((item, index) => {
    const subtotal = item.cantidad * item.producto.precio;
    mensaje += `${index + 1}. *${item.producto.nombre}*\n`;
    mensaje += `   • Cantidad: ${item.cantidad}\n`;
    mensaje += `   • Precio: ${formatearPrecio(item.producto.precio)}\n`;
    mensaje += `   • Subtotal: ${formatearPrecio(subtotal)}\n\n`;
  });
  
  mensaje += `💰 *Total estimado:* ${formatearPrecio(total)}\n\n`;
  mensaje += `¿Podrían confirmar disponibilidad y tiempo de entrega? 🕐`;
  
  return mensaje;
};

export const crearEnlaceWhatsApp = (numeroTelefono: string, mensaje: string): string => {
  // Limpiar el número de teléfono
  const numeroLimpio = numeroTelefono.replace(/[^\d]/g, '');
  
  // Codificar el mensaje para URL
  const mensajeCodificado = encodeURIComponent(mensaje);
  
  return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
};