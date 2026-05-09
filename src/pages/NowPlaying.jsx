import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Heart, 
  Repeat, 
  Shuffle, 
  MoreHorizontal,
  ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import albumArt from '../assets/album_cover.png';

const NowPlaying = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [isLiked, setIsLiked] = useState(false);
  
  // Dummy song data
  const song = {
    title: "Celestial Vibrations",
    artist: "Aether Dynamics",
    duration: "4:24",
    currentTime: "1:18"
  };

  // Sound wave animation bars
  const bars = Array.from({ length: 40 });

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-hidden flex flex-col items-center justify-center font-sans">
      
      {/* 1. Immersive Background Layer */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110 blur-[80px] opacity-60"
          style={{ backgroundImage: `url(${albumArt})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-3xl" />
      </div>

      {/* 2. Top Navigation */}
      <header className="absolute top-0 w-full p-8 flex justify-between items-center z-20">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all border border-white/10"
        >
          <ChevronDown size={24} />
        </button>
        <div className="text-center">
          <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/50 mb-1">Now Playing</p>
          <h2 className="text-xs font-bold tracking-wider">SONEXA PREMIUM</h2>
        </div>
        <button className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all border border-white/10">
          <MoreHorizontal size={24} />
        </button>
      </header>

      {/* 3. Main Content Layer */}
      <main className="relative z-10 w-full max-w-md px-8 flex flex-col items-center">
        
        {/* Large Album Cover */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: isPlaying ? 1.05 : 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative w-full aspect-square mb-12 group"
        >
          <div className="absolute inset-0 bg-[#22c55e]/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <img 
            src={albumArt} 
            alt="Album Cover" 
            className="w-full h-full object-cover rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative z-10"
          />
          
          {/* Subtle Pulse Effect when playing */}
          {isPlaying && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-[#22c55e]/10 rounded-[2.5rem] z-0"
            />
          )}
        </motion.div>

        {/* Song Info */}
        <div className="w-full mb-8">
          <div className="flex justify-between items-end mb-2">
            <div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl font-black tracking-tight mb-1"
              >
                {song.title}
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0.6 }}
                transition={{ delay: 0.1 }}
                className="text-lg font-medium text-[#22c55e]"
              >
                {song.artist}
              </motion.p>
            </div>
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-full transition-all ${isLiked ? 'text-[#22c55e]' : 'text-white/40 hover:text-white'}`}
            >
              <Heart size={28} fill={isLiked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full mb-10">
          <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3 group cursor-pointer">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#22c55e] to-[#4ade80]"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 bg-white/10 transition-opacity" />
          </div>
          <div className="flex justify-between text-[11px] font-bold text-white/40 tracking-widest">
            <span>{song.currentTime}</span>
            <span>{song.duration}</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-between w-full mb-12">
          <button className="text-white/40 hover:text-white transition-colors">
            <Shuffle size={20} />
          </button>
          
          <div className="flex items-center gap-8">
            <button className="text-white hover:scale-110 transition-transform">
              <SkipBack size={36} fill="currentColor" />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-white/10"
            >
              {isPlaying ? <Pause size={36} fill="black" /> : <Play size={36} className="ml-1" fill="black" />}
            </button>
            
            <button className="text-white hover:scale-110 transition-transform">
              <SkipForward size={36} fill="currentColor" />
            </button>
          </div>

          <button className="text-white/40 hover:text-white transition-colors">
            <Repeat size={20} />
          </button>
        </div>

        {/* Animated Sound Wave (only visible when playing) */}
        <div className="flex items-end gap-[3px] h-8 mb-8 opacity-40">
          {bars.map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isPlaying ? [10, Math.random() * 32, 10] : 4 
              }}
              transition={{ 
                duration: 0.5 + Math.random(), 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-[2px] bg-[#22c55e] rounded-full"
            />
          ))}
        </div>

        {/* Device Selection */}
        <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
          <Volume2 size={14} />
          <span>Listening on Sonexa Premium</span>
        </div>

      </main>

      {/* Glassmorphism Navigation Bar Overlay (Bottom) */}
      <footer className="absolute bottom-8 w-full px-8 flex justify-center z-20">
         <div className="px-6 py-3 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 flex items-center gap-8 text-white/60">
            <button className="hover:text-white transition-colors text-xs font-bold">Lyrics</button>
            <div className="w-[1px] h-4 bg-white/10" />
            <button className="hover:text-white transition-colors text-xs font-bold">Queue</button>
            <div className="w-[1px] h-4 bg-white/10" />
            <button className="hover:text-white transition-colors text-xs font-bold">Related</button>
         </div>
      </footer>

      {/* Decorative Light Leak */}
      <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-[#22c55e]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />
    </div>
  );
};

export default NowPlaying;
