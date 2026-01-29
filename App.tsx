
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { RateLimiterCard } from './components/RateLimiterCard';
import { PrescriptionView } from './components/PrescriptionView';
import { HeuristicLibrary } from './components/HeuristicLibrary';
import { RATE_LIMITERS } from './data';
import { RateLimiter } from './types';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);

  const selectedLimiter = RATE_LIMITERS.find(l => l.id === selectedId);

  const handleCardClick = (id: string) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-[#97B3D2] selection:text-slate-950">
      <Header 
        onOpenLibrary={() => setIsLibraryOpen(true)} 
        onGoHome={handleGoHome}
      />

      <main className="relative pb-24">
        <AnimatePresence mode="wait">
          {!selectedId ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-7xl mx-auto px-6 pt-12"
            >
              <div className="mb-12 border-b border-slate-800 pb-8">
                <h2 className="font-impact text-7xl md:text-9xl leading-[0.8] mb-4">
                  THE <span className="text-[#97B3D2]">RED THREAD</span>
                </h2>
                <p className="max-w-2xl text-slate-400 font-medium text-lg italic">
                  "Every breakdown has a root cause. Find the thread, pull it, and the game simplifies. Stop coaching plays. Start coaching players."
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {RATE_LIMITERS.map((limiter) => (
                  <RateLimiterCard 
                    key={limiter.id} 
                    limiter={limiter} 
                    onClick={handleCardClick} 
                  />
                ))}
              </div>

              <div className="mt-16 bg-slate-900/40 p-12 border border-slate-800 flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
                <div className="max-w-xl">
                    <h3 className="font-impact text-4xl mb-2 italic">SCIENCE + SOUL</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        We don't use whistles here. We use task constraints. 
                        We don't run drills. We build environments. 
                        If it looks clean, it's fake. Give us the mud.
                    </p>
                </div>
                <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                        <img 
                            key={i}
                            src={`https://picsum.photos/seed/${i + 20}/200`} 
                            className="w-16 h-16 rounded-full border-4 border-slate-950 grayscale hover:grayscale-0 transition-all cursor-pointer" 
                            alt="Coach"
                        />
                    ))}
                    <div className="w-16 h-16 rounded-full border-4 border-slate-950 bg-[#97B3D2] flex items-center justify-center font-black text-slate-950">
                        +5k
                    </div>
                </div>
              </div>
            </motion.div>
          ) : (
            selectedLimiter && (
              <PrescriptionView 
                key="prescription"
                limiter={selectedLimiter} 
                onBack={() => setSelectedId(null)} 
              />
            )
          )}
        </AnimatePresence>
      </main>

      <HeuristicLibrary 
        isOpen={isLibraryOpen} 
        onClose={() => setIsLibraryOpen(false)} 
      />

      {/* Persistent Decorative Element */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#97B3D2] to-transparent opacity-20" />
    </div>
  );
};

export default App;
