import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Volume2, Plus, Share2, Timer, Zap, Shuffle, Repeat } from 'lucide-react';
import { dummyData } from '../services/data';

const ListenMode = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = dummyData.find(d => d.id === parseInt(id));

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');

  const audioRef = useRef(new Audio(item?.audioUrl || ''));

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
      setCurrentTime(formatTime(audio.currentTime));
    };

    const handleLoadedMetadata = () => {
      setDuration(formatTime(audio.duration));
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    audioRef.current.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const newProgress = parseFloat(e.target.value);
    const newTime = (newProgress / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(newProgress);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!item) return <div className="p-8 text-center text-white">Not found</div>;

  return (
    <div className="min-h-screen text-white flex flex-col p-8 md:p-16 relative overflow-hidden font-sans">
      {/* Cinematic Immersive Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#050505]">
        {/* Base Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1a0f05] via-black to-[#0a0a0a]" />
        
        {/* Animated Radial Glows */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-orange-600/20 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[#5e3a1a]/30 rounded-full blur-[120px]" 
        />

        {/* Ambient Lighting Accents */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.05),transparent_70%)]" />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.3
              }}
              animate={{ 
                y: [null, "-20%"],
                opacity: [null, 0.6, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 5
              }}
              className="absolute w-1 h-1 bg-orange-200/40 rounded-full blur-[1px]"
            />
          ))}
        </div>

        {/* Glassmorphism Blur Overlay */}
        <div className="absolute inset-0 backdrop-blur-[80px] bg-black/20" />
      </div>

      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between z-10 mb-16 max-w-5xl mx-auto w-full">
        <button 
          onClick={() => navigate(-1)} 
          className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl backdrop-blur-3xl transition-all border border-white/5 group"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="text-center">
           <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
              <div className="w-1.5 h-1.5 bg-[#1ed760] rounded-full animate-ping" />
              <p className="text-[9px] uppercase font-black tracking-[0.3em] text-[#94a3b8]">Hi-Fi Audio Stream</p>
           </div>
           <h2 className="text-lg font-black tracking-tighter">{item.title}</h2>
        </div>

        <button className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl backdrop-blur-3xl transition-all border border-white/5">
          <Share2 size={20} />
        </button>
      </header>

      {/* Main Player Core */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 w-full">
          
          {/* Artwork Section (The Visual Hero) */}
          <div className="relative group shrink-0 perspective-[1000px]">
            {/* Subtle Reflection Underneath */}
            <div className="absolute -bottom-[80px] left-1/2 -translate-x-1/2 w-[90%] h-[80px] bg-gradient-to-t from-orange-500/10 to-transparent blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-1000" />

            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotateX: [0, 2, 0],
                rotateY: [0, -2, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className={`w-[280px] h-[280px] md:w-[380px] md:h-[380px] lg:w-[450px] lg:h-[450px] rounded-[48px] shadow-premium shadow-black/80 flex items-center justify-center bg-gradient-to-br ${item.color || 'from-zinc-700 to-black'} relative overflow-hidden border border-white/10 z-10 group-hover:shadow-[0_80px_160px_rgba(0,0,0,0.8)] transition-all duration-700`}
            >
               {item.imageUrl && (
                 <img 
                   src={item.imageUrl} 
                   alt={item.title} 
                   className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-1000 group-hover:scale-105"
                 />
               )}
               <span className="text-[14rem] font-black opacity-10 select-none z-0 tracking-tighter">{item.title[0]}</span>
               
               {/* Cinematic Overlays */}
               <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 z-20 pointer-events-none" />
               <div className="absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/5 to-transparent w-[300%] h-full -translate-x-full group-hover:animate-shimmer pointer-events-none" />
            </motion.div>
            
            {/* Dynamic Glow Layer */}
            <div className={`absolute inset-[-20%] bg-gradient-to-br ${item.color || 'from-[#1ed760]/20 to-transparent'} blur-[120px] opacity-40 rounded-full -z-10 group-hover:opacity-70 transition-opacity duration-1000`} />
            
            {/* Playback Badge (Redesigned) */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-3xl text-white px-[32px] py-[16px] rounded-[24px] font-black text-[11px] uppercase tracking-widest shadow-premium z-40 border border-white/10 flex items-center gap-[16px]">
               <motion.div 
                 animate={{ opacity: isPlaying ? [0.4, 1, 0.4] : 0.4 }}
                 transition={{ duration: 1.5, repeat: Infinity }}
                 className="w-2.5 h-2.5 bg-[#1ed760] rounded-full shadow-glow-green" 
               />
               {isPlaying ? 'ACTIVE STREAM' : 'STREAM PAUSED'}
            </div>
          </div>

          {/* Info & Controls Section */}
          <div className="flex-1 w-full text-center lg:text-left">
            <div className="mb-12">
              <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter leading-tight">{item.title}</h1>
              <div className="flex items-center justify-center lg:justify-start gap-4">
                 <p className="text-2xl text-[#94a3b8] font-bold tracking-tight">{item.creator}</p>
                 <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                 <span className="text-sm font-black text-[#1ed760] uppercase tracking-widest">Master Quality</span>
              </div>
            </div>

            {/* Premium Progress Bar Core */}
            <div className="w-full mb-12 group/progress">
              <div className="relative h-10 flex items-center">
                {/* Visual Track (Background) */}
                <div className="absolute w-full h-[3px] bg-white/10 rounded-full" />
                
                {/* Visual Progress (Glowing) */}
                <motion.div 
                   className="absolute h-[3px] bg-[#1ed760] rounded-full z-10 shadow-[0_0_20px_rgba(30,215,96,0.6)]" 
                   initial={false}
                   animate={{ width: `${progress}%` }}
                   transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />

                {/* Animated Thumb */}
                <motion.div 
                  className="absolute w-5 h-5 bg-white rounded-full z-20 shadow-[0_0_15px_rgba(255,255,255,0.5)] border-[3px] border-[#1ed760] pointer-events-none"
                  style={{ left: `calc(${progress}% - 10px)` }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                    boxShadow: isPlaying ? "0 0 20px rgba(30,215,96,0.4)" : "0 0 10px rgba(255,255,255,0.2)"
                  }}
                  whileHover={{ scale: 1.3 }}
                />

                {/* Hidden Range Input for Interaction */}
                <input 
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={handleSeek}
                  className="absolute w-full h-full opacity-0 cursor-pointer z-30"
                />
              </div>
              
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black text-white tabular-nums tracking-widest">{currentTime}</span>
                  <div className="w-1 h-1 bg-white/20 rounded-full" />
                </div>
                <div className="flex items-center gap-2 text-[#94a3b8]">
                  <div className="w-1 h-1 bg-white/20 rounded-full" />
                  <span className="text-[11px] font-black tabular-nums tracking-widest uppercase">{duration}</span>
                </div>
              </div>
            </div>

            {/* Redesigned Control Section */}
            <div className="flex items-center justify-center gap-6 md:gap-10 px-8 py-10 rounded-[48px] bg-white/[0.02] border border-white/5 backdrop-blur-3xl shadow-[25px_25px_50px_rgba(0,0,0,0.4),-10px_-10px_30px_rgba(255,255,255,0.02)]">
              
              <motion.button 
                whileHover={{ scale: 1.2, color: '#1ed760' }}
                whileTap={{ scale: 0.9 }}
                className="text-white/30 transition-colors cursor-pointer"
              >
                <Shuffle size={24} />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.1, color: '#ffffff' }}
                whileTap={{ scale: 0.9 }}
                className="text-white/60 transition-all cursor-pointer"
              >
                <SkipBack size={44} fill="currentColor" />
              </motion.button>
              
              <motion.button 
                onClick={togglePlay}
                whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(30, 215, 96, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="w-18 h-18 bg-[#1ed760] text-black rounded-full flex items-center justify-center transition-all shadow-[0_15px_40px_rgba(30,215,96,0.2)] cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {isPlaying 
                  ? <Pause size={32} fill="black" /> 
                  : <Play size={32} className="ml-1" fill="black" />
                }
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.1, color: '#ffffff' }}
                whileTap={{ scale: 0.9 }}
                className="text-white/60 transition-all cursor-pointer"
              >
                <SkipForward size={44} fill="currentColor" />
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.2, color: '#1ed760' }}
                whileTap={{ scale: 0.9 }}
                className="text-white/30 transition-colors cursor-pointer"
              >
                <Repeat size={24} />
              </motion.button>
            </div>
          </div>
        </div>


      </main>
    </div>
  );
};

export default ListenMode;
