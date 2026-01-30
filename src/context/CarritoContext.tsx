import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ItemCarritoType, Producto } from '../types';

interface EstadoCarrito {
  items: ItemCarritoType[];
  total: number;
  cantidadTotal: number;
}

type AccionCarrito =
  | { tipo: 'AGREGAR_ITEM'; payload: Producto }
  | { tipo: 'REMOVER_ITEM'; payload: number } // producto ID
  | { tipo: 'ACTUALIZAR_CANTIDAD'; payload: { productoId: number; cantidad: number } }
  | { tipo: 'LIMPIAR_CARRITO' }
  | { tipo: 'CARGAR_CARRITO'; payload: ItemCarritoType[] };

interface ContextoCarrito {
  estado: EstadoCarrito;
  agregarAlCarrito: (producto: Producto) => void;
  removerDelCarrito: (productoId: number) => void;
  actualizarCantidad: (productoId: number, cantidad: number) => void;
  limpiarCarrito: () => void;
  obtenerCantidadProducto: (productoId: number) => number;
}

const ContextoCarrito = createContext<ContextoCarrito | undefined>(undefined);

const estadoInicial: EstadoCarrito = {
  items: [],
  total: 0,
  cantidadTotal: 0,
};

function calcularTotales(items: ItemCarritoType[]): { total: number; cantidadTotal: number } {
  return items.reduce(
    (acc, item) => ({
      total: acc.total + (item.producto.precio * item.cantidad),
      cantidadTotal: acc.cantidadTotal + item.cantidad,
    }),
    { total: 0, cantidadTotal: 0 }
  );
}

function reducirCarrito(estado: EstadoCarrito, accion: AccionCarrito): EstadoCarrito {
  let nuevosItems: ItemCarritoType[];

  switch (accion.tipo) {
    case 'AGREGAR_ITEM':
      const itemExistente = estado.items.find(item => item.producto.id === accion.payload.id);
      
      if (itemExistente) {
        nuevosItems = estado.items.map(item =>
          item.producto.id === accion.payload.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        nuevosItems = [...estado.items, { producto: accion.payload, cantidad: 1 }];
      }
      break;

    case 'REMOVER_ITEM':
      nuevosItems = estado.items.filter(item => item.producto.id !== accion.payload);
      break;

    case 'ACTUALIZAR_CANTIDAD':
      if (accion.payload.cantidad <= 0) {
        nuevosItems = estado.items.filter(item => item.producto.id !== accion.payload.productoId);
      } else {
        nuevosItems = estado.items.map(item =>
          item.producto.id === accion.payload.productoId
            ? { ...item, cantidad: accion.payload.cantidad }
            : item
        );
      }
      break;

    case 'LIMPIAR_CARRITO':
      nuevosItems = [];
      break;

    case 'CARGAR_CARRITO':
      nuevosItems = accion.payload;
      break;

    default:
      return estado;
  }

  const totales = calcularTotales(nuevosItems);
  
  return {
    items: nuevosItems,
    total: totales.total,
    cantidadTotal: totales.cantidadTotal,
  };
}

export function ProveedorCarrito({ children }: { children: React.ReactNode }) {
  const [estado, dispatch] = useReducer(reducirCarrito, estadoInicial);

  // Cargar carrito desde localStorage al iniciar
  useEffect(() => {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
      try {
        const items = JSON.parse(carritoGuardado);
        dispatch({ tipo: 'CARGAR_CARRITO', payload: items });
      } catch (error) {
        console.error('Error al cargar carrito desde localStorage:', error);
      }
    }
  }, []);

  // Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(estado.items));
  }, [estado.items]);

  const agregarAlCarrito = (producto: Producto) => {
    if (!producto.disponible) {
      console.warn('No se puede agregar un producto no disponible al carrito');
      return;
    }
    dispatch({ tipo: 'AGREGAR_ITEM', payload: producto });
  };

  const removerDelCarrito = (productoId: number) => {
    dispatch({ tipo: 'REMOVER_ITEM', payload: productoId });
  };

  const actualizarCantidad = (productoId: number, cantidad: number) => {
    dispatch({ tipo: 'ACTUALIZAR_CANTIDAD', payload: { productoId, cantidad } });
  };

  const limpiarCarrito = () => {
    dispatch({ tipo: 'LIMPIAR_CARRITO' });
  };

  const obtenerCantidadProducto = (productoId: number): number => {
    const item = estado.items.find(item => item.producto.id === productoId);
    return item ? item.cantidad : 0;
  };

  const valor = {
    estado,
    agregarAlCarrito,
    removerDelCarrito,
    actualizarCantidad,
    limpiarCarrito,
    obtenerCantidadProducto,
  };

  return (
    <ContextoCarrito.Provider value={valor}>
      {children}
    </ContextoCarrito.Provider>
  );
}

export function useCarrito() {
  const contexto = useContext(ContextoCarrito);
  if (contexto === undefined) {
    throw new Error('useCarrito debe ser usado dentro de un ProveedorCarrito');
  }
  return contexto;
}