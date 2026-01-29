
import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { RateLimiter } from '../types';

interface RateLimiterCardProps {
  limiter: RateLimiter;
  onClick: (id: string) => void;
}

export const RateLimiterCard: React.FC<RateLimiterCardProps> = ({ limiter, onClick }) => {
  const IconComponent = (Icons as any)[limiter.iconName] || Icons.HelpCircle;

  return (
    <motion.div
      layoutId={`card-${limiter.id}`}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(limiter.id)}
      className="relative cursor-pointer bg-slate-900 border-2 border-slate-800 p-6 rounded-none flex flex-col justify-between h-64 baby-blue-glow-hover transition-all group overflow-hidden"
    >
      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <IconComponent size={120} />
      </div>

      <div>
        <IconComponent className="text-[#97B3D2] mb-4 w-8 h-8" />
        <h3 className="font-impact text-3xl leading-none mb-1">{limiter.title}</h3>
        <p className="text-slate-400 font-mono text-xs uppercase tracking-tighter">
          {limiter.subtitle}
        </p>
      </div>

      <div className="mt-4">
        <div className="h-1 w-12 bg-[#97B3D2] group-hover:w-full transition-all duration-500"></div>
        <p className="mt-3 text-sm text-slate-500 line-clamp-2 italic">
          "{limiter.diagnosis.split('.')[0]}..."
        </p>
      </div>
    </motion.div>
  );
};
