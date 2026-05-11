import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Heart, Clock, MoreVertical, Sparkles } from 'lucide-react';

const ContentCard = ({ item, isPlaying = false }) => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div 
      onClick={() => navigate(`/content/${item.id}`)}
      whileHover={{ 
        y: -12,
        scale: 1.02,
      }}
      whileTap={{ scale: 0.98 }}
      className="group relative bg-white/[0.03] hover:bg-white/[0.06] p-[16px] md:p-[20px] lg:p-[24px] rounded-[24px] md:rounded-[28px] lg:rounded-[32px] transition-all duration-700 cursor-pointer border border-white/5 hover:border-[#1ed760]/20 shadow-premium backdrop-blur-3xl overflow-hidden"
    >
      {/* Cinematic Glass Shimmer */}
      <motion.div 
        className="absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent w-[300%] h-full -translate-x-full group-hover:animate-shimmer"
        style={{ pointerEvents: 'none' }}
      />

      {/* Artwork Image Container (Polished) */}
      <div className={`aspect-square rounded-[16px] md:rounded-[20px] lg:rounded-[24px] mb-[16px] md:mb-[20px] lg:mb-[24px] overflow-hidden relative shadow-premium bg-gradient-to-br ${item.color || 'from-zinc-800 to-black'} flex items-center justify-center z-10 border border-white/5`}>
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover absolute inset-0 z-10 transition-transform duration-1000 group-hover:scale-110"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <span className="text-4xl md:text-6xl font-black opacity-10 z-0 select-none">{item.title[0]}</span>
        
        {/* Luxury Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 flex items-center justify-center backdrop-blur-[2px]">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="w-[48px] h-[48px] md:w-[56px] md:h-[56px] lg:w-[68px] lg:h-[68px] bg-[#1ed760] text-black rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(30,215,96,0.4)] transform transition-all duration-300"
            >
              <Play size={28} fill="black" className="ml-1" strokeWidth={1.5} />
            </motion.div>
        </div>

        {/* Live EQ Visualizer */}
        {isPlaying && (
          <div className="absolute bottom-[12px] md:bottom-[20px] left-[12px] md:left-[20px] z-30 flex items-end gap-[3px] md:gap-[4px] h-[16px] md:h-[20px] bg-black/80 backdrop-blur-2xl p-[8px] md:p-[12px] rounded-xl md:rounded-2xl border border-white/10 shadow-glow-green">
            {[0.5, 0.9, 0.7, 1.0, 0.6].map((h, i) => (
              <motion.div 
                key={i}
                animate={{ height: [h*10, h*16, h*10] }}
                transition={{ duration: 0.6 + i*0.1, repeat: Infinity, ease: "easeInOut" }}
                className="w-[2px] md:w-[3px] bg-[#1ed760] rounded-full"
              />
            ))}
          </div>
        )}

        {/* Premium Badge */}
        {item.isPremium && (
          <div className="absolute top-[12px] md:top-[20px] right-[12px] md:right-[20px] z-30 px-[10px] md:px-[16px] py-[4px] md:py-[8px] bg-black/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-[6px] md:gap-[10px] shadow-premium">
            <Sparkles size={14} className="text-[#1ed760]" fill="currentColor" strokeWidth={1.5} />
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.25em] text-white">Premium</span>
          </div>
        )}
      </div>

      {/* Metadata (Editorial Layout) */}
      <div className="space-y-[8px] md:space-y-[10px] lg:space-y-[12px] px-[4px] md:px-[6px] lg:px-[8px] z-10 relative">
        <div className="flex items-start justify-between gap-[12px] md:gap-[16px]">
           <div className="min-w-0">
             <h3 className="text-[15px] md:text-[17px] lg:text-[19px] font-black text-white truncate leading-tight tracking-tight group-hover:text-[#1ed760] transition-colors mb-0.5 md:mb-1 font-heading">
               {item.title}
             </h3>
             <p className="text-[10px] md:text-[11px] lg:text-[12px] text-white/40 truncate">
               {item.creator}
             </p>
           </div>
           <motion.button 
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.8 }}
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className={`transition-colors mt-0.5 md:mt-1 ${isLiked ? 'text-[#1ed760]' : 'text-white/30 hover:text-white'}`}
           >
              <Heart size={22} fill={isLiked ? "currentColor" : "none"} strokeWidth={1.5} />
           </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentCard;
