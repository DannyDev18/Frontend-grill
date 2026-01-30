import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, FireIcon, ClockIcon, StarIcon } from '@heroicons/react/24/outline';
import { Boton, Tarjeta } from '../components/common';

const Home: React.FC = () => {
  const caracteristicas = [
    {
      icon: FireIcon,
      titulo: 'Parrilla Auténtica',
      descripcion: 'Cocinamos con carbón para ese sabor único e inigualable que solo la parrilla tradicional puede ofrecer.',
    },
    {
      icon: ClockIcon,
      titulo: 'Entrega Rápida',
      descripcion: 'Preparamos tu pedido con rapidez sin comprometer la calidad. Tiempo promedio: 25-35 minutos.',
    },
    {
      icon: StarIcon,
      titulo: 'Calidad Premium',
      descripcion: 'Solo utilizamos los mejores cortes de carne y ingredientes frescos para garantizar una experiencia excepcional.',
    },
  ];

  const testimonios = [
    {
      nombre: 'María González',
      comentario: 'La mejor carne asada de la ciudad. El sabor a carbón es increíble y la entrega siempre puntual.',
      rating: 5,
    },
    {
      nombre: 'Carlos Rodríguez',
      comentario: 'Excelente calidad y atención. Las hamburguesas están deliciosas y los precios muy justos.',
      rating: 5,
    },
    {
      nombre: 'Ana Martínez',
      comentario: 'Pedí para una reunión familiar y todos quedaron encantados. Definitivamente volveré a pedir.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grill-pattern opacity-5"></div>
        <div className="container-custom relative z-10">
          <div className="min-h-[70vh] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
              {/* Contenido principal */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <motion.h1 
                  className="text-5xl md:text-6xl font-bold mb-6 text-white"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  Grill House
                </motion.h1>
                <motion.p 
                  className="text-xl md:text-2xl mb-8 text-gray-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  Las mejores parrilladas de la ciudad
                </motion.p>
                <motion.p 
                  className="text-lg mb-10 text-gray-400 max-w-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  Experimenta el auténtico sabor de la parrilla con nuestros cortes premium, 
                  cocinados a la perfección con carbón natural. Cada bocado es una experiencia única.
                </motion.p>
                <motion.div 
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <Link to="/catalogo">
                    <Boton size="lg" className="group bg-black text-white hover:bg-gray-700 border border-gray-300 shadow-lg transition-all duration-200">
                      Ver Catálogo
                      <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Boton>
                  </Link>
                  <Link to="/carrito">
                    <Boton variant="outline" size="lg" className="border border-gray-500 text-white bg-black/50 hover:bg-gray-700 hover:border-gray-400 hover:text-white transition-all duration-200">
                      Mi Carrito
                    </Boton>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Imagen hero */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center shadow-2xl border border-gray-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="text-8xl relative z-10"
                  >
                    🔥
                  </motion.div>
                </div>
                
                {/* Elementos decorativos */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium shadow-lg border border-gray-300"
                >
                  ¡Delicioso!
                </motion.div>
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  className="absolute -bottom-4 -left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg border border-gray-600"
                >
                  Entrega rápida
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Características */}
      <section className="py-20 bg-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Nos diferenciamos por nuestra pasión por la parrilla y nuestro compromiso 
              con la excelencia en cada plato que servimos.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {caracteristicas.map((caracteristica, index) => (
              <motion.div
                key={caracteristica.titulo}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Tarjeta className="text-center h-full bg-gray-900 border border-gray-700 hover:border-gray-600 transition-all duration-300">
                  <div className="mb-6">
                    <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                      <caracteristica.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {caracteristica.titulo}
                  </h3>
                  <p className="text-gray-400">
                    {caracteristica.descripcion}
                  </p>
                </Tarjeta>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Testimonios */}
      <section className="py-20 bg-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              La satisfacción de nuestros clientes es nuestra mejor recompensa
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonios.map((testimonio, index) => (
              <motion.div
                key={testimonio.nombre}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Tarjeta className="bg-gray-900 border border-gray-700 hover:border-gray-600 transition-all duration-300">
                  <div className="flex items-center mb-4">
                    {Array.from({ length: testimonio.rating }).map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5 text-white" />
                    ))}
                  </div>
                  <p className="text-gray-200 mb-4 italic">
                    "{testimonio.comentario}"
                  </p>
                  <div className="font-semibold text-white">
                    {testimonio.nombre}
                  </div>
                </Tarjeta>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              ¿Listo para disfrutar?
            </h2>
            <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              Explora nuestro catálogo completo y haz tu pedido ahora. 
              ¡Tu parrillada perfecta te está esperando!
            </p>
            <Link to="/catalogo">
              <Boton 
                size="lg" 
                className="bg-black text-white hover:bg-gray-200 group shadow-lg border border-gray-300 transition-all duration-200"
              >
                Explorar Catálogo
                <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Boton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;