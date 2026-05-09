import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Shield, Globe, Radio } from 'lucide-react';

const Premium = () => {
  const plans = [
    {
      name: 'Standard',
      price: '9.99',
      icon: Radio,
      color: 'from-zinc-800 to-zinc-900',
      features: ['Ad-free listening', 'Offline mode', 'Standard audio quality', 'Single device'],
      isPopular: false
    },
    {
      name: 'Sonexa Elite',
      price: '19.99',
      icon: Crown,
      color: 'from-[#22c55e]/20 to-blue-600/20',
      features: ['Lossless Hi-Fi Audio', 'Spatial 3D Sound', 'Priority early access', 'Family sharing (6 seats)', 'Exclusive NFT drops'],
      isPopular: true
    }
  ];

  return (
    <div className="relative p-6 md:p-12 min-h-screen overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-[#22c55e]/5 blur-[180px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] bg-blue-600/5 blur-[180px] rounded-full" />
      </div>

      <header className="max-w-4xl mx-auto text-center mb-24 pt-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-6 py-2 bg-[#22c55e]/10 text-[#22c55e] rounded-full border border-[#22c55e]/20 mb-8"
        >
          <Crown size={16} fill="currentColor" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">The Gold Standard</span>
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
          Elevate your<br /> auditory reality.
        </h1>
        <p className="text-2xl text-white/40 max-w-2xl mx-auto font-medium leading-relaxed">
          Unlock the full potential of Sonexa. High-fidelity audio, decentralized ownership, and zero interruptions.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto pb-32">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className={`relative p-12 rounded-[4rem] border backdrop-blur-3xl flex flex-col ${
              plan.isPopular 
                ? 'bg-white/5 border-[#22c55e]/30 shadow-[0_40px_80px_rgba(34,197,94,0.1)]' 
                : 'bg-white/[0.02] border-white/5'
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#22c55e] text-black text-[10px] font-black uppercase tracking-widest rounded-full shadow-xl">
                Most Immersive
              </div>
            )}

            <div className="mb-12">
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-8 border border-white/10`}>
                 <plan.icon size={40} className={plan.isPopular ? 'text-[#22c55e]' : 'text-white/40'} />
              </div>
              <h2 className="text-4xl font-black text-white mb-2">{plan.name}</h2>
              <div className="flex items-end gap-2">
                 <span className="text-5xl font-black text-white">${plan.price}</span>
                 <span className="text-white/30 font-bold mb-1 tracking-tight">/ month</span>
              </div>
            </div>

            <ul className="space-y-6 mb-16 flex-grow">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-start gap-4">
                  <div className={`mt-1 p-1 rounded-full ${plan.isPopular ? 'bg-[#22c55e]/20 text-[#22c55e]' : 'bg-white/10 text-white/40'}`}>
                    <Check size={14} strokeWidth={4} />
                  </div>
                  <span className="text-lg font-bold text-white/70 leading-tight">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-6 rounded-[2rem] font-black text-lg transition-all shadow-2xl ${
              plan.isPopular 
                ? 'bg-[#22c55e] text-black hover:bg-[#16a34a] shadow-[#22c55e]/20' 
                : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
            }`}>
              {plan.isPopular ? 'GET ELITE ACCESS' : 'START STANDARD'}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="max-w-4xl mx-auto border-t border-white/5 pt-12 flex flex-wrap justify-center gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-700 pb-20">
         <div className="flex items-center gap-3 font-black text-sm tracking-widest">
            <Shield size={20} /> SECURE
         </div>
         <div className="flex items-center gap-3 font-black text-sm tracking-widest">
            <Globe size={20} /> GLOBAL
         </div>
         <div className="flex items-center gap-3 font-black text-sm tracking-widest">
            <Zap size={20} /> INSTANT
         </div>
      </div>
    </div>
  );
};

export default Premium;
