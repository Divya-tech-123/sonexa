import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Headphones } from 'lucide-react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import ContentDetail from './pages/ContentDetail';
import ReadMode from './pages/ReadMode';
import ListenMode from './pages/ListenMode';
import CreatorDashboard from './pages/CreatorDashboard';
import NowPlaying from './pages/NowPlaying';
import PlayerBar from './components/PlayerBar';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
    transition={{ 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    }}
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* If not logged in, any attempt to access / or other pages redirects to /login */}
        <Route path="/" element={
          isLoggedIn ? <PageTransition><Home /></PageTransition> : <Navigate to="/login" replace />
        } />
        
        <Route path="/login" element={
          isLoggedIn ? <Navigate to="/" replace /> : <PageTransition><Login /></PageTransition>
        } />
        
        <Route path="/register" element={
          isLoggedIn ? <Navigate to="/" replace /> : <PageTransition><Register /></PageTransition>
        } />

        {/* Protected Routes */}
        <Route path="/search" element={
          isLoggedIn ? <PageTransition><Search /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/profile" element={
          isLoggedIn ? <PageTransition><Profile /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/content/:id" element={
          isLoggedIn ? <PageTransition><ContentDetail /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/read/:id" element={
          isLoggedIn ? <PageTransition><ReadMode /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/listen/:id" element={
          isLoggedIn ? <PageTransition><ListenMode /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/creator" element={
          isLoggedIn ? <PageTransition><CreatorDashboard /></PageTransition> : <Navigate to="/login" replace />
        } />
        <Route path="/now-playing" element={
          isLoggedIn ? <PageTransition><NowPlaying /></PageTransition> : <Navigate to="/login" replace />
        } />
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white font-sans selection:bg-[#1ed760]/30 overflow-x-hidden relative">
      {/* Cinematic Global Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Base Cinematic Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1a0f05] via-black to-[#080808]" />
        
        {/* Animated Radial Glows (Futuristic Ambient Lighting) */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: ['-10%', '10%', '-10%'],
            y: ['-10%', '10%', '-10%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(234,88,12,0.15),transparent_50%)]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
            x: ['10%', '-10%', '10%'],
            y: ['10%', '-10%', '10%']
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(94,58,26,0.2),transparent_50%)]" 
        />

        {/* Soft Moving Gradients */}
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(0,0,0,0)_0%,rgba(251,146,60,0.02)_25%,rgba(0,0,0,0)_50%,rgba(42,27,10,0.05)_75%,rgba(0,0,0,0)_100%)] animate-[spin_60s_linear_infinity]" />
        
        {/* Floating Particles (Global Ambient) */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.2
              }}
              animate={{ 
                y: [null, "-10%"],
                opacity: [null, 0.4, 0]
              }}
              transition={{ 
                duration: Math.random() * 20 + 20, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 10
              }}
              className="absolute w-[1px] h-[1px] bg-orange-200/30 rounded-full"
            />
          ))}
        </div>

        {/* Depth Overlay & Noise */}
        <div className="absolute inset-0 backdrop-blur-[100px] bg-black/10" />
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Sidebar Navigation */}
      {isLoggedIn && <Navbar />}
      
      <main className="flex-1 pb-[160px] lg:pb-0 flex flex-col relative z-10 min-w-0">
        {isLoggedIn && (
          <header className="h-[70px] md:h-[74px] lg:h-[80px] flex items-center justify-between px-[20px] md:px-[32px] lg:px-[40px] sticky top-0 bg-black/40 backdrop-blur-3xl z-50 border-b border-white/5 shadow-premium">
            <div className="flex items-center gap-[16px] md:gap-[32px]">
               {/* Navigation Arrows (Polished) - Hidden on mobile */}
               <div className="hidden md:flex gap-[12px]">
                 <motion.button 
                   whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.05)" }}
                   className="w-[40px] h-[40px] rounded-full bg-black/20 flex items-center justify-center text-white/30 hover:text-white transition-all cursor-not-allowed border border-white/5"
                 >
                   <span className="text-xl">&larr;</span>
                 </motion.button>
                 <motion.button 
                   whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.05)" }}
                   className="w-[40px] h-[40px] rounded-full bg-black/20 flex items-center justify-center text-white/30 hover:text-white transition-all cursor-not-allowed border border-white/5"
                 >
                   <span className="text-xl">&rarr;</span>
                 </motion.button>
               </div>
               {/* Mobile Logo */}
               <div className="md:hidden flex items-center gap-[8px]">
                 <div className="w-[32px] h-[32px] bg-[#1ed760] rounded-[8px] flex items-center justify-center">
                   <Headphones size={18} className="text-black" />
                 </div>
                 <span className="text-lg font-black tracking-tighter text-white uppercase italic">SONEXA</span>
               </div>
            </div>
            
            <div className="flex items-center gap-[12px] md:gap-[24px] lg:gap-[32px]">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:block text-[11px] lg:text-[13px] font-black text-white/40 hover:text-white uppercase tracking-widest transition-colors"
              >
                Support
              </motion.button>
              <div className="hidden sm:block h-[20px] w-[1px] bg-white/10" />
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary !h-[36px] md:!h-[42px] lg:!h-[48px] !px-[16px] md:!px-[20px] lg:!px-[24px] !text-[9px] md:!text-[10px] lg:!text-[11px]"
              >
                Install App
              </motion.button>
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-[36px] h-[36px] md:w-[40px] md:h-[40px] lg:w-[44px] lg:h-[44px] rounded-full bg-[#121212] p-[2px] border border-white/10 cursor-pointer shadow-premium overflow-hidden"
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1ed760] to-green-900 border border-black/20" />
              </motion.div>
            </div>
          </header>
        )}
        
        <div className={`flex-1 ${isLoggedIn ? 'px-[16px] md:px-[24px] lg:px-[32px] py-[24px] md:py-[28px] lg:py-[32px]' : ''}`}>
          <AnimatedRoutes />
        </div>
        
        {/* Playback Control Bar - Fixed at bottom */}
        {isLoggedIn && <PlayerBar />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
