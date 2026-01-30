import React from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, MinusIcon, TrashIcon } from '@heroicons/react/24/outline';
import type { ItemCarritoType } from '../../types';

interface PropsItemCarrito {
  item: ItemCarritoType;
  onActualizarCantidad: (productoId: number, cantidad: number) => void;
  onRemover: (productoId: number) => void;
}

const ItemCarrito: React.FC<PropsItemCarrito> = ({
  item,
  onActualizarCantidad,
  onRemover,
}) => {
  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  const subtotal = item.producto.precio * item.cantidad;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-black border border-gray-200 p-4 rounded-lg shadow-md"
    >
      <div className="flex items-center space-x-4">
        {/* Imagen del producto */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
            {item.producto.imagen_url ? (
              <img
                src={item.producto.imagen_url}
                alt={item.producto.nombre}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <span className="text-2xl">🍖</span>
            )}
          </div>
        </div>

        {/* Información del producto */}
        <div className="flex-grow">
          <h3 className="font-semibold text-white">{item.producto.nombre}</h3>
          <p className="text-sm text-gray-400 line-clamp-1">{item.producto.descripcion}</p>
          <p className="text-sm font-medium text-gray-400">
            {formatearPrecio(item.producto.precio)} c/u
          </p>
        </div>

        {/* Controles de cantidad */}
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onActualizarCantidad(item.producto.id, item.cantidad - 1)}
            className="p-1 rounded-full bg-gray-300 hover:bg-gray-400 text-gray-800 transition-colors border border-gray-400"
          >
            <MinusIcon className="h-4 w-4" />
          </motion.button>
          
          <span className="font-bold text-lg min-w-[2rem] text-center text-white">
            {item.cantidad}
          </span>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onActualizarCantidad(item.producto.id, item.cantidad + 1)}
            className="p-1 rounded-full bg-gray-800 hover:bg-gray-900 text-gray-100 transition-colors border border-gray-700"
          >
            <PlusIcon className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Subtotal y eliminar */}
        <div className="flex flex-col items-end space-y-2">
          <p className="font-bold text-gray-300">
            {formatearPrecio(subtotal)}
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onRemover(item.producto.id)}
            className="p-1 rounded-full text-red-600 hover:bg-red-700 transition-colors border border-red-600 hover:border-red-700 hover:text-white"
          >
            <TrashIcon className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ItemCarrito;