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
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-[48px] md:space-y-[60px] lg:space-y-[72px] pb-[64px]"
      >
        {/* Hero Section: Editorial Design - 3-Tier Responsive */}
        <section className="relative h-[400px] md:h-[520px] lg:h-[640px] rounded-[32px] md:rounded-[48px] lg:rounded-[64px] overflow-hidden group shadow-premium border border-white/5">
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          <img 
            src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3s]" 
            alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          
          <div className="relative z-20 h-full flex flex-col justify-end p-[24px] md:p-[56px] lg:p-[80px]">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-[#1ed760] font-black text-[9px] md:text-[10px] lg:text-[11px] uppercase tracking-widest mb-[12px] md:mb-[20px] lg:mb-[24px] inline-block shadow-glow-green">Premium Experience</span>
              <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-[12px] md:mb-[20px] lg:mb-[24px] tracking-tight-heading leading-[1.1] md:leading-[1.0] lg:leading-[0.9] text-white">
                SONEXA <br/><span className="italic text-white/40">COLLECTIVE</span>
              </h1>
              <p className="text-[13px] md:text-[16px] lg:text-[18px] text-white/50 font-medium max-w-2xl mb-[24px] md:mb-[40px] lg:mb-[48px] leading-relaxed">
                Experience sound like never before. High-fidelity audio, exclusive creator drops, and seamless cross-device streaming.
              </p>
              <div className="flex flex-wrap gap-[10px] md:gap-[16px]">
                <motion.button 
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(30, 215, 96, 0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary !h-[44px] md:!h-[56px] !px-[20px] md:!px-[32px] !text-[10px] md:!text-[14px]"
                >
                  <Play size={20} fill="black" /> START LISTENING
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary !h-[44px] md:!h-[56px] !px-[20px] md:!px-[32px] !text-[10px] md:!text-[14px]"
                >
                  EXPLORE PLANS
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid: Categories (Luxury Polish) */}
        <section>
          <div className="flex items-center justify-between mb-[24px] md:mb-[40px] lg:mb-[48px]">
             <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-black tracking-tight-heading text-white">Explore</h2>
             <motion.button 
              whileHover={{ x: 5 }}
              className="text-[#1ed760] font-black text-[10px] md:text-[11px] uppercase tracking-widest flex items-center gap-[8px]"
             >
                View All <ArrowRight size={16} />
             </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-[16px] md:gap-[24px] lg:gap-[32px] h-auto lg:h-[650px]">
             {[
               { name: 'Top Hits', color: 'from-emerald-600/60 to-black', icon: <TrendingUp size={28} />, image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800', span: 'md:col-span-2 lg:col-span-2 lg:row-span-2 h-[240px] md:h-[300px] lg:h-full' },
               { name: 'Podcasts', color: 'from-blue-600/60 to-black', icon: <Headphones size={28} />, image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800', span: 'md:col-span-1 lg:col-span-2 lg:row-span-1 h-[180px] md:h-[240px] lg:h-full' },
               { name: 'New Releases', color: 'from-purple-600/60 to-black', icon: <Sparkles size={28} />, image: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=800', span: 'md:col-span-1 lg:col-span-1 lg:row-span-1 h-[180px] md:h-[240px] lg:h-full' },
               { name: 'Creators', color: 'from-orange-600/60 to-black', icon: <User size={28} />, image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800', span: 'md:col-span-1 lg:col-span-1 lg:row-span-1 h-[180px] md:h-[240px] lg:h-full' },
             ].map((cat, i) => (
               <motion.div 
                 key={i} 
                 whileHover={{ y: -12, scale: 1.01 }}
                 className={`${cat.span} group relative rounded-[32px] md:rounded-[48px] overflow-hidden cursor-pointer shadow-premium border border-white/5 transition-all duration-700`}
               >
                 <img src={cat.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" alt="" />
                 <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-80 group-hover:opacity-60 transition-all duration-700`} />
                 
                 <div className="absolute inset-0 p-[24px] md:p-[40px] flex flex-col justify-between z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                       <div className="w-[44px] h-[44px] md:w-[56px] md:h-[56px] lg:w-[64px] lg:h-[64px] bg-white/10 backdrop-blur-3xl rounded-[14px] md:rounded-[18px] lg:rounded-[20px] flex items-center justify-center mb-[12px] md:mb-[24px] lg:mb-[32px] border border-white/10 shadow-premium">
                          {React.cloneElement(cat.icon, { size: 24, className: "text-white shadow-glow-white" })}
                       </div>
                       <h3 className="text-[24px] md:text-[36px] lg:text-[44px] font-black tracking-tight-heading leading-none">{cat.name}</h3>
                    </motion.div>
                    <div className="flex items-center gap-[12px] text-[11px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-500">
                       Listen Now <ArrowRight size={16} className="text-[#1ed760]" />
                    </div>
                 </div>
                 {/* Cinematic Glass Shimmer */}
                 <div className="absolute inset-0 z-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent w-[300%] h-full -translate-x-full group-hover:animate-shimmer pointer-events-none" />
               </motion.div>
             ))}
          </div>
        </section>

        {/* Section: Trending Now */}
        <section>
          <div className="flex items-center justify-between mb-[32px] md:mb-[48px]">
            <h2 className="text-[32px] md:text-[40px] font-black tracking-tight-heading">Trending Now</h2>
            <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer group shadow-premium">
               <TrendingUp size={20} className="text-[#1ed760] group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[16px] md:gap-[32px]">
            {songs.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Exclusive Feature Card (Luxury Redesign) */}
        <section className="relative h-[350px] md:h-[500px] rounded-[32px] md:rounded-[64px] overflow-hidden group shadow-premium border border-white/5">
           <img 
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2000&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-75 transition-all duration-[2s] group-hover:scale-105" 
            alt="" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
           <div className="relative z-20 h-full flex flex-col justify-center p-[32px] md:p-[80px]">
              <span className="text-[#1ed760] font-black text-[10px] md:text-[11px] uppercase tracking-widest mb-[16px] md:mb-[24px] inline-block shadow-glow-green">Marketplace</span>
              <h2 className="text-3xl md:text-7xl font-black mb-[16px] md:mb-[32px] tracking-tight-heading text-white">OWN YOUR <br/>FAVORITE BEATS</h2>
              <p className="text-[14px] md:text-[18px] text-white/50 font-medium max-w-xl mb-[32px] md:mb-[48px] leading-relaxed">
                 The first decentralized music marketplace. Buy limited edition digital vinyls, trade tracks, and support your favorite creators directly.
              </p>
              <div className="flex gap-[16px]">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary"
                >
                  ENTER MARKETPLACE
                </motion.button>
              </div>
           </div>
        </section>

        {/* Section: New Releases */}
        <section>
          <div className="flex items-center justify-between mb-[32px] md:mb-[48px]">
            <h2 className="text-[32px] md:text-[40px] font-black tracking-tight-heading">New Drops</h2>
            <motion.button 
              whileHover={{ x: 5 }}
              className="text-[#1ed760] font-black text-[10px] md:text-[11px] uppercase tracking-widest flex items-center gap-[8px]"
            >
              Discover More <ArrowRight size={16} />
            </motion.button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[16px] md:gap-[32px]">
            {songs.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default Home;
