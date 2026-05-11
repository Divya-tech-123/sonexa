import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Headphones, Mail, Lock, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: email.split('@')[0], email });
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Cinematic Local Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#2a1b0a]/20 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-black/40 border border-white/10 rounded-[3rem] p-10 md:p-12 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-3xl">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 bg-[#1ed760] rounded-2xl flex items-center justify-center shadow-lg shadow-[#1ed760]/30 mb-6">
              <Headphones size={36} className="text-black" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Welcome Back</h1>
            <p className="text-[#94a3b8] font-medium">Continue your audio journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-[#94a3b8] uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8] group-focus-within:text-[#1ed760] transition-colors" size={20} />
                <input 
                  type="email" 
                  required
                  placeholder="jane@sonexa.io"
                  className="w-full bg-[#050505] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-[#1ed760]/50 outline-none transition-all placeholder:text-zinc-600 font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-[#94a3b8] uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8] group-focus-within:text-[#1ed760] transition-colors" size={20} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#050505] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-[#1ed760]/50 outline-none transition-all placeholder:text-zinc-600 font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#1ed760] text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#1db954] active:scale-95 transition-all shadow-xl shadow-[#1ed760]/20 group mt-4"
            >
              SIGN IN <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-[#94a3b8] text-sm font-medium mb-6">
              Don't have an account? <Link to="/register" className="text-[#1ed760] font-black hover:underline">Sign up for free</Link>
            </p>
            
            <div className="flex items-center justify-center gap-6 text-[10px] font-black text-[#94a3b8] uppercase tracking-widest opacity-50">
               <div className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#1ed760]" />
                  Secure
               </div>
               <div className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-[#1ed760]" />
                  Verified
               </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
