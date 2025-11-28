import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoaderTransition } from './components/loading/LoaderTransition';
import { LoadingGame } from './components/loading/LoadingGame';
import { LandingPage } from './components/landing/LandingPage';

type AppState = 'initial' | 'loading-game' | 'main';

function App() {
  // const [activeState, setActiveState] = useState<ActiveState>(null); // Unused in new design
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appState, setAppState] = useState<AppState>('initial');

  // Prevent scrolling when modal is open - keeping this logic if we ever bring back modal, 
  // or if LoadingGame needs it (LoadingGame is fullscreen fixed).
  // However, LoadingGame is fixed inset-0, so it covers scroll.
  // LandingPage is scrollable.
  // We removed overflow:hidden from body in index.html.
  
  useEffect(() => {
    if (appState !== 'main') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [appState]);

  const handleLogoClick = () => {
    setAppState('initial');
  };

  return (
    <>
      {/* Persistent Background to prevent flash */}
      <div className={`fixed inset-0 z-[-1] transition-colors duration-500 ${appState === 'main' || appState === 'loading-game' ? 'bg-[#FFF5E6]' : 'bg-white'}`} />
      
      <AnimatePresence mode="wait">
        {/* Phase 1: Loading Transition - Dot to Pin to Logo */}
        {appState === 'initial' && (
          <LoaderTransition
            key="loader"
            onComplete={() => setAppState('loading-game')}
          />
        )}

        {/* Phase 2: Loading Game (NELO letters) */}
        {appState === 'loading-game' && (
          <LoadingGame 
            key="loading-game" 
            onComplete={() => setAppState('main')} 
          />
        )}

        {/* Phase 3: Main App */}
        {appState === 'main' && (
          <LandingPage onLogoClick={handleLogoClick} />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
