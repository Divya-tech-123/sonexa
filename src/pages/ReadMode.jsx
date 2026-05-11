import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Minus, Plus, Moon, Sun, BookOpen } from 'lucide-react';
import { dummyData } from '../services/data';

const ReadMode = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = dummyData.find(d => d.id === parseInt(id));

  const [fontSize, setFontSize] = useState(20);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  if (!item) return <div className="p-8 text-center text-white bg-[#0f172a] min-h-screen">Manuscript not found</div>;

  return (
    <div className={`min-h-screen transition-colors duration-700 ease-in-out ${isDarkMode ? 'bg-[#050505] text-[#94a3b8]' : 'bg-[#f8fafc] text-slate-900'}`}>
      {/* Cinematic Background Layer for Read Mode (Dark Only) */}
      {isDarkMode && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f05] via-black to-black opacity-40" />
          <motion.div 
            animate={{ opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-orange-600/5 blur-[120px] rounded-full"
          />
        </div>
      )}

      {/* Kindle-Style Immersive Header */}
      <AnimatePresence>
        {isHeaderVisible && (
          <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-8 flex items-center justify-between transition-colors duration-500 border-b ${
              isDarkMode ? 'bg-black/80 border-white/5' : 'bg-white/90 border-slate-200'
            } backdrop-blur-xl`}
          >
            <div className="flex items-center gap-8">
              <button onClick={() => navigate(-1)} className={`hover:scale-110 transition-transform ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                <ArrowLeft size={24} />
              </button>
              <div>
                 <div className="flex items-center gap-2 mb-0.5">
                    <BookOpen size={12} className="text-[#22c55e]" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#22c55e]">Kindle Mode</p>
                 </div>
                <h1 className={`text-xl font-black tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {item.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className={`flex items-center gap-6 px-6 py-2 rounded-full border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                <button onClick={() => setFontSize(prev => Math.max(14, prev - 2))} className="hover:text-[#22c55e] transition-colors">
                  <Minus size={18} />
                </button>
                <span className="text-sm font-black w-6 text-center">{fontSize}</span>
                <button onClick={() => setFontSize(prev => Math.min(36, prev + 2))} className="hover:text-[#22c55e] transition-colors">
                  <Plus size={18} />
                </button>
              </div>

              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-4 rounded-2xl transition-all shadow-xl ${
                  isDarkMode 
                    ? 'bg-[#1e293b] text-amber-400 border border-white/10' 
                    : 'bg-white text-indigo-600 border border-slate-200 shadow-slate-200/50'
                }`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Reading Canvas */}
      <main className="max-w-4xl mx-auto px-8 md:px-16 pt-48 pb-40">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 text-center"
        >
           <h2 className={`text-6xl md:text-8xl font-black mb-10 tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
             Chapter One
           </h2>
           <div className={`w-24 h-1.5 mx-auto rounded-full bg-[#22c55e]`}></div>
        </motion.div>

        <article 
          style={{ 
            fontSize: `${fontSize}px`, 
            lineHeight: '1.85',
            fontFamily: "'Inter', sans-serif" 
          }}
          className={`space-y-12 leading-relaxed text-justify md:text-left font-medium ${isDarkMode ? 'selection:bg-[#22c55e]/30' : 'selection:bg-indigo-100'}`}
        >
          {item.content?.split('\n').map((para, i) => (
            <motion.p 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {para}
            </motion.p>
          )) || (
            <p className="italic text-zinc-500 text-center py-24">The full text for this audiobook is currently being synchronized. Check back shortly.</p>
          )}
        </article>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-40 pt-20 border-t border-white/5 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#22c55e]/10 rounded-full border border-[#22c55e]/20 mb-10">
             <div className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
             <span className="text-xs font-black uppercase tracking-widest text-[#22c55e]">Reached Milestone</span>
          </div>
          <h3 className={`text-3xl font-black mb-10 tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Ready for the next section?</h3>
          <button className="bg-[#22c55e] text-black font-black px-14 py-5 rounded-[2rem] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-[#22c55e]/30 tracking-widest">
             CONTINUE READING
          </button>
        </motion.div>
      </main>

      {/* Progress Bar (Bottom) */}
      <div className={`fixed bottom-0 left-0 right-0 h-1.5 z-50 ${isDarkMode ? 'bg-white/5' : 'bg-slate-200'}`}>
        <motion.div 
          className="h-full bg-[#22c55e] shadow-[0_0_20px_rgba(34,197,94,0.4)]"
          initial={{ width: 0 }}
          animate={{ width: '42%' }} // Sample Progress
        />
      </div>
    </div>
  );
};

export default ReadMode;
