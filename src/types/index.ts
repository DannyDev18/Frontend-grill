// Tipos para los productos
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagen_url?: string;
  disponible: boolean;
}

// Tipos para los items del pedido
export interface ItemPedido {
  id?: number;
  producto_id: number;
  cantidad: number;
  precio_unitario?: number;
  subtotal?: number;
  producto?: {
    id: number;
    nombre: string;
  };
}

// Tipos para el pedido completo
export interface Pedido {
  id?: number;
  cliente_nombre: string;
  cliente_telefono: string;
  total?: number;
  estado?: 'pendiente' | 'procesando' | 'enviado' | 'entregado' | 'cancelado';
  fecha_creacion?: string;
  notas?: string;
  items: ItemPedido[];
}

// Respuesta del servidor al crear un pedido
export interface RespuestaPedido {
  pedido: Pedido;
  whatsapp_link: string;
  mensaje_whatsapp: string;
}

// Item del carrito (usado en el frontend)
export interface ItemCarritoType {
  producto: Producto;
  cantidad: number;
}

// Filtros para productos
export interface FiltrosProducto {
  categoria?: string;
  disponible?: boolean;
  skip?: number;
  limit?: number;
}

// Respuesta de API con error
export interface ErrorAPI {
  detail: string;
}