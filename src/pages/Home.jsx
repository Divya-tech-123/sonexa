import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dummyData } from '../services/data';
import ContentCard from '../components/ContentCard';
import { TrendingUp, Sparkles, Headphones, Play, Heart, Share2, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  
  const featured = dummyData.find(item => item.isFeatured) || dummyData[0];
  const songs = dummyData.filter(item => item.type === 'song');
  const audiobooks = dummyData.filter(item => item.type === 'audiobook');
  const trending = dummyData.slice(0, 6);

  // Dynamic Greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="relative min-h-screen text-white">
      {/* Immersive Hero Section - High Performance & High Visual Impact */}
      <section className="relative h-[60vh] md:h-[70vh] flex flex-col justify-end p-8 md:p-16 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-transparent z-10" />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253361-bee8a187499b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" 
          />
          <div className="absolute inset-0 bg-[#1ed760]/10 mix-blend-overlay" />
        </div>

        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <Sparkles size={14} className="text-[#1ed760]" fill="currentColor" />
              Featured Release
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-none">
              {getGreeting()}, <br />
              <span className="text-[#1ed760]">Sonexa Premium.</span>
            </h1>
            <p className="text-xl text-[#b3b3b3] font-medium max-w-2xl mb-10 leading-relaxed">
              Experience sound like never before. High-fidelity audio, exclusive creator drops, and seamless cross-device streaming.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#1ed760] text-black px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 hover:bg-[#1db954] active:scale-95 transition-all shadow-2xl shadow-[#1ed760]/20 flex items-center gap-3 group">
                <Play size={20} fill="black" /> START LISTENING
              </button>
              <button className="bg-white/5 backdrop-blur-xl border border-white/10 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 active:scale-95 transition-all">
                EXPLORE PLANS
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="px-8 md:px-16 space-y-24 mt-16 pb-32">
        {/* Dynamic Bentō Grid for Categories */}
        <section>
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#1ed760] text-xs font-black uppercase tracking-[0.3em] mb-2">Curated Collections</p>
              <h2 className="text-4xl font-black tracking-tight">Explore Categories</h2>
            </div>
            <button className="text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors flex items-center gap-2 group">
              View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[600px]">
             {[
               { name: 'Top Hits', color: 'from-emerald-600/80 to-emerald-900', icon: <TrendingUp size={24} />, image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800', span: 'md:col-span-2 md:row-span-2' },
               { name: 'Podcasts', color: 'from-blue-600/80 to-blue-900', icon: <Headphones size={24} />, image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800', span: 'md:col-span-2 md:row-span-1' },
               { name: 'New Releases', color: 'from-purple-600/80 to-purple-900', icon: <Sparkles size={24} />, image: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
               { name: 'Creators', color: 'from-orange-600/80 to-orange-900', icon: <User size={24} />, image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
             ].map((cat, i) => (
               <motion.div 
                 key={i} 
                 whileHover={{ y: -8 }}
                 className={`${cat.span} group relative rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl border border-white/5 transition-all duration-500`}
               >
                 <img src={cat.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                 <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-70 group-hover:opacity-50 transition-all duration-500`} />
                 
                 <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                    <div>
                       <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-4 border border-white/10">
                          {React.cloneElement(cat.icon, { size: 24, className: "text-white" })}
                       </div>
                       <h3 className="text-3xl font-black tracking-tighter leading-none">{cat.name}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                       Listen Now <ArrowRight size={16} />
                    </div>
                 </div>
               </motion.div>
             ))}
          </div>
        </section>

        {/* Section: Trending Now */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black tracking-tight">Trending Now</h2>
            <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all">
               <TrendingUp size={20} className="text-[#1ed760]" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {songs.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Exclusive Feature Card */}
        <section className="relative h-[400px] rounded-[3.5rem] overflow-hidden group shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2000&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
            alt="" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10" />
           <div className="relative z-20 h-full flex flex-col justify-center p-12 md:p-20">
              <span className="text-[#1ed760] font-black text-xs uppercase tracking-[0.5em] mb-4">Marketplace</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 max-w-xl leading-none">Collect the Sounds <br /> of Tomorrow.</h2>
              <p className="text-[#b3b3b3] font-medium max-w-md mb-8">Own exclusive audio assets from your favorite creators in our blink-speed marketplace.</p>
              <button 
                onClick={() => navigate('/marketplace')}
                className="w-fit bg-white text-black px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-3"
              >
                VISIT MARKETPLACE <ArrowRight size={20} />
              </button>
           </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black tracking-tight">Narrative Gems</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {audiobooks.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
