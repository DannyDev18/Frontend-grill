import React from 'react';
import { motion } from 'framer-motion';
import { Boton, Tarjeta } from '../common';

import { Link } from 'react-router-dom';

interface PropsResumenCarrito {
  total: number;
  cantidadItems: number;
  onProcederCheckout?: () => void;
}

const ResumenCarrito: React.FC<PropsResumenCarrito> = ({
  total,
  cantidadItems,
  onProcederCheckout,
}) => {

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  return (
    <Tarjeta className="sticky top-24">
      <h3 className="text-lg font-semibold text-white mb-4">
        Resumen del Pedido
      </h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-200">Items ({cantidadItems})</span>
          <span className="font-medium">{formatearPrecio(total)}</span>
        </div>

        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-400">Total</span>
            <motion.span 
              key={total}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-xl font-bold text-gray-100"
            >
              {formatearPrecio(total)}
            </motion.span>
          </div>
        </div>
      </div>
{/* Espacio personalizado entre elementos específicos */}
<div className="mt-5">
  <Boton
    onClick={onProcederCheckout}
    variant="primary"
    size="lg"
    fullWidth
    className="bg-gray-800 text-gray-100 hover:bg-gray-900"
  >
    Proceder al Checkout
  </Boton>
  
  <div className="mt-3"> {/* Espacio personalizado */}
    <Link to="/catalogo">
      <Boton
        variant="outline"
        size="lg"
        fullWidth
        className="bg-gray-800 text-gray-100 hover:bg-gray-900"
      >
        Continuar Comprando
      </Boton>
    </Link>
  </div>
</div>
      
      <div className="mt-4 text-xs text-gray-300">
        <p>* Los precios pueden variar según disponibilidad</p>
        <p>* El pedido se confirmará por WhatsApp</p>
      </div>
    </Tarjeta>
  );
};

export default ResumenCarrito;