import React, { useState, useEffect } from 'react';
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
  ChevronDown,
  ListMusic,
  Mic2,
  MonitorSpeaker
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import albumArt from '../assets/album_cover.png';

const NowPlaying = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('up-next'); // lyrics, up-next, related

  // Dummy song data
  const song = {
    title: "Midnight City (Remastered)",
    artist: "Aether Dynamics & The Neon Lights",
    album: "Synthwave Dreams Vol. 1",
    duration: "4:24",
    currentTime: "1:18",
    genre: "Electronic / Synthwave",
    quality: "Lossless Audio",
    bitrate: "24-bit / 192 kHz",
    year: "2026"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] w-full h-full bg-[#050505] text-white overflow-hidden font-sans flex flex-col md:flex-row"
    >

      {/* Immersive Cinematic Background */}
      {/* Cinematic Immersive Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#050505]">
        {/* Album Art Blur Layer */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 blur-[100px] opacity-30"
          style={{ backgroundImage: `url(${albumArt})` }}
        />

        {/* Base Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f05] via-black/90 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.1),transparent_50%)]" />

        {/* Animated Radial Glows */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[100vw] md:w-[70vw] h-[100vw] md:h-[70vw] bg-orange-600/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.1, 0.15, 0.1],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[100vw] md:w-[60vw] h-[100vw] md:h-[60vw] bg-[#3f2a14]/20 rounded-full blur-[140px]"
        />

        {/* Floating Futuristic Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: [null, "-30%"],
                opacity: [0, 0.5, 0],
                x: [null, (Math.random() - 0.5) * 10 + "%"]
              }}
              transition={{
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 10
              }}
              className="absolute w-1.5 h-1.5 bg-orange-300/10 rounded-full blur-[2px]"
            />
          ))}
        </div>

        {/* High-Fidelity Blur Overlay */}
        <div className="absolute inset-0 backdrop-blur-[60px] bg-black/40" />
      </div>

      {/* Top Navigation Bar - Shared across both panes */}
      <header className="absolute top-0 w-full px-6 md:px-10 py-6 md:py-8 flex justify-between items-center z-50">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition-all backdrop-blur-xl group cursor-pointer"
        >
          <ChevronDown size={22} className="text-white/70 group-hover:text-white" />
        </button>
        <div className="hidden md:flex bg-white/5 backdrop-blur-2xl rounded-full p-1 border border-white/5">
          <button
            className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'lyrics' ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white'}`}
            onClick={() => setActiveTab('lyrics')}
          >
            Lyrics
          </button>
          <button
            className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'up-next' ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white'}`}
            onClick={() => setActiveTab('up-next')}
          >
            Up Next
          </button>
          <button
            className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'related' ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white'}`}
            onClick={() => setActiveTab('related')}
          >
            Related
          </button>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition-all backdrop-blur-xl group cursor-pointer">
          <MoreHorizontal size={22} className="text-white/70 group-hover:text-white" />
        </button>
      </header>

      {/* LEFT PANE: Album Artwork (The Visual Hero) */}
      <div className="relative z-10 w-full md:w-1/2 h-[45vh] md:h-full flex items-center justify-center p-8 md:p-12 lg:p-24 pt-24 md:pt-0 perspective-[2000px]">

        {/* Floating Hero Container */}
        <div className="relative group">
          {/* Subtle Reflection Underneath */}
          <div className="absolute -bottom-[40px] md:-bottom-[50px] lg:-bottom-[64px] left-1/2 -translate-x-1/2 w-[90%] h-[64px] bg-gradient-to-t from-orange-500/10 to-transparent blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-1000" />

          <motion.div
            animate={{
              y: [0, -16, 0],
              rotateX: [0, 2, 0],
              rotateY: [0, -2, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[220px] h-[220px] md:w-[300px] md:h-[300px] lg:w-[420px] lg:h-[420px] rounded-[32px] md:rounded-[40px] lg:rounded-[48px] shadow-premium shadow-black/80 transition-all duration-700 overflow-hidden border border-white/10 group-hover:shadow-[0_64px_128px_rgba(0,0,0,0.8)]"
          >
            {/* Ambient Outer Glow */}
            <div className="absolute inset-[-20%] bg-gradient-to-br from-orange-500/20 via-transparent to-[#1ed760]/20 blur-[100px] opacity-60 group-hover:opacity-100 transition-opacity duration-1000" />

            {/* The Artwork */}
            <img
              src={albumArt}
              alt="Album Art"
              className="w-full h-full object-cover relative z-10 transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Cinematic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 z-20 pointer-events-none" />
            <div className="absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/5 to-transparent w-[300%] h-full -translate-x-full group-hover:animate-shimmer pointer-events-none" />
          </motion.div>

          {/* Floating Information Glass Layer */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-8 -right-8 px-[24px] py-[16px] bg-white/5 backdrop-blur-3xl rounded-[24px] border border-white/10 shadow-premium z-30 hidden md:flex items-center gap-[12px]"
          >
            <div className="w-[10px] h-[10px] rounded-full bg-[#1ed760] animate-pulse shadow-glow-green" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Lossless 24-bit</span>
          </motion.div>
        </div>
      </div>

      {/* RIGHT PANE: Details & Controls */}
      <div className="relative z-10 w-full md:w-1/2 h-[55vh] md:h-full flex flex-col justify-center p-[24px] md:p-[48px] lg:p-[80px] md:pr-[64px] lg:pr-[120px]">

        <div className="max-w-[540px] w-full mx-auto space-y-[28px] md:space-y-[36px] lg:space-y-[48px]">

          {/* Metadata Section */}
          <div className="space-y-[24px]">
            <div className="flex items-center gap-[16px]">
              <span className="px-[12px] py-[6px] bg-white/10 text-white border border-white/20 rounded-[8px] text-[10px] font-black tracking-widest uppercase">
                {song.quality}
              </span>
              <span className="px-[12px] py-[6px] bg-transparent text-[#1ed760] border border-[#1ed760]/30 rounded-[8px] text-[10px] font-black tracking-widest uppercase">
                Hi-Res
              </span>
            </div>

            <div className="space-y-[8px] md:space-y-[12px]">
              <div className="flex justify-between items-center gap-[24px]">
                <motion.h1 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[1.1] max-w-[85%]">{song.title}</motion.h1>
                <motion.button
                  whileHover={{ scale: 1.2, color: '#1ed760' }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-[10px] md:p-[12px] rounded-full transition-all shrink-0 bg-white/5 border border-white/10 ${isLiked ? 'text-[#1ed760]' : 'text-white/40'}`}
                >
                  <Heart size={20} fill={isLiked ? "currentColor" : "none"} strokeWidth={1.5} />
                </motion.button>
              </div>

              <p className="text-[16px] md:text-[18px] lg:text-[20px] font-medium text-white/60 tracking-tight">{song.artist}</p>

              <div className="flex flex-wrap items-center gap-[8px] md:gap-[12px] pt-[4px] text-[9px] md:text-[11px] font-black uppercase tracking-widest text-white/30">
                <span>{song.album}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>{song.year}</span>
                <span className="hidden sm:inline w-1 h-1 rounded-full bg-white/20" />
                <span className="hidden sm:inline">{song.genre}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>{song.bitrate}</span>
              </div>
            </div>
          </div>

          {/* Premium Progress Bar (Thinner & Elegant) */}
          <div className="space-y-[16px] group cursor-pointer">
            <div className="relative w-full h-[24px] flex items-center">
              <div className="absolute w-full h-[3px] bg-white/10 rounded-full" />
              <motion.div
                className="absolute h-[3px] bg-gradient-to-r from-[#1ed760] to-green-400 rounded-full z-10 shadow-glow-green"
                style={{ width: `${progress}%` }}
              />
              <motion.div
                className="absolute w-[14px] h-[14px] bg-white rounded-full z-20 shadow-premium opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${progress}% - 7px)` }}
                whileHover={{ scale: 1.3 }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-black text-white/30 tabular-nums tracking-widest">
              <span>{song.currentTime}</span>
              <span>{song.duration}</span>
            </div>
          </div>

          {/* Player Controls (Perfectly Centered & Balanced) */}
          <div className="flex flex-col items-center gap-[32px] md:gap-[40px] w-full">
            <div className="flex items-center justify-center gap-[24px] md:gap-[32px] w-full">
              <motion.button
                whileHover={{ scale: 1.2, color: '#1ed760' }}
                className="text-white/20 transition-colors"
              >
                <Shuffle size={18} strokeWidth={1.5} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, color: '#ffffff' }}
                className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/50 transition-all hover:bg-white/10"
              >
                <SkipBack size={20} fill="currentColor" strokeWidth={1.5} />
              </motion.button>

              <motion.button
                onClick={() => setIsPlaying(!isPlaying)}
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(30, 215, 96, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="w-[64px] h-[64px] md:w-[72px] md:h-[72px] bg-[#1ed760] text-black rounded-full flex items-center justify-center transition-all shadow-premium relative overflow-hidden"
              >
                {isPlaying ? <Pause size={28} fill="black" strokeWidth={1.5} /> : <Play size={28} className="ml-1" fill="black" strokeWidth={1.5} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, color: '#ffffff' }}
                className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/50 transition-all hover:bg-white/10"
              >
                <SkipForward size={20} fill="currentColor" strokeWidth={1.5} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.2, color: '#1ed760' }}
                className="text-white/20 transition-colors"
              >
                <Repeat size={18} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* Extra Controls Footer (Refined) */}
            <div className="w-full flex items-center justify-end pt-[24px] border-t border-white/5">
              <div className="flex items-center gap-[20px] text-white/20">
                <ListMusic size={18} strokeWidth={1.5} className="hidden sm:block hover:text-white cursor-pointer transition-colors" />
                <div className="hidden md:flex items-center gap-[12px] w-[110px] group cursor-pointer">
                  <Volume2 size={18} strokeWidth={1.5} className="group-hover:text-white transition-colors" />
                  <div className="flex-1 h-[3px] bg-white/10 rounded-full relative overflow-hidden">
                    <div className="absolute h-full bg-white/30 group-hover:bg-[#1ed760] w-2/3 transition-all rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NowPlaying;
