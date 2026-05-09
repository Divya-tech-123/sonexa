import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Premium from './pages/Premium';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import ContentDetail from './pages/ContentDetail';
import ReadMode from './pages/ReadMode';
import ListenMode from './pages/ListenMode';
import Marketplace from './pages/Marketplace';
import CreatorDashboard from './pages/CreatorDashboard';
import NowPlaying from './pages/NowPlaying';
import PlayerBar from './components/PlayerBar';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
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
        <Route path="/premium" element={
          isLoggedIn ? <PageTransition><Premium /></PageTransition> : <Navigate to="/login" replace />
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
        <Route path="/marketplace" element={
          isLoggedIn ? <PageTransition><Marketplace /></PageTransition> : <Navigate to="/login" replace />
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
    <div className="flex flex-col md:flex-row min-h-screen bg-[#0a0b10] text-white font-sans selection:bg-[#1ed760]/30 overflow-x-hidden relative">
      {/* Immersive Depth Layers - More professional than pure black */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Main Mesh Gradient */}
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        
        {/* Interactive-style Lighting */}
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-gradient-to-br from-[#1ed760]/10 to-transparent blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-tl from-blue-600/5 to-transparent blur-[150px] rounded-full" />
        
        {/* Noise Texture for Premium Feel */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Sidebar Navigation */}
      {isLoggedIn && <Navbar />}
      
      <main className="flex-1 pb-24 md:pb-0 flex flex-col relative z-10 min-w-0">
        {isLoggedIn && (
          <header className="h-20 flex items-center justify-between px-8 sticky top-0 bg-[#0a0b10]/60 backdrop-blur-3xl z-50 transition-all border-b border-white/5">
            <div className="flex items-center gap-4">
               <div className="flex gap-2">
                 <button className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-not-allowed">
                   <span className="sr-only">Back</span>
                   &larr;
                 </button>
                 <button className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-not-allowed">
                   <span className="sr-only">Forward</span>
                   &rarr;
                 </button>
               </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="hidden sm:block text-sm font-bold text-[#b3b3b3] hover:text-white hover:scale-105 transition-all">
                Upgrade
              </button>
              <button className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:scale-105 active:scale-95 transition-all">
                Install App
              </button>
              <div className="w-8 h-8 rounded-full bg-[#282828] flex items-center justify-center border border-white/5 hover:bg-[#3e3e3e] cursor-pointer">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
              </div>
            </div>
          </header>
        )}
        
        <div className={`flex-1 ${isLoggedIn ? 'px-6' : ''}`}>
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
