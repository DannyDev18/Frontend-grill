import { useState, useEffect } from 'react';
import { productosService } from '../services';
import type { Producto } from '../types';

interface UseProductosReturn {
  productos: Producto[];
  cargando: boolean;
  error: string | null;
  recargar: () => void;
}

export const useProductos = (): UseProductosReturn => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await productosService.obtenerProductos();
      setProductos(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar productos';
      setError(errorMessage);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  return {
    productos,
    cargando,
    error,
    recargar: cargarProductos,
  };
};