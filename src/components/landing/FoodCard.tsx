import React from 'react';
import { Bookmark } from 'lucide-react';

export const FoodCard = () => {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-3xl p-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] border border-orange-100/50">
      <div className="relative h-48 bg-slate-100 rounded-2xl overflow-hidden mb-4 group">
        <img 
          src="https://images.unsplash.com/photo-1551183053-bf91b1dce039?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          alt="Food"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <span className="text-[#FF4D00] text-xs font-bold">★ 9.4</span>
        </div>
      </div>
      <div className="px-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-slate-900 leading-tight">Spicy Vodka Pasta</h3>
            <p className="text-xs text-slate-500 font-medium">Osteria Bottega</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#FFF5E6] flex items-center justify-center text-[#FF4D00]">
            <Bookmark size={14} />
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-green-100 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-purple-100 border-2 border-white"></div>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">Liked by Sofia + 12 friends</p>
        </div>
      </div>
    </div>
  );
};

