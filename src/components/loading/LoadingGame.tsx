import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';

interface LetterData {
  char: string;
  color: string;
}

const LETTER_DATA: LetterData[] = [
  { char: 'n', color: '#FF4D00' },
  { char: 'e', color: '#FF4D00' },
  { char: 'l', color: '#FF4D00' },
  { char: 'o', color: '#FF4D00' },
];

type AnimationState = 'idle' | 'reacting' | 'active';

interface LoadingGameProps {
  onComplete: () => void;
}

export const LoadingGame: React.FC<LoadingGameProps> = ({ onComplete }) => {
  const [letterStates, setLetterStates] = useState<AnimationState[]>(
    new Array(LETTER_DATA.length).fill('idle')
  );
  const [isComplete, setIsComplete] = useState(false);
  const [isFlat, setIsFlat] = useState(false); // New state for the intermediate flat transition

  // Check if all letters are active to trigger completion
  useEffect(() => {
    if (letterStates.every(state => state === 'active') && !isComplete) {
      setIsComplete(true);
    }
  }, [letterStates, isComplete]);

  // Handle the 3-step transition sequence
  useEffect(() => {
    if (isComplete) {
      // Step 1: Allow the 3D animation to play for 2.0 seconds (Requested Change)
      const flatTimer = setTimeout(() => {
        setIsFlat(true); // Step 2: Trigger Energy Release Animation
        
        // Step 3: Wait for the animation to finish (1s), then trigger the Blur/Zoom exit
        const exitTimer = setTimeout(() => {
          onComplete();
        }, 1000); 

      }, 2000);

      return () => {
        clearTimeout(flatTimer);
      };
    }
  }, [isComplete, onComplete]);

  const handleLetterClick = (index: number) => {
    if (letterStates[index] !== 'idle' || isComplete) return;

    // Set directly to active
    setLetterStates(prev => {
      const next = [...prev];
      next[index] = 'active';
      return next;
    });
  };

  const letterVariants: Variants = {
    idle: { 
      scale: 1, 
      y: 0, 
      rotate: 0,
      color: "#1E293B",
      opacity: 1,
    },
    hover: { 
      scale: 1.1, 
      y: -10,
      color: "#FF4D00",
      opacity: 1,
      transition: { 
        scale: { type: "spring", stiffness: 300 },
        y: { type: "spring", stiffness: 300 },
        color: { duration: 0.2, ease: "easeOut" }
      }
    },
    active: (customIndex: number) => {
      return {
        scale: 1,
        y: 0,
        color: "#FFF5E6", // Match --color-primary (Cream face for 3D)
        zIndex: 5,
      };
    }
  };

  const allLettersActive = letterStates.every(state => state === 'active');

  return (
    <motion.div 
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      animate={{
        // Fade background to slightly warmer when active, then white on exit
        backgroundColor: allLettersActive ? '#FFF5E6' : '#ffffff',
        transition: { duration: 1.5, ease: "easeInOut" }
      }}
      initial={{ backgroundColor: '#ffffff' }}
      exit={{ 
        opacity: 0, 
        scale: 1.2, // Zoom out effect
        filter: "blur(20px)", // Heavy blur effect
        transition: { duration: 0.8, ease: "easeInOut" } 
      }}
    >
      <style>{`
        :root {
          --color-primary: #FFF5E6;
          --color-secondary: #E64600;
          --color-tertiary: #CC3E00;
          --color-quaternary: #B33600;
          --color-quinary: #992E00;
          --color-brand-orange: #FF4D00;
        }

        .shadow-text {
          transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);
          transform-origin: center center;
        }

        /* 3D Active State - Pops out and stays */
        .shadow-text.active {
          color: var(--color-primary);
          -webkit-text-stroke: 2px var(--color-quinary);
          animation: shadows 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        /* Energy Release State */
        .shadow-text.flat {
          -webkit-text-stroke: 0px transparent !important;
          animation: energy-release 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;
        }

        @keyframes energy-release {
          0% {
            /* Start from the full 3D state */
            transform: scale(1) translate(-12px, -12px);
            color: var(--color-primary);
            text-shadow: 
              3px 3px 0 var(--color-secondary), 
              6px 6px 0 var(--color-tertiary), 
              9px 9px var(--color-quaternary), 
              12px 12px 0 var(--color-quinary);
          }
          100% {
            /* Settle to Clean Brand Orange */
            transform: scale(1.1) translate(0, 0);
            color: var(--color-brand-orange);
            text-shadow: none;
            filter: none;
          }
        }

        @keyframes shadows {
          0% { 
            text-shadow: none; 
            transform: translate(0, 0);
          }
          100% { 
            transform: translate(-12px, -12px); 
            text-shadow: 
              3px 3px 0 var(--color-secondary), 
              6px 6px 0 var(--color-tertiary), 
              9px 9px var(--color-quaternary), 
              12px 12px 0 var(--color-quinary); 
          }
        }
      `}</style>

      {/* Progressive Background Sections - Soft & Organic */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {LETTER_DATA.map((_, index) => (
          <motion.div
            key={index}
            className="absolute top-0 bottom-0 w-[50vw]"
            style={{ 
              left: `${(index * 25) + 12.5}%`,
              x: "-50%",
              background: "radial-gradient(ellipse at center, rgba(255, 245, 230, 1) 0%, rgba(255, 245, 230, 0.8) 70%, transparent 100%)",
              filter: "blur(20px)"
            }}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: letterStates[index] === 'active' || letterStates[index] === 'reacting' ? 0.8 : 0 
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative z-50 flex flex-col items-center justify-center w-full h-full">
        <motion.div 
          className="relative flex items-center justify-center"
          initial={{ scale: 0.1, opacity: 0, filter: "blur(10px)" }}
          animate={{
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            transition: { 
              duration: 0.8, 
              ease: [0.16, 1, 0.3, 1],
              delay: 0.1
            }
          }}
        >
          <div 
            className="flex items-baseline justify-center space-x-1 sm:space-x-2 md:space-x-3 lg:space-x-4"
            role="group"
          >
            {LETTER_DATA.map((item, index) => {
              const state = letterStates[index];
              const activeClass = state === 'active' ? 'active' : '';
              const flatClass = isFlat ? 'flat' : '';
              
              return (
                <div key={index} className="relative">
                  <motion.button
                    className="relative bg-transparent border-none p-0 focus:outline-none cursor-pointer select-none outline-none ring-0 overflow-visible"
                    style={{ 
                      WebkitTapHighlightColor: 'transparent',
                      WebkitBackfaceVisibility: 'hidden',
                      backfaceVisibility: 'hidden' 
                    }}
                    onClick={() => handleLetterClick(index)}
                    custom={index}
                    initial="idle"
                    animate={state}
                    whileHover={state === 'idle' && !isComplete ? "hover" : undefined}
                    variants={letterVariants}
                  >
                    <span 
                      className={`block text-[6rem] sm:text-[8rem] md:text-[10rem] lg:text-[13rem] tracking-tighter leading-none relative z-10 shadow-text ${activeClass} ${flatClass}`}
                      style={{ 
                        fontFamily: 'Shrikhand'
                      }}
                    >
                      {item.char}
                    </span>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-8 md:bottom-12 text-xs md:text-sm tracking-[0.2em] uppercase z-20 text-gray-400 font-bold"
          animate={{ opacity: isComplete ? 0 : 1 }}
        >
          2026
        </motion.div>
      </div>
    </motion.div>
  );
};