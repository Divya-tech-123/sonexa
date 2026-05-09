import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Filter, Search, Tag, CheckCircle, Loader2, X, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { dummyData } from '../services/data';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Marketplace = () => {
  const navigate = useNavigate();
  const { unlockContent, isUnlocked } = useAuth();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleQuickBuy = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    unlockContent(checkoutItem.id);
    setIsProcessing(false);
    const id = checkoutItem.id;
    setCheckoutItem(null);
    navigate(`/content/${id}`);
  };

  const filteredItems = dummyData.filter(item => {
    const matchesFilter = filter === 'all' || item.type === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                          item.creator.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      {/* Marketplace Header - Dramatic & High-End */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#22c55e]/10 text-[#22c55e] text-[10px] font-black uppercase tracking-[0.25em] rounded-full border border-[#22c55e]/20 mb-6"
          >
            <Zap size={14} fill="currentColor" />
            Instant Digital Ownership
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            The Audio <br />
            <span className="text-[#22c55e]">Marketplace.</span>
          </h1>
          <p className="text-xl text-[#94a3b8] font-medium leading-relaxed">
            Own exclusive, high-fidelity audio collectibles. Instant delivery to your library with blockchain-verified ownership.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#94a3b8] group-focus-within:text-[#22c55e] transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search collectibles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[#121212] border border-white/5 rounded-3xl py-5 pl-14 pr-6 w-80 md:w-96 focus:ring-2 focus:ring-[#22c55e]/30 focus:border-[#22c55e]/50 outline-none transition-all shadow-2xl font-bold"
            />
          </div>
        </div>
      </div>

      {/* Grid - Refined & High Density */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {filteredItems.map((item) => {
          const bought = isUnlocked(item.id);
          return (
            <motion.div 
              key={item.id} 
              layout
              whileHover={{ y: -12 }}
              className="group bg-[#121212] border border-white/5 rounded-[3rem] overflow-hidden hover:border-[#22c55e]/40 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col h-full"
            >
              <div 
                onClick={() => navigate(`/content/${item.id}`)}
                className="relative aspect-square cursor-pointer overflow-hidden m-4 rounded-[2.5rem]"
              >
                <div className={`w-full h-full bg-gradient-to-br ${item.color || 'from-zinc-700 to-black'} flex items-center justify-center text-9xl font-black group-hover:scale-110 transition-transform duration-700 relative`}>
                  {item.imageUrl && (
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      onLoad={(e) => { e.target.nextSibling.style.display = 'none'; }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                  <span className="opacity-20 z-0">{item.title[0]}</span>
                </div>
                
                <div className="absolute top-6 right-6 z-20 bg-black/60 backdrop-blur-xl px-5 py-2 rounded-full flex items-center gap-2 border border-white/10 shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                  <span className="text-sm font-black text-[#22c55e] tracking-tight">${item.price.toFixed(2)}</span>
                </div>

                {bought && (
                   <div className="absolute inset-0 bg-[#22c55e]/20 flex items-center justify-center backdrop-blur-md z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white text-black px-8 py-3 rounded-full font-black flex items-center gap-2 shadow-2xl scale-110">
                         <CheckCircle size={20} fill="currentColor" className="text-[#22c55e]" />
                         OWNED
                      </div>
                   </div>
                )}
              </div>

              <div className="p-8 pt-4 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                   <span className="w-2 h-2 rounded-full bg-[#22c55e] shadow-[0_0_10px_#22c55e]" />
                   <p className="text-[10px] font-black text-[#22c55e] uppercase tracking-[0.3em]">{item.type}</p>
                </div>
                <h3 className="font-black text-2xl mb-1 truncate text-white tracking-tighter">{item.title}</h3>
                <p className="text-[#94a3b8] text-sm mb-10 truncate font-bold uppercase tracking-widest text-[10px]">by {item.creator}</p>
                
                <button 
                  disabled={bought}
                  onClick={() => setCheckoutItem(item)}
                  className={`mt-auto w-full font-black py-5 rounded-[2rem] transition-all shadow-xl flex items-center justify-center gap-3 text-sm uppercase tracking-widest ${
                    bought 
                      ? 'bg-[#1e293b]/30 text-[#94a3b8] cursor-default border border-white/5' 
                      : 'bg-white text-black hover:bg-[#22c55e] hover:text-black active:scale-95 group/btn'
                  }`}
                >
                  {bought ? 'IN YOUR LIBRARY' : (
                    <>
                      PURCHASE <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {checkoutItem && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isProcessing && setCheckoutItem(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-[100]"
            />
            <motion.div 
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              className="fixed bottom-0 left-0 right-0 md:left-auto md:right-10 md:bottom-10 md:w-[500px] bg-[#0a0a0a] border border-white/10 rounded-t-[4rem] md:rounded-[4rem] p-12 z-[101] shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
            >
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h2 className="text-4xl font-black mb-2 tracking-tighter">Checkout</h2>
                  <p className="text-[#94a3b8] font-bold text-xs uppercase tracking-widest">Verify & Purchase</p>
                </div>
                <button 
                  onClick={() => setCheckoutItem(null)}
                  disabled={isProcessing}
                  className="p-3 hover:bg-white/5 rounded-full transition-colors border border-white/5"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex items-center gap-8 p-6 bg-white/5 rounded-[3rem] border border-white/5 mb-10 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[#22c55e]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${checkoutItem.color || 'from-zinc-700 to-black'} flex items-center justify-center text-4xl font-black relative overflow-hidden shadow-2xl`}>
                    {checkoutItem.imageUrl && (
                      <img 
                        src={checkoutItem.imageUrl} 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover z-10"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    )}
                    <span className="opacity-40 z-0">{checkoutItem.title[0]}</span>
                 </div>
                 <div className="flex-1 z-10">
                    <h4 className="font-black text-2xl leading-tight text-white mb-1 tracking-tighter">{checkoutItem.title}</h4>
                    <p className="text-[#94a3b8] text-sm font-bold uppercase tracking-widest text-[10px]">{checkoutItem.creator}</p>
                    <div className="mt-4 text-2xl font-black text-[#22c55e]">
                      ${checkoutItem.price.toFixed(2)}
                    </div>
                 </div>
              </div>

              <div className="space-y-5 mb-12 px-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#94a3b8]">
                  <span>Asset Price</span>
                  <span className="text-white">${checkoutItem.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#94a3b8]">
                  <span>Gas/Processing</span>
                  <span className="text-[#22c55e]">SONEXA-FREE</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-2xl font-black tracking-tighter">
                  <span>Grand Total</span>
                  <span className="text-[#22c55e]">${checkoutItem.price.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleQuickBuy}
                disabled={isProcessing}
                className="w-full bg-[#22c55e] text-black font-black py-6 rounded-[2.5rem] flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(34,197,94,0.3)] group"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    VERIFYING...
                  </>
                ) : (
                  <>
                    CONFIRM & OWN <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
              
              <div className="mt-8 flex items-center justify-center gap-3 text-[10px] font-black text-[#94a3b8] uppercase tracking-[0.2em]">
                <ShieldCheck size={16} className="text-[#22c55e]" />
                SONEXA-SECURE TRANSACTION
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Marketplace;
