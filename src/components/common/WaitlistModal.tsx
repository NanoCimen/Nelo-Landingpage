import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check } from 'lucide-react';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      // Close modal after success
      setTimeout(() => {
        onClose();
        setStatus('idle');
      }, 2500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 m-auto w-[90%] max-w-md h-fit p-8 bg-white shadow-2xl rounded-3xl z-[110] border border-gray-100"
          >
            <button 
              onClick={onClose} 
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-50"
            >
              <X size={20} />
            </button>

            <div className="mt-2 text-center">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">
                Únete a nelo
              </h3>
              <p className="text-gray-500 mb-8">
                Sé el primero en probar una nueva forma de comer, compartir y recordar.
              </p>

              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 flex flex-col items-center justify-center text-green-600"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                    <Check size={24} />
                  </div>
                  <span className="font-semibold text-lg">¡Estás en la lista!</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Correo electrónico"
                      required
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all text-gray-900 placeholder:text-gray-400"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 bg-black text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all disabled:opacity-70"
                  >
                    {status === 'loading' ? 'Procesando...' : 'Acceso Anticipado'}
                    {!status && <ArrowRight size={18} />}
                  </button>
                </form>
              )}
            </div>
            
            <div className="mt-8 text-center">
              <span className="text-xs text-gray-400 uppercase tracking-widest">
                PRÓXIMAMENTE EN iOS
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};