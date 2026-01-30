import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBagIcon, 
  ArrowLeftIcon,
  CheckIcon 
} from '@heroicons/react/24/outline';
import { ItemCarrito, ResumenCarrito } from '../components/cart';
import { Boton, Modal } from '../components/common';
import { useCarrito } from '../context';
import { pedidosService } from '../services';
import type { Pedido } from '../types';

import toast from 'react-hot-toast';

interface FormularioCliente {
  nombre: string;
  telefono: string;
  notas: string;
}

const Carrito: React.FC = () => {
  const navigate = useNavigate();
  const { estado, actualizarCantidad, removerDelCarrito, limpiarCarrito } = useCarrito();
  
  // Estados para el checkout
  const [mostrarCheckout, setMostrarCheckout] = useState(false);
  const [formularioCliente, setFormularioCliente] = useState<FormularioCliente>({
    nombre: '',
    telefono: '',
    notas: '',
  });
  const [procesandoPedido, setProcesandoPedido] = useState(false);
  const [pedidoCompletado, setPedidoCompletado] = useState(false);

  const manejarCampoFormulario = (campo: keyof FormularioCliente, valor: string) => {
    setFormularioCliente(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const validarFormulario = (): boolean => {
    if (!formularioCliente.nombre.trim()) {
      toast.error('Por favor ingresa tu nombre');
      return false;
    }
    
    if (!formularioCliente.telefono.trim()) {
      toast.error('Por favor ingresa tu número de teléfono');
      return false;
    }

    if (formularioCliente.telefono.trim().length < 8) {
      toast.error('El número de teléfono debe tener al menos 8 dígitos');
      return false;
    }

    return true;
  };

  const manejarConfirmarPedido = async () => {
    if (!validarFormulario()) return;

    setProcesandoPedido(true);

    try {
      // Crear el objeto pedido
      const pedido: Pedido = {
        cliente_nombre: formularioCliente.nombre.trim(),
        cliente_telefono: formularioCliente.telefono.trim(),
        notas: formularioCliente.notas.trim() || undefined,
        items: estado.items.map(item => ({
          producto_id: item.producto.id,
          cantidad: item.cantidad,
        })),
      };

      // Debug: Mostrar información del pedido
      console.log('Datos del pedido a enviar:', {
        cliente: pedido.cliente_nombre,
        telefono: pedido.cliente_telefono,
        items: pedido.items,
        productos: estado.items.map(item => ({ 
          id: item.producto.id, 
          nombre: item.producto.nombre, 
          cantidad: item.cantidad 
        }))
      });

      // Enviar pedido al servidor
      const respuesta = await pedidosService.crearPedido(pedido);
      
      // Limpiar carrito
      limpiarCarrito();
      
      // Mostrar éxito
      setPedidoCompletado(true);
      toast.success('¡Pedido creado exitosamente!');

      // Abrir WhatsApp después de un breve delay
      setTimeout(() => {
        window.open(respuesta.whatsapp_link, '_blank');
      }, 1000);

      // Redirigir al home después de 3 segundos
      setTimeout(() => {
        navigate('/');
      }, 3000);

    } catch (error) {
      console.error('Error completo:', error);
      
      // Manejar errores específicos
      let errorMessage = 'Error al procesar el pedido';
      
      if (error instanceof Error) {
        if (error.message.includes('no encontrado') || error.message.includes('no disponible')) {
          errorMessage = 'Uno o más productos ya no están disponibles. Por favor, actualiza la página y verifica tu carrito.';
        } else if (error.message.includes('conexión') || error.message.includes('network') || error.message.includes('fetch')) {
          errorMessage = 'Error de conexión con el servidor. Verifica tu conexión a internet e inténtalo de nuevo.';
        } else {
          errorMessage = `Error: ${error.message}`;
        }
      }
      
      toast.error(errorMessage);
    } finally {
      setProcesandoPedido(false);
    }
  };

  const cerrarCheckout = () => {
    if (!procesandoPedido && !pedidoCompletado) {
      setMostrarCheckout(false);
      setFormularioCliente({
        nombre: '',
        telefono: '',
        notas: '',
      });
    }
  };

  if (estado.items.length === 0) {
    return (
      <div className="bg-gray-900 min-h-screen">
        <div className="container-custom py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Tu carrito está vacío
            </h2>
            <p className="text-gray-400 mb-8">
              Descubre nuestros deliciosos productos y agrega algunos a tu carrito
            </p>
            <Link to="/catalogo">
              <Boton size="lg" className="group bg-white text-black hover:bg-gray-200 border border-gray-300">
                <ArrowLeftIcon className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                Explorar Catálogo
              </Boton>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="container-custom py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-4">
            <Link
              to="/catalogo"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <ArrowLeftIcon className="h-6 w-6" />
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Mi Carrito
            </h1>
            <ShoppingBagIcon className="h-8 w-8 text-gray-400" />
          </div>
          <p className="text-gray-400">
            Revisa tu pedido antes de confirmar. Puedes modificar cantidades o eliminar productos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {estado.items.map((item) => (
                <ItemCarrito
                  key={item.producto.id}
                  item={item}
                  onActualizarCantidad={actualizarCantidad}
                  onRemover={removerDelCarrito}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Resumen y checkout */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-4"
          >
            <ResumenCarrito
              total={estado.total}
              cantidadItems={estado.cantidadTotal}
              onProcederCheckout={() => setMostrarCheckout(true)}
            />
          </motion.div>
        </div>
      </div>

      {/* Modal de Checkout */}
      <Modal
        isOpen={mostrarCheckout}
        onClose={cerrarCheckout}
        title={pedidoCompletado ? "¡Pedido Exitoso!" : "Confirmar Pedido"}
        maxWidth="lg"
      >
        {pedidoCompletado ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4 border border-gray-700">
              <CheckIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              ¡Pedido creado exitosamente!
            </h3>
            <p className="text-gray-700 mb-4">
              Tu pedido ha sido enviado. En breve se abrirá WhatsApp para que puedas 
              completar la información de entrega.
            </p>
            <p className="text-sm text-gray-600">
              Serás redirigido al inicio en unos momentos...
            </p>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Resumen del pedido */}
            <div className="bg-black border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-white mb-2">Resumen del Pedido</h4>
              <div className="space-y-2">
                {estado.items.map((item) => (
                  <div key={item.producto.id} className="flex justify-between text-sm">
                    <span className="text-gray-300">{item.producto.nombre} x{item.cantidad}</span>
                    <span className="text-gray-300">
                      {new Intl.NumberFormat('es-CO', {
                        style: 'currency',
                        currency: 'USD',
                        minimumFractionDigits: 0,
                      }).format(item.producto.precio * item.cantidad)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gray-300 pt-2 font-semibold">
                  <div className="flex justify-between">
                    <span className="text-white">Total:</span>
                    <span className="text-white">
                      {new Intl.NumberFormat('es-CO', {
                        style: 'currency',
                        currency: 'USD',
                        minimumFractionDigits: 0,
                      }).format(estado.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario de datos del cliente */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Datos de Contacto</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={formularioCliente.nombre}
                  onChange={(e) => manejarCampoFormulario('nombre', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-gray-800 text-white placeholder-gray-400 shadow-sm transition-colors duration-200"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={formularioCliente.telefono}
                  onChange={(e) => manejarCampoFormulario('telefono', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-gray-800 text-white placeholder-gray-400 shadow-sm transition-colors duration-200"
                  placeholder="Ej: 593939355182"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Notas especiales (opcional)
                </label>
                <textarea
                  value={formularioCliente.notas}
                  onChange={(e) => manejarCampoFormulario('notas', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-gray-800 text-white placeholder-gray-400 shadow-sm transition-colors duration-200"
                  placeholder="Ej: Sin cebolla, punto de cocción, etc."
                />
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex space-x-3">
              <Boton
                onClick={cerrarCheckout}
                variant="outline"
                fullWidth
                disabled={procesandoPedido}
                className="bg-red-700 border border-white text-white hover:border-red-700 hover:text-white hover:bg-red-500"
              >
                Cancelar
              </Boton>
              <Boton
                onClick={manejarConfirmarPedido}
                variant="primary"
                fullWidth
                loading={procesandoPedido}
                className="bg-gray-900 border border-white text-white hover:bg-gray-800"
              >
                Confirmar Pedido
              </Boton>
            </div>

            <p className="text-xs text-gray-300 text-center">
              Al confirmar, se enviará tu pedido y se abrirá WhatsApp para coordinar la entrega.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Carrito;