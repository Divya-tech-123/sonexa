import { motion } from 'framer-motion';
import { Play, SkipBack, SkipForward, Maximize2, Repeat, Volume2, ListMusic, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import albumArt from '../assets/album_cover.png';

const PlayerBar = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-20 md:bottom-0 left-0 right-0 h-24 bg-black border-t border-white/5 px-4 flex items-center justify-between z-[100]"
    >
      {/* 1. Track Info Section */}
      <div 
        className="flex items-center gap-4 w-[30%] min-w-0"
        onClick={() => navigate('/now-playing')}
      >
        <div className="relative w-14 h-14 overflow-hidden rounded shadow-lg shrink-0">
          <img src={albumArt} alt="Now Playing" className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-white truncate hover:underline cursor-pointer">Celestial Vibrations</h4>
          <p className="text-xs text-[#b3b3b3] truncate hover:underline cursor-pointer">Aether Dynamics</p>
        </div>
        <button className="text-[#b3b3b3] hover:text-white transition-colors ml-2">
          <Heart size={16} />
        </button>
      </div>

      {/* 2. Main Player Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-[40%]">
        <div className="flex items-center gap-6">
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Repeat size={18} />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            <Play size={20} fill="black" className="ml-1" />
          </button>

          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipForward size={24} fill="currentColor" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <ListMusic size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-[10px] text-[#b3b3b3] tabular-nums min-w-[30px] text-right">1:18</span>
          <div className="flex-1 h-1 bg-white/20 rounded-full relative group cursor-pointer">
             <div 
               className="absolute top-0 left-0 h-full bg-white group-hover:bg-[#1ed760] transition-colors rounded-full" 
               style={{ width: '35%' }}
             />
             {/* Knob */}
             <div 
               className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
               style={{ left: '35%' }}
             />
          </div>
          <span className="text-[10px] text-[#b3b3b3] tabular-nums min-w-[30px]">4:24</span>
        </div>
      </div>

      {/* 3. Extra Controls Section */}
      <div className="flex items-center justify-end gap-4 w-[30%]">
        <div className="flex items-center gap-2 text-[#b3b3b3] hover:text-white transition-colors cursor-pointer group">
          <Volume2 size={20} />
          <div className="w-24 h-1 bg-white/20 rounded-full relative overflow-hidden">
            <div className="w-[70%] h-full bg-white group-hover:bg-[#1ed760] transition-colors" />
          </div>
        </div>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Maximize2 size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default PlayerBar;
