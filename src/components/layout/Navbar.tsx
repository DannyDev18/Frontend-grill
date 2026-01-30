import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Bars3Icon, 
  XMarkIcon, 
  HomeIcon, 
  TagIcon,
  ShoppingCartIcon 
} from '@heroicons/react/24/outline';
import { useCarrito } from '../../context';

const Navbar: React.FC = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const location = useLocation();
  const { estado } = useCarrito();

  const enlaces = [
    { href: '/', label: 'Inicio', icon: HomeIcon },
    { href: '/catalogo', label: 'Catálogo', icon: TagIcon },
  ];

  const esRutaActiva = (ruta: string) => location.pathname === ruta;

  return (
    <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-30 backdrop-blur-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="h-12 w-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border-2 border-gray-600 shadow-lg">
              <span className="text-white font-bold text-xl">🍖</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white">
                Grill House
              </span>
              <span className="text-xs text-gray-400">PARRILLA & ASADOS</span>
            </div>
          </Link>

          {/* Enlaces desktop */}
          <div className="hidden md:flex space-x-6">
            {enlaces.map((enlace) => (
              <Link
                key={enlace.href}
                to={enlace.href}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                  esRutaActiva(enlace.href)
                    ? 'text-white bg-gray-800 border-gray-600 shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800 border-transparent hover:border-gray-600'
                }`}
              >
                <enlace.icon className="h-5 w-5" />
                <span>{enlace.label}</span>
              </Link>
            ))}
          </div>

          {/* Carrito y menú móvil */}
          <div className="flex items-center space-x-4">
            {/* Icono del carrito */}
            <Link
              to="/carrito"
              className="relative p-3 text-gray-300 hover:text-white transition-all duration-200 bg-gray-800 hover:bg-gray-700 rounded-lg border border-gray-700"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              {estado.cantidadTotal > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 h-6 w-6 bg-white text-gray-900 text-xs rounded-full flex items-center justify-center font-bold border-2 border-gray-900 shadow-lg"
                >
                  {estado.cantidadTotal > 99 ? '99+' : estado.cantidadTotal}
                </motion.span>
              )}
            </Link>

            {/* Botón menú móvil */}
            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="md:hidden p-3 text-gray-300 hover:text-white transition-all duration-200 bg-gray-800 hover:bg-gray-700 rounded-lg border border-gray-700"
            >
              {menuAbierto ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <motion.div
          initial={false}
          animate={{
            height: menuAbierto ? 'auto' : 0,
            opacity: menuAbierto ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-gray-800 border-t border-gray-700"
        >
          <div className="px-4 pt-4 pb-6 space-y-3">
            {enlaces.map((enlace) => (
              <Link
                key={enlace.href}
                to={enlace.href}
                onClick={() => setMenuAbierto(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 border ${
                  esRutaActiva(enlace.href)
                    ? 'text-white bg-gray-700 border-gray-600 shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700 border-transparent hover:border-gray-600'
                }`}
              >
                <enlace.icon className="h-5 w-5" />
                <span>{enlace.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;