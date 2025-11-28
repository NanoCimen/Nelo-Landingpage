import React from 'react';
import { motion } from 'framer-motion';

interface FeatureProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  delay: number;
}

export const Feature: React.FC<FeatureProps> = ({ title, desc, icon, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay: delay }}
    className="flex flex-col gap-3 p-6 rounded-3xl bg-white/60 border border-orange-100/50 backdrop-blur-sm hover:bg-white transition-all duration-300"
  >
    <div className="w-10 h-10 rounded-full bg-[#FF4D00]/10 flex items-center justify-center text-[#FF4D00] mb-2">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-slate-900 tracking-tight">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </motion.div>
);

