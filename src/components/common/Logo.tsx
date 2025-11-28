import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ onClick, className }) => {
  const letters = "nelo".split("");
  const positionClass = className !== undefined ? className : "absolute top-8 left-8";

  return (
    <button 
      onClick={onClick}
      className={`${positionClass} z-50 cursor-pointer focus:outline-none flex gap-0.5 px-3 py-1 rounded-md bg-[#FFF5E6]`}
      aria-label="Volver al inicio"
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          className="text-2xl tracking-tight"
          style={{ fontFamily: 'Shrikhand', color: '#FF4D00' }}
          whileHover={{ 
            y: -3, 
            scale: 1.15,
            color: '#FF6D20'
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          {char}
        </motion.span>
      ))}
    </button>
  );
};
