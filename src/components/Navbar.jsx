import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, User, Headphones, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isLoggedIn } = useAuth();

  // Strict primary navigation items as requested
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Search', path: '/search', icon: Search },
    { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
    { name: 'Premium', path: '/premium', icon: Sparkles },
    { name: 'Profile', path: isLoggedIn ? '/profile' : '/login', icon: User },
  ];

  return (
    <>
      {/* Desktop Sidebar (Left) - Fixed & Always Visible */}
      <nav className="hidden md:flex flex-col w-72 bg-[#050505] h-screen sticky top-0 border-r border-white/5 p-6 z-50">
        <Link to="/" className="flex items-center gap-4 mb-14 group px-2">
          <div className="w-10 h-10 bg-[#1ed760] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(30,215,96,0.3)] transition-all group-hover:scale-110 group-hover:rotate-3">
             <Headphones size={24} className="text-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">SONEXA</span>
        </Link>
        
        <div className="space-y-2 mb-12">
          <p className="px-4 text-[10px] font-black text-[#94a3b8] uppercase tracking-[0.3em] mb-4">Navigation</p>
          {navItems.slice(0, 4).map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-500 relative group ${
                  isActive 
                    ? 'text-white bg-white/5 shadow-2xl' 
                    : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.02]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} className={`${isActive ? 'text-[#1ed760]' : 'group-hover:text-[#1ed760]'} transition-colors`} />
                  <span className={`text-sm font-black tracking-tight ${isActive ? 'text-white' : ''}`}>{item.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute left-0 w-1 h-6 bg-[#1ed760] rounded-r-full shadow-[0_0_15px_#1ed760]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex-1 flex flex-col">
          <p className="px-4 text-[10px] font-black text-[#94a3b8] uppercase tracking-[0.3em] mb-4">Your Library</p>
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
             <div className="px-4 py-6 rounded-3xl bg-white/5 border border-white/5 mb-4 group cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center justify-between mb-4">
                   <div className="p-2 bg-[#1ed760]/10 rounded-xl">
                      <Sparkles size={18} className="text-[#1ed760]" />
                   </div>
                   <div className="text-[10px] font-black text-[#1ed760]">UPGRADE</div>
                </div>
                <h4 className="font-black text-sm text-white mb-1">Unlock Premium</h4>
                <p className="text-[10px] text-[#94a3b8] font-bold">Ad-free music & hi-fi audio.</p>
             </div>

             {navItems.slice(4).map((item) => (
               <NavLink
                 key={item.name}
                 to={item.path}
                 className={({ isActive }) =>
                   `flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-500 group ${
                     isActive ? 'bg-white/5 text-white' : 'text-[#94a3b8] hover:text-white'
                   }`
                 }
               >
                 <item.icon size={22} />
                 <span className="text-sm font-black">{item.name}</span>
               </NavLink>
             ))}
          </div>
        </div>

        {/* User Profile Mini-Card */}
        <div className="mt-auto pt-8 border-t border-white/5">
           <div className="flex items-center gap-4 p-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1ed760] to-[#1db954] rounded-2xl flex items-center justify-center text-black font-black text-xl shadow-xl">
                 H
              </div>
              <div className="flex-1 overflow-hidden">
                 <h4 className="text-sm font-black text-white truncate">Harshitha</h4>
                 <p className="text-[10px] text-[#94a3b8] font-bold uppercase tracking-widest">Premium Member</p>
              </div>
           </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav - Refined for professional look */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black via-black/95 to-transparent flex justify-around items-center px-4 z-50">
        <div className="flex w-full bg-black/80 backdrop-blur-xl border border-white/5 mx-4 mb-4 rounded-2xl h-14 justify-around items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-[#b3b3b3]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] font-bold">{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
