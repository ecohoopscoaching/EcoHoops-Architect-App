
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Target, BookOpen } from 'lucide-react';
import { RateLimiter } from '../types';
import { ConstraintShifter } from './ConstraintShifter';

interface PrescriptionViewProps {
  limiter: RateLimiter;
  onBack: () => void;
}

export const PrescriptionView: React.FC<PrescriptionViewProps> = ({ limiter, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition-colors uppercase font-bold text-xs tracking-widest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <motion.div layoutId={`card-${limiter.id}`}>
            <h2 className="font-impact text-6xl md:text-8xl leading-[0.85] tracking-tighter mb-2">
              {limiter.title}
            </h2>
            <p className="text-[#97B3D2] font-mono text-sm uppercase tracking-widest font-bold">
              Diagnosis: {limiter.subtitle}
            </p>
          </motion.div>

          <section>
            <div className="flex items-center space-x-3 mb-4">
                <Zap className="text-[#97B3D2] w-5 h-5" />
                <h3 className="font-impact text-2xl">The Diagnosis</h3>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed bg-slate-900 border-l-4 border-[#97B3D2] p-6 italic">
              "{limiter.diagnosis}"
            </p>
          </section>

          <section>
            <div className="flex items-center space-x-3 mb-4">
                <Target className="text-[#97B3D2] w-5 h-5" />
                <h3 className="font-impact text-2xl">The Prescription: {limiter.fix}</h3>
            </div>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Active Constraints:</p>
              <ul className="space-y-3">
                {limiter.constraints.map((c, i) => (
                  <li key={i} className="flex items-start space-x-4 group">
                    <span className="bg-[#97B3D2] text-slate-950 px-2 py-0.5 text-xs font-black mt-1">0{i+1}</span>
                    <span className="text-slate-200 text-lg">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <ConstraintShifter scaleDown={limiter.scaleDown} scaleUp={limiter.scaleUp} />
        </div>

        <aside className="space-y-8">
           <div className="bg-[#97B3D2] p-8 text-slate-950">
             <h4 className="font-impact text-3xl mb-4 leading-none">Stop the bleeding.</h4>
             <p className="text-sm font-semibold mb-6">
                Practice isn't for looking good. It's for getting better. If they're comfortable, you're failing.
             </p>
             <button className="w-full bg-slate-950 text-white py-3 font-impact text-xl hover:bg-slate-800 transition-colors uppercase">
                Save Drill
             </button>
           </div>

           <div className="border border-slate-800 p-6 space-y-4">
             <div className="flex items-center space-x-2 text-slate-500">
                <BookOpen className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Pro Tip</span>
             </div>
             <p className="text-xs text-slate-400 leading-relaxed italic">
                "Don't give them the answer. Change the question. The constraint is the teacher. You're just the architect."
                <span className="block mt-2 font-bold text-slate-300">— Doc Pivot</span>
             </p>
           </div>
        </aside>
      </div>
    </motion.div>
  );
};
