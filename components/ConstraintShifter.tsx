
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ConstraintShifterProps {
  scaleDown: string;
  scaleUp: string;
}

export const ConstraintShifter: React.FC<ConstraintShifterProps> = ({ scaleDown, scaleUp }) => {
  const [value, setValue] = useState(50);

  const getAuditMessage = () => {
    if (value < 35) return { 
        title: "UGLY AS SIN", 
        color: "text-red-400", 
        desc: "Total breakdown. They're failing too hard. Scale it down before they quit and join the debate team." 
    };
    if (value > 65) return { 
        title: "TOO PRETTY", 
        color: "text-yellow-400", 
        desc: "They're bored, Doc. They're playing on autopilot. Break their rhythm. Add more chaos. Now." 
    };
    return { 
        title: "THE SWEET SPOT", 
        color: "text-[#97B3D2]", 
        desc: "Beautiful chaos. This is where the learning happens. Stay here and let them struggle." 
    };
  };

  const audit = getAuditMessage();

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg mt-8">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-impact text-xl tracking-wide">The Constraint Audit</h4>
        <span className={`font-black text-sm uppercase tracking-widest ${audit.color}`}>{audit.title}</span>
      </div>

      <div className="relative mb-8 pt-2">
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#97B3D2]"
        />
        <div className="flex justify-between mt-2 text-[10px] font-bold uppercase text-slate-500 tracking-tighter">
          <span>Failed Drills (&lt;30%)</span>
          <span>Efficiency (70%+)</span>
        </div>
      </div>

      <motion.div 
        key={audit.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <p className="text-sm text-slate-300 italic">"{audit.desc}"</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded border transition-opacity ${value > 65 ? 'opacity-30 border-slate-800' : 'opacity-100 border-[#97B3D2]/30 bg-slate-800/50'}`}>
            <span className="text-[10px] font-bold text-[#97B3D2] uppercase">Scale Down Action:</span>
            <p className="text-xs mt-1 text-slate-300">{scaleDown}</p>
          </div>
          <div className={`p-4 rounded border transition-opacity ${value < 35 ? 'opacity-30 border-slate-800' : 'opacity-100 border-[#97B3D2]/30 bg-slate-800/50'}`}>
            <span className="text-[10px] font-bold text-[#97B3D2] uppercase">Scale Up Action:</span>
            <p className="text-xs mt-1 text-slate-300">{scaleUp}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
