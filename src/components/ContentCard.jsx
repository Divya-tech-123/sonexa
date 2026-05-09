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
      whileHover={{ y: -5 }}
      className="group relative bg-[#121212]/50 hover:bg-[#181818] p-4 rounded-3xl transition-all duration-500 cursor-pointer border border-white/5 hover:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.4)] backdrop-blur-sm"
    >
      {/* Artwork Image Container */}
      <div className={`aspect-square rounded-2xl mb-5 overflow-hidden relative shadow-2xl bg-gradient-to-br ${item.color || 'from-zinc-700 to-black'} flex items-center justify-center`}>
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover absolute inset-0 z-10 transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <span className="text-5xl font-black opacity-20 z-0">{item.title[0]}</span>
        
        {/* Play Button Overlay (High End) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 bg-[#1ed760] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(30,215,96,0.4)] transform transition-all duration-300"
            >
              <Play size={28} fill="black" className="ml-1 text-black" />
            </motion.div>
        </div>

        {/* Animated Equalizer */}
        {isPlaying && (
          <div className="absolute bottom-3 left-3 z-30 flex items-end gap-[3px] h-4 bg-black/60 backdrop-blur-xl p-2 rounded-full border border-white/10">
            {[0.4, 0.8, 0.6, 0.9, 0.5].map((h, i) => (
              <motion.div 
                key={i}
                animate={{ height: [h*10, h*14, h*10] }}
                transition={{ duration: 0.5 + i*0.1, repeat: Infinity, ease: "easeInOut" }}
                className="w-[2.5px] bg-[#1ed760] rounded-full"
              />
            ))}
          </div>
        )}

        {/* Premium Badge (Sleek) */}
        {item.isPremium && (
          <div className="absolute top-3 right-3 z-30 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-1.5">
            <Sparkles size={10} className="text-[#1ed760]" fill="currentColor" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white">Premium</span>
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between gap-2">
           <h3 className="text-lg font-black text-white truncate leading-tight tracking-tight">
             {item.title}
           </h3>
           <button 
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className={`transition-colors ${isLiked ? 'text-[#1ed760]' : 'text-[#b3b3b3] hover:text-white'}`}
           >
              <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
           </button>
        </div>
        <p className="text-sm text-[#94a3b8] font-bold truncate tracking-tight uppercase text-[10px] tracking-[0.15em]">
          {item.creator}
        </p>
      </div>
    </motion.div>
  );
};

export default ContentCard;
