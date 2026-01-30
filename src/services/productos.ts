import { fetchApi } from './api';
import type { Producto, FiltrosProducto } from '../types';

export const productosService = {
  // Obtener todos los productos
  async obtenerProductos(filtros?: FiltrosProducto): Promise<Producto[]> {
    const params = new URLSearchParams();
    
    if (filtros?.categoria) params.append('categoria', filtros.categoria);
    if (filtros?.disponible !== undefined) params.append('disponible', filtros.disponible.toString());
    if (filtros?.skip) params.append('skip', filtros.skip.toString());
    if (filtros?.limit) params.append('limit', filtros.limit.toString());

    const queryString = params.toString();
    const endpoint = queryString ? `/api/productos/?${queryString}` : '/api/productos/';
    
    return fetchApi<Producto[]>(endpoint);
  },

  // Obtener producto por ID
  async obtenerProductoPorId(id: number): Promise<Producto> {
    return fetchApi<Producto>(`/api/productos/${id}`);
  },

  // Obtener categorías disponibles
  async obtenerCategorias(): Promise<string[]> {
    return fetchApi<string[]>('/api/productos/categorias/');
  },
};