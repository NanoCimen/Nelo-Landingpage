import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Icons (SVG Paths)
const Icons = {
  fork: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  ),
  pin: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  notes: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
      <path d="M10 9H8" />
    </svg>
  )
};

interface LoaderTransitionProps {
  onComplete: () => void;
}

export const LoaderTransition: React.FC<LoaderTransitionProps> = ({ onComplete }) => {
  const [sequenceStep, setSequenceStep] = useState(1);
  // 1: Fork bounce
  // 2: Pin bounce
  // 3: Notes bounce

  useEffect(() => {
    const bounceDuration = 700; // ms per bounce cycle (faster)

    // Orchestrate the sequence
    const timeouts: NodeJS.Timeout[] = [];

    // Step 1 -> 2 (Fork to Pin)
    timeouts.push(setTimeout(() => setSequenceStep(2), bounceDuration));
    // Step 2 -> 3 (Pin to Notes)
    timeouts.push(setTimeout(() => setSequenceStep(3), bounceDuration * 2));
    // Finish after Notes bounce
    timeouts.push(setTimeout(() => onComplete(), (bounceDuration * 2) + 700));

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white z-[60] flex items-center justify-center">
      <AnimatePresence mode="wait">
        {/* Bouncing Phase */}
        {sequenceStep < 4 && (
          <motion.div
            key={sequenceStep} // Unique key triggers exit/enter for swap
            className="absolute flex flex-col items-center justify-center"
            initial={{ y: 0, scale: 1 }}
            exit={{ scale: 0.5, opacity: 0, transition: { duration: 0.1 } }}
          >
            <motion.div 
              className="text-[#111] relative z-10"
              initial={{ y: 0, scaleY: 1, scaleX: 1}}
              animate={{ 
                y: [0, -80, 0], // Jump height
                scaleY: [1, 0.8, 1.1, 1], // Squash and stretch
                scaleX: [1, 1.1, 0.9, 1]
              }}
              transition={{ 
                duration: 0.7, // Faster bounce
                times: [0, 0.25, 0.50, 0.75, 1],
                ease: [0.25, 1, 0.25, 1] // Custom bezier for bounce feel
              }}
            >
              {/* Content Switcher based on Step */}
              {sequenceStep === 1 && (
                <div className="w-8 h-8 flex items-center justify-center drop-shadow-md">
                  {Icons.fork}
                </div>
              )}
              {sequenceStep === 2 && (
                <div className="w-8 h-8 flex items-center justify-center drop-shadow-md">
                  {Icons.pin}
                </div>
              )}
              {sequenceStep === 3 && (
                <div className="w-8 h-8 flex items-center justify-center drop-shadow-md">
                  {Icons.notes}
                </div>
              )}
            </motion.div>
            {/* Shadow pulse on ground */}
            <motion.div 
              className="absolute top-10 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/10 rounded-[100%] blur-sm"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ 
                scale: [1, 0.4, 1],
                opacity: [0.5, 0.1, 0.5]
              }}
              transition={{ duration: 0.7, times: [0, 0.4, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

