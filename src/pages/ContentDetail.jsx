import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, BookOpen, Headphones, Share2, Heart, MoreHorizontal, Lock, ShoppingCart, CheckCircle } from 'lucide-react';
import { dummyData } from '../services/data';
import { useAuth } from '../context/AuthContext';

const ContentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isUnlocked } = useAuth();
  
  const item = dummyData.find((d) => d.id === parseInt(id));
  const bought = isUnlocked(item?.id);
  const isFree = item?.price === 0;
  const canAccess = bought || isFree;

  if (!item) {
    return (
      <div className="p-8 text-center bg-[#0f172a] min-h-screen text-white">
        <h2 className="text-2xl font-black mb-4">Content not found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-[#22c55e] font-black hover:underline"
        >
          Go back home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pb-32">
      {/* Hero Header - Immersive Gradient */}
      <div className={`relative h-[50vh] md:h-[60vh] flex items-end p-8 md:p-16 overflow-hidden`}>
        {/* Dynamic Background */}
        <div className={`absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent z-10`} />
        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-40 blur-[100px] -z-10`} />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 md:top-12 md:left-12 p-4 bg-[#1e293b]/50 hover:bg-[#1e293b] rounded-full backdrop-blur-xl transition-all border border-white/5 z-20"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="flex flex-col md:flex-row items-center md:items-end gap-10 md:gap-16 z-20 w-full max-w-7xl mx-auto">
          {/* Artwork */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden flex-shrink-0 relative ring-1 ring-white/10"
          >
             <div className={`w-full h-full bg-gradient-to-br ${item.color} flex items-center justify-center text-[10rem] font-black opacity-30`}>
                {item.title[0]}
             </div>
             {!canAccess && (
               <div className="absolute inset-0 bg-[#0f172a]/60 backdrop-blur-sm flex items-center justify-center">
                 <Lock size={64} className="text-[#22c55e]/50" />
               </div>
             )}
          </motion.div>
          
          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
               <span className="px-3 py-1 bg-[#22c55e]/10 text-[#22c55e] text-[10px] font-black uppercase tracking-widest rounded-full border border-[#22c55e]/20">
                 {item.type}
               </span>
               {canAccess && (
                 <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 text-white/50 text-[10px] font-black uppercase tracking-widest rounded-full border border-white/10">
                   <CheckCircle size={10} />
                   Unlocked
                 </span>
               )}
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-none">
              {item.title}
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-6 text-[#94a3b8] font-bold">
              <span className="text-white text-xl">{item.creator}</span>
              <span className="w-1.5 h-1.5 bg-[#22c55e]/30 rounded-full"></span>
              <span>{item.isPremium ? 'Premium Collectible' : 'Free Resource'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar & Content */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-12">
        <div className="flex flex-wrap items-center gap-6 mb-20 bg-[#1e293b]/30 p-4 rounded-[3rem] border border-white/5 backdrop-blur-md w-fit">
          {!canAccess ? (
            <button 
              onClick={() => navigate('/marketplace')}
              className="bg-[#22c55e] text-black font-black px-12 py-5 rounded-[2rem] flex items-center gap-3 transition-all hover:scale-105 shadow-2xl shadow-[#22c55e]/20"
            >
              <ShoppingCart size={24} />
              BUY FOR ${item.price}
            </button>
          ) : (
            <div className="flex flex-wrap gap-4">
              {item.type === 'song' ? (
                <button 
                  onClick={() => navigate(`/listen/${item.id}`)}
                  className="bg-[#22c55e] text-black font-black px-12 py-5 rounded-[2rem] flex items-center gap-3 transition-all hover:scale-105 shadow-2xl shadow-[#22c55e]/20"
                >
                  <Play size={24} fill="currentColor" />
                  PLAY NOW
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => navigate(`/listen/${item.id}`)}
                    className="bg-white text-black font-black px-10 py-5 rounded-[2rem] flex items-center gap-3 transition-all hover:scale-105 shadow-xl"
                  >
                    <Headphones size={24} />
                    LISTEN MODE
                  </button>
                  <button 
                    onClick={() => navigate(`/read/${item.id}`)}
                    className="bg-[#1e293b] text-white font-black px-10 py-5 rounded-[2rem] flex items-center gap-3 transition-all hover:scale-105 border border-white/10 shadow-xl"
                  >
                    <BookOpen size={24} />
                    READ MODE
                  </button>
                </>
              )}
            </div>
          )}
          
          <div className="flex items-center gap-2 px-2">
            <button className="p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all text-[#94a3b8] hover:text-[#22c55e]">
              <Heart size={24} />
            </button>
            <button className="p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all text-[#94a3b8] hover:text-white">
              <Share2 size={24} />
            </button>
            <button className="p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all text-[#94a3b8] hover:text-white">
              <MoreHorizontal size={24} />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-20">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-black mb-6 flex items-center gap-4">
                 <div className="w-8 h-1 bg-[#22c55e] rounded-full" />
                 Overview
              </h2>
              <p className="text-[#94a3b8] text-xl leading-relaxed font-medium">
                {item.description}
              </p>
            </section>
            
            <section className="p-10 bg-[#1e293b]/50 rounded-[3rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Headphones size={120} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Creator's Note</h3>
              <p className="text-[#94a3b8] leading-relaxed">
                "This project was born out of a desire to merge atmospheric soundscapes with narrative depth. We hope you find this {item.type} as immersive to experience as it was for us to create." — {item.creator}
              </p>
            </section>
          </div>

          <aside className="space-y-8">
            <div className="p-8 bg-[#1e293b] rounded-[3rem] border border-white/5 shadow-xl">
              <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-white">Project Details</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Category', value: item.type },
                   { label: 'Quality', value: 'Lossless Hi-Fi' },
                   { label: 'Released', value: 'May 2026' },
                   { label: 'Format', value: item.type === 'song' ? 'WAV / FLAC' : 'EPUB / MP3' },
                 ].map((detail, i) => (
                   <div key={i} className="flex justify-between items-center pb-4 border-b border-white/5">
                      <span className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">{detail.label}</span>
                      <span className="text-sm font-black text-white capitalize">{detail.value}</span>
                   </div>
                 ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ContentDetail;
