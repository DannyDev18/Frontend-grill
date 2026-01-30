import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { TarjetaProducto, FiltrosCatalogo } from '../components/products';
import { Cargando } from '../components/common';
import { productosService } from '../services';
import type { Producto } from '../types';
import toast from 'react-hot-toast';

const Catalogo: React.FC = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados de filtros
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string | null>(null);
  const [disponibleSolo, setDisponibleSolo] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  // Cargar datos iniciales
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setCargando(true);
        setError(null);

        // Cargar productos y categorías en paralelo
        const [productosData, categoriasData] = await Promise.all([
          productosService.obtenerProductos(),
          productosService.obtenerCategorias(),
        ]);

        setProductos(productosData);
        setCategorias(categoriasData);
        
        toast.success(`${productosData.length} productos cargados`);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error al cargar productos';
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  // Aplicar filtros
  useEffect(() => {
    let resultado = [...productos];

    // Filtrar por categoría
    if (categoriaSeleccionada) {
      resultado = resultado.filter(producto => producto.categoria === categoriaSeleccionada);
    }

    // Filtrar por disponibilidad
    if (disponibleSolo) {
      resultado = resultado.filter(producto => producto.disponible);
    }

    // Filtrar por búsqueda
    if (busqueda.trim()) {
      const terminoBusqueda = busqueda.toLowerCase().trim();
      resultado = resultado.filter(producto =>
        producto.nombre.toLowerCase().includes(terminoBusqueda) ||
        producto.descripcion.toLowerCase().includes(terminoBusqueda)
      );
    }

    setProductosFiltrados(resultado);
  }, [productos, categoriaSeleccionada, disponibleSolo, busqueda]);

  const limpiarFiltros = () => {
    setCategoriaSeleccionada(null);
    setDisponibleSolo(false);
    setBusqueda('');
  };

  if (cargando) {
    return (
      <div className="container-custom py-20">
        <Cargando text="Cargando catálogo..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-20">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error al cargar el catálogo</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 border border-gray-700"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <div className="container-custom py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Menú de Parrilla
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            Descubre nuestra selección de carnes premium, hamburguesas gourmet, 
            acompañamientos y bebidas. Todo cocinado con la pasión de la parrilla tradicional.
          </p>

          {/* Barra de búsqueda */}
          <div className="max-w-md mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Buscar productos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-gray-500 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 bg-gray-800 text-white placeholder-gray-400 shadow-sm transition-colors duration-200"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar con filtros */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <FiltrosCatalogo
              categorias={categorias}
              categoriaSeleccionada={categoriaSeleccionada}
              onCategoriaChange={setCategoriaSeleccionada}
              disponibleSolo={disponibleSolo}
              onDisponibleChange={setDisponibleSolo}
            />

            {/* Información de filtros activos */}
            {(categoriaSeleccionada || disponibleSolo || busqueda) && (
              <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg shadow-sm mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Filtros activos:
                  </span>
                  <button
                    onClick={limpiarFiltros}
                    className="text-xs text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
                  >
                    Limpiar
                  </button>
                </div>
                <p className="text-sm text-gray-600">
                  {productosFiltrados.length} de {productos.length} productos
                </p>
              </div>
            )}
          </motion.div>

          {/* Grid de productos */}
          <div className="lg:col-span-3">
            {productosFiltrados.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-600 mb-4">
                  Intenta ajustar tus filtros o buscar con otros términos
                </p>
                <button
                  onClick={limpiarFiltros}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 border border-gray-700"
                >
                  Ver todos los productos
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
              >
                {productosFiltrados.map((producto, index) => (
                  <motion.div
                    key={producto.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.1,
                      ease: "easeOut" 
                    }}
                  >
                    <TarjetaProducto producto={producto} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalogo;