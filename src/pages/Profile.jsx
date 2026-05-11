import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User as UserIcon, LogOut, Package, Music, Upload } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dummyData } from '../services/data';
import ContentCard from '../components/ContentCard';

const Profile = () => {
  const { user, logout, unlockedContent, uploadedItems } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('purchased');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Filter purchased content from dummyData
  const purchasedItems = dummyData.filter(item => unlockedContent.includes(item.id));

  // Dummy data for Playlists
  const playlistItems = dummyData.slice(0, 3);

  const tabs = [
    { id: 'purchased', label: 'Purchased', icon: Package, count: purchasedItems.length },
    { id: 'playlist', label: 'Playlist', icon: Music, count: playlistItems.length },
    { id: 'uploaded', label: 'Uploaded', icon: Upload, count: uploadedItems.length },
  ];

  return (
    <div className="p-4 md:p-12 pb-32">
      {/* Profile Header - Clean & Minimal */}
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 mb-12 md:mb-20">
        <div className="w-32 h-32 md:w-40 md:h-40 bg-[#1e293b] rounded-full flex items-center justify-center border-4 border-[#0f172a] shadow-2xl overflow-hidden relative group">
           <UserIcon size={64} className="text-[#94a3b8]" />
           <div className="absolute inset-0 bg-[#22c55e]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="text-center md:text-left flex-1">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <span className="px-3 py-1 bg-[#22c55e]/10 text-[#22c55e] text-[10px] font-black uppercase tracking-widest rounded-full border border-[#22c55e]/20">
              Gold Member
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black mb-2 md:mb-4 tracking-tighter text-white">
            {user?.name || 'Jane Doe'}
          </h1>
          <p className="text-[14px] md:text-lg text-[#94a3b8] font-medium mb-4 md:mb-6">{user?.email || 'jane@sonexa.io'}</p>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-2 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500/20 transition-all border border-red-500/20 text-xs font-bold"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs Navigation - Slate & Green Style */}
      <div className="flex items-center gap-4 mb-12 overflow-x-auto scrollbar-hide pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-8 py-3 rounded-full text-sm font-black transition-all relative whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-[#22c55e] text-black shadow-lg shadow-[#22c55e]/20' 
                : 'bg-[#1e293b] text-[#94a3b8] hover:text-white border border-white/5'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === tab.id ? 'bg-black/20 text-black' : 'bg-black/20 text-[#94a3b8]'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Content Area - Grid Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
        {activeTab === 'purchased' && (
          purchasedItems.length > 0 ? (
            purchasedItems.map(item => <ContentCard key={item.id} item={item} />)
          ) : (
            <div className="col-span-full py-24 text-center bg-[#1e293b]/30 rounded-[3rem] border-2 border-dashed border-white/5">
              <Package size={48} className="mx-auto text-[#1e293b] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No purchases yet</h3>
              <p className="text-[#94a3b8] mb-8 font-medium">Explore the marketplace to find your next favorite.</p>
              <button 
                onClick={() => navigate('/marketplace')}
                className="bg-white text-black px-10 py-3 rounded-full font-black hover:scale-105 transition-transform shadow-xl"
              >
                BROWSE MARKETPLACE
              </button>
            </div>
          )
        )}

        {activeTab === 'playlist' && (
          playlistItems.map(item => <ContentCard key={item.id} item={item} />)
        )}

        {activeTab === 'uploaded' && (
          uploadedItems.length > 0 ? (
            uploadedItems.map(item => <ContentCard key={item.id} item={item} />)
          ) : (
            <div className="col-span-full py-24 text-center bg-[#1e293b]/30 rounded-[3rem] border-2 border-dashed border-white/5">
              <Upload size={48} className="mx-auto text-[#1e293b] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Become a Creator</h3>
              <p className="text-[#94a3b8] mb-8 font-medium">Start uploading your original work today.</p>
              <button 
                onClick={() => navigate('/creator')}
                className="bg-[#22c55e] text-black px-10 py-3 rounded-full font-black hover:scale-105 transition-transform shadow-xl"
              >
                GO TO DASHBOARD
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Profile;
