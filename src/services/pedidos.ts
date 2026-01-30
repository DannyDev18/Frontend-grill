import { fetchApi } from './api';
import type { Pedido, RespuestaPedido } from '../types';

export const pedidosService = {
  // Crear nuevo pedido
  async crearPedido(pedido: Pedido): Promise<RespuestaPedido> {
    return fetchApi<RespuestaPedido>('/api/pedidos/', {
      method: 'POST',
      body: JSON.stringify(pedido),
    });
  },

  // Obtener pedido por ID
  async obtenerPedidoPorId(id: number): Promise<Pedido> {
    return fetchApi<Pedido>(`/api/pedidos/${id}`);
  },

  // Generar enlace de WhatsApp para un pedido existente
  async generarEnlaceWhatsApp(id: number): Promise<{ whatsapp_link: string; mensaje: string; numero_pedido: number }> {
    return fetchApi<{ whatsapp_link: string; mensaje: string; numero_pedido: number }>(`/api/pedidos/${id}/whatsapp`);
  },

  // Obtener todos los pedidos (para administración)
  async obtenerPedidos(filtros?: { skip?: number; limit?: number; estado?: string }): Promise<Pedido[]> {
    const params = new URLSearchParams();
    
    if (filtros?.skip) params.append('skip', filtros.skip.toString());
    if (filtros?.limit) params.append('limit', filtros.limit.toString());
    if (filtros?.estado) params.append('estado', filtros.estado);

    const queryString = params.toString();
    const endpoint = queryString ? `/api/pedidos/?${queryString}` : '/api/pedidos/';
    
    return fetchApi<Pedido[]>(endpoint);
  },
};