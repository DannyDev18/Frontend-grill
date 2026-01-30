import React from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, MinusIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { Tarjeta, Boton } from '../common';
import { useCarrito } from '../../context';
import type { Producto } from '../../types';

interface PropsTarjetaProducto {
  producto: Producto;
}

const TarjetaProducto: React.FC<PropsTarjetaProducto> = ({ producto }) => {
  const { agregarAlCarrito, actualizarCantidad, obtenerCantidadProducto } = useCarrito();
  const cantidadEnCarrito = obtenerCantidadProducto(producto.id);

  const manejarAgregarAlCarrito = () => {
    agregarAlCarrito(producto);
  };

  const manejarActualizarCantidad = (nuevaCantidad: number) => {
    actualizarCantidad(producto.id, nuevaCantidad);
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  return (
    <Tarjeta className="h-full flex flex-col">
      {/* Imagen del producto */}
      <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-t-xl overflow-hidden">
        {producto.imagen_url ? (
          <img
            src={producto.imagen_url}
            alt={producto.nombre}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <div className="text-4xl text-gray-400">🍖</div>
          </div>
        )}
        
        {/* Badge de disponibilidad */}
        {!producto.disponible && (
          <div className="absolute top-2 right-2 bg-gray-600 text-white px-2 py-1 rounded-full text-xs font-bold border border-gray-700">
            No disponible
          </div>
        )}
      </div>

      <div className="p-4 flex-grow flex flex-col justify-between">
        {/* Información del producto */}
        <div className="mb-4">
          <h3 className="font-semibold text-lg text-white mb-1">
            {producto.nombre}
          </h3>
          <p className="text-gray-300 text-sm mb-2 line-clamp-2">
            {producto.descripcion}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-white">
              {formatearPrecio(producto.precio)}
            </span>
            <span className="text-xs text-gray-300 bg-gray-700 px-2 py-1 rounded-full border border-gray-600">
              {producto.categoria}
            </span>
          </div>
        </div>

        {/* Controles del carrito */}
        <div className="space-y-2">
          {cantidadEnCarrito > 0 ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => manejarActualizarCantidad(cantidadEnCarrito - 1)}
                  className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors border border-gray-300"
                >
                  <MinusIcon className="h-4 w-4" />
                </motion.button>
                
                <span className="font-semibold text-lg min-w-[2rem] text-center text-WHITE">
                  {cantidadEnCarrito}
                </span>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => manejarActualizarCantidad(cantidadEnCarrito + 1)}
                  disabled={!producto.disponible}
                  className="p-1 rounded-full bg-gray-900 hover:bg-gray-800 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-gray-700"
                >
                  <PlusIcon className="h-4 w-4" />
                </motion.button>
              </div>
              
              <span className="text-sm text-gray-300">
                En carrito
              </span>
            </div>
          ) : (
            <Boton
              onClick={manejarAgregarAlCarrito}
              disabled={!producto.disponible}
              variant="primary"
              fullWidth
              className="flex items-center justify-center space-x-2"
            >
              <ShoppingCartIcon className="h-4 w-4" />
              <span>
                {producto.disponible ? 'Agregar al carrito' : 'No disponible'}
              </span>
            </Boton>
          )}
        </div>
      </div>
    </Tarjeta>
  );
};

export default TarjetaProducto;