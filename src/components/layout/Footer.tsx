import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Información del restaurante */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-10 w-10 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center border border-gray-600">
                <span className="text-white font-bold text-lg">🔥</span>
              </div>
              <span className="text-xl font-bold">Grill House</span>
            </div>
            <p className="text-gray-300 text-sm">
              Las mejores parrilladas de la ciudad. Carne premium, 
              cocida a la perfección con el sabor auténtico del carbón.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/catalogo" className="text-gray-300 hover:text-white transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="/carrito" className="text-gray-300 hover:text-white transition-colors">
                  Mi Carrito
                </a>
              </li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📍 Tu dirección aquí</p>
              <p>📞 +1 234 567 890</p>
              <p>🕒 Lun - Dom: 11:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © 2024 Grill House. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;