import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Volume2, Plus, Share2, Timer, Zap } from 'lucide-react';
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
      {/* Immersive Background Layer - High Fidelity Glow */}
      <div className="absolute inset-0 z-0">
         <div className={`absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-gradient-to-br ${item.color || 'from-emerald-500 to-green-900'} opacity-10 blur-[150px] animate-pulse`} />
         <div className={`absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-tl ${item.color || 'from-emerald-500 to-green-900'} opacity-5 blur-[120px]`} />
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
          
          {/* Artwork Section */}
          <div className="relative group shrink-0">
            <motion.div 
              animate={{ scale: isPlaying ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className={`w-72 h-72 md:w-[450px] md:h-[450px] rounded-[3.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.6)] flex items-center justify-center bg-gradient-to-br ${item.color || 'from-zinc-700 to-black'} relative overflow-hidden ring-1 ring-white/10`}
            >
               {item.imageUrl && (
                 <img 
                   src={item.imageUrl} 
                   alt={item.title} 
                   className="absolute inset-0 w-full h-full object-cover z-10"
                   onLoad={(e) => { e.target.nextSibling.style.display = 'none'; }}
                   onError={(e) => { e.target.style.display = 'none'; }}
                 />
               )}
               <span className="text-[14rem] font-black opacity-10 select-none z-0 tracking-tighter">{item.title[0]}</span>
               <div className="absolute inset-0 bg-black/10 z-20 pointer-events-none" />
            </motion.div>
            
            {/* Playback Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl z-30 flex items-center gap-2">
               {isPlaying ? 'PLAYING NOW' : 'PAUSED'}
               <div className="flex gap-0.5">
                  {[1,2,3].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: isPlaying ? [4, 8, 4] : 4 }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i*0.1 }}
                      className="w-[2px] bg-black rounded-full"
                    />
                  ))}
               </div>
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

            {/* Premium Progress Bar */}
            <div className="w-full space-y-6 mb-12 group/progress">
              <div className="relative pt-2">
                <input 
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={handleSeek}
                  className="w-full h-2 bg-white/5 rounded-full appearance-none cursor-pointer accent-[#1ed760] group-hover/progress:h-3 transition-all"
                />
                <div 
                   className="absolute top-2 left-0 h-2 bg-[#1ed760] rounded-full pointer-events-none group-hover/progress:h-3 transition-all" 
                   style={{ width: `${progress}%` }} 
                />
              </div>
              <div className="flex justify-between text-xs font-black text-[#94a3b8] tracking-[0.2em] uppercase">
                <span className="text-white">{currentTime}</span>
                <span>{duration}</span>
              </div>
            </div>

            {/* Controls Hub */}
            <div className="flex items-center justify-between lg:justify-start lg:gap-12 w-full">
              <button 
                onClick={() => setPlaybackSpeed(prev => prev >= 2 ? 0.5 : prev + 0.5)}
                className="w-16 h-16 flex flex-col items-center justify-center bg-white/5 rounded-3xl text-[10px] font-black hover:bg-white hover:text-black transition-all border border-white/5"
              >
                <span className="opacity-50">SPEED</span>
                <span className="text-sm">{playbackSpeed}x</span>
              </button>
              
              <div className="flex items-center gap-10">
                <button className="text-[#94a3b8] hover:text-white transition-all hover:scale-110 active:scale-90">
                  <SkipBack size={48} fill="currentColor" />
                </button>
                <button 
                  onClick={togglePlay}
                  className="w-28 h-28 bg-[#1ed760] text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_20px_60px_rgba(30,215,96,0.3)] group"
                >
                  {isPlaying 
                    ? <Pause size={48} fill="black" /> 
                    : <Play size={48} className="ml-2" fill="black" />
                  }
                </button>
                <button className="text-[#94a3b8] hover:text-white transition-all hover:scale-110 active:scale-90">
                  <SkipForward size={48} fill="currentColor" />
                </button>
              </div>

              <button className="w-16 h-16 flex items-center justify-center bg-white/5 rounded-3xl text-[#94a3b8] hover:text-[#1ed760] transition-all border border-white/5">
                <Plus size={28} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-24 flex items-center gap-12 text-[#94a3b8] bg-white/5 px-10 py-5 rounded-[2.5rem] border border-white/5 backdrop-blur-xl">
           <button className="hover:text-white flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors">
              <Volume2 size={20} />
              <span>Output</span>
           </button>
           <div className="w-px h-4 bg-white/10" />
           <button className="hover:text-white flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors">
              <Timer size={20} />
              <span>Sleep</span>
           </button>
           <div className="w-px h-4 bg-white/10" />
           <button className="hover:text-white flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors">
              <Zap size={20} />
              <span>Enhance</span>
           </button>
        </div>
      </main>
    </div>
  );
};

export default ListenMode;
