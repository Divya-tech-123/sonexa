import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, User, Headphones } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isLoggedIn } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Search', path: '/search', icon: Search },
    { name: 'Profile', path: isLoggedIn ? '/profile' : '/login', icon: User },
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar (Left) */}
      <nav className="hidden md:flex flex-col w-[240px] lg:w-[280px] h-screen sticky top-0 bg-black/40 backdrop-blur-3xl border-r border-white/5 p-[20px] lg:p-[24px] z-50 overflow-hidden">
        {/* Subtle Ambient Glow inside sidebar */}
        <div className="absolute top-0 left-0 w-full h-[120px] bg-gradient-to-b from-[#1ed760]/5 to-transparent pointer-events-none" />

        <Link to="/" className="flex items-center gap-[12px] mb-[32px] lg:mb-[48px] group relative z-10">
          <div className="w-[36px] h-[36px] lg:w-[42px] lg:h-[42px] bg-[#1ed760] rounded-[10px] lg:rounded-[12px] flex items-center justify-center shadow-[0_0_30px_rgba(30,215,96,0.2)] transition-all group-hover:scale-110 group-hover:rotate-6">
             <Headphones size={20} className="text-black" />
          </div>
          <span className="text-lg lg:text-xl font-black tracking-tighter text-white uppercase italic tracking-tight-heading">SONEXA</span>
        </Link>
        
        <div className="space-y-[4px] lg:space-y-[6px] mb-[24px] lg:mb-[32px] relative z-10">
          <p className="px-[12px] text-[9px] font-black text-white/30 uppercase tracking-premium-caps mb-[12px] lg:mb-[16px]">Menu</p>
          {navItems.slice(0, 2).map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-[12px] px-[12px] lg:px-[16px] py-[10px] lg:py-[12px] rounded-[12px] transition-all duration-500 relative group ${
                  isActive 
                    ? 'text-white bg-white/5 shadow-premium' 
                    : 'text-white/40 hover:text-white hover:bg-white/[0.03]'
                }`
              }
            >
              {({ isActive }) => (
                <motion.div 
                  className="flex items-center gap-[12px] lg:gap-[16px] w-full"
                  whileHover={{ x: 8 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <item.icon size={20} strokeWidth={1.5} className={`${isActive ? 'text-[#1ed760]' : 'group-hover:text-[#1ed760]'} transition-colors shadow-glow-green`} />
                  <span className={`text-sm font-black tracking-tight ${isActive ? 'text-white' : ''}`}>{item.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute left-[-32px] w-[6px] h-[32px] bg-[#1ed760] rounded-r-full shadow-[0_0_20px_#1ed760]"
                    />
                  )}
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex-1 flex flex-col relative z-10">
          <p className="px-[12px] text-[9px] font-black text-white/30 uppercase tracking-premium-caps mb-[16px]">Collection</p>
          <div className="flex-1 overflow-y-auto space-y-[8px] pr-[4px] custom-scrollbar">
             {navItems.slice(2).map((item) => (
               <NavLink
                 key={item.name}
                 to={item.path}
                 className={({ isActive }) =>
                   `flex items-center gap-[12px] px-[12px] py-[12px] rounded-[12px] transition-all duration-500 group ${
                     isActive ? 'bg-white/5 text-white shadow-premium' : 'text-white/40 hover:text-white hover:bg-white/[0.03]'
                   }`
                 }
               >
                 <motion.div 
                   className="flex items-center gap-[12px] w-full"
                   whileHover={{ x: 4 }}
                   whileTap={{ scale: 0.98 }}
                 >
                    <item.icon size={18} strokeWidth={1.5} className="group-hover:text-[#1ed760] transition-colors" />
                    <span className="text-xs font-black tracking-tight">{item.name}</span>
                 </motion.div>
               </NavLink>
             ))}
          </div>
        </div>

        {/* User Profile Mini-Card (Polished) */}
        <div className="mt-auto pt-[24px] border-t border-white/5 relative z-10">
           <div className="flex items-center gap-[12px] p-[10px] rounded-[20px] bg-white/[0.02] border border-white/5 group hover:bg-white/[0.05] transition-all cursor-pointer shadow-premium">
              <div className="w-[40px] h-[40px] bg-gradient-to-br from-zinc-800 to-black rounded-[12px] flex items-center justify-center border border-white/10 group-hover:border-[#1ed760]/50 transition-all">
                 <div className="w-[28px] h-[28px] rounded-full bg-[#1ed760] flex items-center justify-center text-black font-black text-[10px]">H</div>
              </div>
              <div className="flex-1 overflow-hidden">
                 <h4 className="text-xs font-black text-white truncate tracking-tight">Harshitha</h4>
                 <p className="text-[9px] text-white/40 font-black uppercase tracking-premium-caps">Pro Member</p>
              </div>
           </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav (Polished) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-[72px] bg-black/80 backdrop-blur-3xl border-t border-white/10 z-[110] px-[12px]">
        <div className="flex h-full items-center justify-around">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-[4px] transition-all duration-500 relative py-[8px] flex-1 ${
                  isActive ? 'text-[#1ed760]' : 'text-white/40'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] font-black uppercase tracking-[0.05em]">{item.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="mobileActiveTab"
                      className="absolute top-0 w-[20px] h-[2px] bg-[#1ed760] rounded-full shadow-[0_0_10px_#1ed760]"
                    />
                  )}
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
