import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Maximize2, Repeat, Volume2, ListMusic, Heart, Shuffle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import albumArt from '../assets/album_cover.png';

const PlayerBar = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-[72px] lg:bottom-0 left-0 right-0 h-[72px] md:h-[84px] lg:h-[88px] bg-black/80 backdrop-blur-3xl border-t border-white/10 px-[16px] md:px-[24px] lg:px-[32px] flex items-center justify-between z-[100] shadow-premium"
    >
      {/* 1. Track Info Section */}
      <div 
        className="flex items-center gap-[12px] w-[30%] min-w-0 group cursor-pointer"
        onClick={() => navigate('/now-playing')}
      >
        <div className="relative w-[40px] h-[40px] md:w-[48px] md:h-[48px] lg:w-[56px] lg:h-[56px] overflow-hidden rounded-[8px] md:rounded-[12px] lg:rounded-[14px] shadow-premium shrink-0 border border-white/10">
          <img src={albumArt} alt="Now Playing" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="min-w-0">
          <h4 className="text-[12px] md:text-[14px] lg:text-[15px] font-bold text-white truncate group-hover:text-[#1ed760] transition-colors leading-tight font-heading">Celestial Vibrations</h4>
          <p className="text-[9px] md:text-[10px] lg:text-[11px] text-white/40 truncate">Aether Dynamics</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.2, color: '#1ed760' }}
          className="hidden lg:block text-white/20 transition-colors ml-[12px]"
        >
          <Heart size={18} strokeWidth={1.5} />
        </motion.button>
      </div>

      {/* 2. Main Player Controls */}
      <div className="flex flex-col items-center gap-[4px] md:gap-[8px] flex-1 lg:max-w-[40%] px-4">
        <div className="flex items-center gap-[16px] md:gap-[20px] lg:gap-[24px]">
          <motion.button 
            whileHover={{ scale: 1.1, color: '#1ed760' }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:block text-white/30 transition-colors"
          >
            <Shuffle size={16} strokeWidth={1.5} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1, color: '#ffffff' }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:flex w-[32px] h-[32px] lg:w-[36px] lg:h-[36px] rounded-full bg-white/[0.03] border border-white/5 items-center justify-center text-white/50 transition-all hover:bg-white/10"
          >
            <SkipBack size={18} fill="currentColor" strokeWidth={1.5} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(30, 215, 96, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="w-[36px] h-[36px] md:w-[48px] md:h-[48px] lg:w-[56px] lg:h-[56px] bg-[#1ed760] text-black rounded-full flex items-center justify-center transition-all shadow-premium relative overflow-hidden"
          >
            <Play size={18} fill="black" className="ml-0.5 md:hidden" strokeWidth={1.5} />
            <Play size={22} fill="black" className="ml-0.5 hidden md:block lg:hidden" strokeWidth={1.5} />
            <Play size={26} fill="black" className="ml-1 hidden lg:block" strokeWidth={1.5} />
          </motion.button>
 
          <motion.button 
            whileHover={{ scale: 1.1, color: '#ffffff' }}
            whileTap={{ scale: 0.9 }}
            className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] lg:w-[36px] lg:h-[36px] rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/50 transition-all hover:bg-white/10"
          >
            <SkipForward size={16} fill="currentColor" className="lg:hidden" strokeWidth={1.5} />
            <SkipForward size={18} fill="currentColor" className="hidden lg:block" strokeWidth={1.5} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.2, color: '#1ed760' }}
            whileTap={{ scale: 0.9 }}
            className="hidden lg:block text-white/30 transition-colors"
          >
            <Repeat size={18} strokeWidth={1.5} />
          </motion.button>
        </div>

        {/* Progress Bar - Hidden on small mobile, visible on tablet/desktop */}
        <div className="hidden sm:flex w-full items-center gap-[10px] md:gap-[16px] group">
          <span className="text-[9px] md:text-[10px] font-black text-white/30 tabular-nums min-w-[25px] md:min-w-[35px] text-right">1:18</span>
          
          <div className="flex-1 relative h-[12px] md:h-[24px] flex items-center cursor-pointer">
            <div className="absolute w-full h-[2px] md:h-[3px] bg-white/10 rounded-full overflow-hidden" />
            <motion.div 
              className="absolute h-[2px] md:h-[3px] bg-gradient-to-r from-[#1ed760] to-green-400 rounded-full z-10 shadow-glow-green" 
              style={{ width: '35%' }}
            />
          </div>

          <span className="text-[8px] md:text-[9px] font-black text-white/30 tabular-nums min-w-[20px] md:min-w-[30px]">4:24</span>
        </div>
      </div>

      {/* 3. Extra Controls - Hidden on mobile & tablet */}
      <div className="hidden lg:flex items-center justify-end gap-[16px] w-[30%]">
        <motion.button 
          whileHover={{ scale: 1.1, color: '#ffffff' }}
          className="text-white/40 transition-colors"
        >
          <ListMusic size={18} strokeWidth={1.5} />
        </motion.button>
 
        <div className="flex items-center gap-[10px] text-white/40 hover:text-white transition-colors cursor-pointer group w-[110px]">
          <Volume2 size={18} strokeWidth={1.5} className="shrink-0" />
          <div className="flex-1 h-[4px] bg-white/10 rounded-full relative overflow-hidden">
            <motion.div 
              className="absolute h-full bg-white group-hover:bg-[#1ed760] transition-colors" 
              style={{ width: '70%' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PlayerBar;
