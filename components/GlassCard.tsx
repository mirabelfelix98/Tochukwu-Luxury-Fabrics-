import React from 'react';
import { CardProps } from '../types.ts';

export const GlassCard: React.FC<CardProps> = ({ title, description, icon, className = "" }) => {
  return (
    <div className={`glass p-8 rounded-2xl transition-all duration-300 hover:bg-white/5 hover:-translate-y-1 group ${className}`}>
      {icon && <div className="mb-6 text-yellow-500 group-hover:scale-110 transition-transform duration-300">{icon}</div>}
      <h3 className="text-xl font-bold mb-3 text-slate-100 group-hover:text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed group-hover:text-slate-300">{description}</p>
    </div>
  );
};