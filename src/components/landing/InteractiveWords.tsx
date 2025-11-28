import React from 'react';
import { motion } from 'framer-motion';
import { ActiveState, NavWordProps } from '../../types';

const NavWord: React.FC<NavWordProps> = ({ word, label, activeState, targetState, onHover, color }) => {
  const isActive = activeState === targetState;
  const isDimmed = activeState !== null && !isActive;

  return (
    <motion.div
      className="relative cursor-pointer group select-none w-fit"
      onMouseEnter={() => onHover(targetState)}
      onMouseLeave={() => onHover(null)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: isDimmed ? 0.3 : 1, 
        y: 0,
        x: isActive ? 10 : 0
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Backdrop blur container to ensure readability against map */}
      <div className={`relative z-10 px-4 py-2 -mx-4 rounded-2xl transition-all duration-300 ${isActive ? 'bg-white/40 backdrop-blur-md shadow-sm' : 'hover:bg-white/20'}`}>
        <h2 
          className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter transition-colors duration-300 ease-out`}
          style={{ color: isActive ? color : '#111' }}
        >
          {label}
        </h2>
        
        {/* Subtle description appearing on hover */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isActive ? 1 : 0,
            height: isActive ? 'auto' : 0
          }}
          className="overflow-hidden"
        >
          <p className="text-base md:text-lg font-medium text-gray-600 mt-1">
            {targetState === 'descubre' && "Encuentra joyas ocultas a tu gusto."}
            {targetState === 'comparte' && "Comparte tu ruta gastronómica con amigos."}
            {targetState === 'califica' && "Recuerda cada plato con reseñas simples."}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

interface InteractiveWordsProps {
  activeState: ActiveState;
  setActiveState: (state: ActiveState) => void;
}

export const InteractiveWords: React.FC<InteractiveWordsProps> = ({ activeState, setActiveState }) => {
  // Bold, Fun Palette
  const colors = {
    descubre: '#FF385C', // Vibrant Red/Pink
    comparte: '#8B5CF6', // Bold Violet/Purple
    califica: '#10B981', // Emerald/Green
  };

  return (
    <div className="absolute bottom-12 left-8 md:bottom-20 md:left-20 flex flex-col gap-2 md:gap-3 z-10">
      <NavWord 
        word="discover" 
        label="Descubre" 
        activeState={activeState} 
        targetState="descubre" 
        onHover={setActiveState} 
        color={colors.descubre}
      />
      <NavWord 
        word="share" 
        label="Comparte" 
        activeState={activeState} 
        targetState="comparte" 
        onHover={setActiveState} 
        color={colors.comparte}
      />
      <NavWord 
        word="rate" 
        label="Califica" 
        activeState={activeState} 
        targetState="califica" 
        onHover={setActiveState} 
        color={colors.califica}
      />
    </div>
  );
};
