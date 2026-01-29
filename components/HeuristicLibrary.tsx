
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Hash } from 'lucide-react';
import { HEURISTICS } from '../data';

interface HeuristicLibraryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HeuristicLibrary: React.FC<HeuristicLibraryProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-950 border-l border-slate-800 z-50 shadow-2xl p-8 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-impact text-4xl">The Cheat Codes</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-900 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-12">
              {HEURISTICS.map((h) => (
                <div key={h.id} className="group">
                  <div className="flex items-center space-x-3 mb-2">
                    <Hash className="text-[#97B3D2] w-5 h-5" />
                    <h3 className="font-impact text-2xl tracking-wide group-hover:text-[#97B3D2] transition-colors">{h.name}</h3>
                  </div>
                  <div className="pl-8">
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] block mb-2">Rule: {h.rule}</span>
                    <p className="text-slate-400 text-sm leading-relaxed italic">
                      "{h.description}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 p-6 bg-slate-900 border border-slate-800 rounded">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">
                Knowledge is power. Execution is everything.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
