
import React from 'react';
import { LayoutGrid, BookOpen } from 'lucide-react';

interface HeaderProps {
  onOpenLibrary: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLibrary, onGoHome }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <div 
        className="flex items-center space-x-3 cursor-pointer group"
        onClick={onGoHome}
      >
        <div className="bg-[#97B3D2] p-2 rounded-sm rotate-3 group-hover:rotate-0 transition-transform">
          <LayoutGrid className="text-slate-950 w-6 h-6" />
        </div>
        <h1 className="font-impact text-2xl tracking-tighter">
          The EcoHoops <span className="text-[#97B3D2]">Architect</span>
        </h1>
      </div>
      
      <button 
        onClick={onOpenLibrary}
        className="flex items-center space-x-2 bg-slate-900 border border-slate-700 hover:border-[#97B3D2] px-4 py-2 rounded-full transition-colors group"
      >
        <BookOpen className="w-4 h-4 text-[#97B3D2] group-hover:scale-110 transition-transform" />
        <span className="text-sm font-semibold uppercase tracking-widest">Heuristic Lib</span>
      </button>
    </header>
  );
};
