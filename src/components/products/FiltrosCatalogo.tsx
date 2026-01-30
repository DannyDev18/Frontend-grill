import React from 'react';
import { motion } from 'framer-motion';

interface PropsFiltrosCatalogo {
  categorias: string[];
  categoriaSeleccionada: string | null;
  onCategoriaChange: (categoria: string | null) => void;
  disponibleSolo: boolean;
  onDisponibleChange: (disponible: boolean) => void;
}

const FiltrosCatalogo: React.FC<PropsFiltrosCatalogo> = ({
  categorias,
  categoriaSeleccionada,
  onCategoriaChange,
  disponibleSolo,
  onDisponibleChange,
}) => {
  return (
    <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-white mb-6">Filtros</h3>
      
      {/* Filtro por categoría */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-200 mb-3">Categoría</h4>
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCategoriaChange(null)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
              categoriaSeleccionada === null
                ? 'bg-white text-black border-white shadow-sm'
                : 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600 hover:border-gray-500'
            }`}
          >
            Todas
          </motion.button>
          
          {categorias.map((categoria) => (
            <motion.button
              key={categoria}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCategoriaChange(categoria)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                categoriaSeleccionada === categoria
                  ? 'bg-white text-black border-white shadow-sm'
                  : 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600 hover:border-gray-500'
              }`}
            >
              {categoria}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Separador */}
      <div className="border-t border-gray-700 my-6" />

      {/* Filtro por disponibilidad */}
      <div>
        <h4 className="text-sm font-medium text-gray-200 mb-3">Disponibilidad</h4>
        <motion.label 
          className="flex items-center space-x-3 cursor-pointer group"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.1 }}
        >
          <div className="relative">
            <input
              type="checkbox"
              checked={disponibleSolo}
              onChange={(e) => onDisponibleChange(e.target.checked)}
              className="sr-only"
            />
            <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
              disponibleSolo 
                ? 'bg-white border-white' 
                : 'bg-gray-700 border-gray-500 group-hover:border-gray-400'
            }`}>
              {disponibleSolo && (
                <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
            Mostrar solo productos disponibles
          </span>
        </motion.label>
      </div>
    </div>
  );
};

export default FiltrosCatalogo;