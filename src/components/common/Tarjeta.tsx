import React from 'react';
import { motion } from 'framer-motion';

interface PropsTarjeta {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'elevated' | 'outlined' | 'filled';
}

const Tarjeta: React.FC<PropsTarjeta> = ({
  children,
  className = '',
  hover = true,
  padding = 'md',
  variant = 'elevated',
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const variantClasses = {
    elevated: 'bg-gray-900 border border-gray-700 shadow-sm text-white',
    outlined: 'bg-gray-800 border border-gray-600 shadow-none text-white',
    filled: 'bg-gray-800 border border-gray-700 shadow-none text-white',
  };

  const hoverClasses = {
    elevated: 'hover:shadow-md hover:border-gray-600 hover:bg-gray-800',
    outlined: 'hover:bg-gray-700 hover:border-gray-500',
    filled: 'hover:bg-gray-700 hover:border-gray-600',
  };

  const baseClasses = `
    rounded-xl overflow-hidden transition-all duration-200
    ${variantClasses[variant]}
    ${hover ? hoverClasses[variant] : ''}
    ${paddingClasses[padding]}
    ${className}
  `.trim();

  if (hover) {
    return (
      <motion.div
        className={baseClasses}
        whileHover={{ y: -1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={baseClasses}>
      {children}
    </div>
  );
};

export default Tarjeta;