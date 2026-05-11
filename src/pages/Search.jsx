import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, X, Filter, Sparkles, TrendingUp, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { dummyData } from '../services/data';
import ContentCard from '../components/ContentCard';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { name: 'Podcasts', color: 'bg-[#e13300]', img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=200' },
    { name: 'Made For You', color: 'bg-[#1e3264]', img: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=200' },
    { name: 'New Releases', color: 'bg-[#8d67ab]', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=200' },
    { name: 'Hindi', color: 'bg-[#e8115b]', img: 'https://images.unsplash.com/photo-1514525253344-f814d0c9e48d?auto=format&fit=crop&q=80&w=200' },
    { name: 'Punjabi', color: 'bg-[#ba5d07]', img: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=200' },
    { name: 'Tamil', color: 'bg-[#a56752]', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=200' },
    { name: 'Pop', color: 'bg-[#148a08]', img: 'https://images.unsplash.com/photo-1526218626217-dc65a29bb444?auto=format&fit=crop&q=80&w=200' },
    { name: 'Indie', color: 'bg-[#e91429]', img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=200' },
  ];

  const filteredResults = useMemo(() => {
    if (!searchQuery) return [];
    return dummyData.filter((item) => {
      const matchesQuery = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.creator.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesQuery;
    });
  }, [searchQuery]);

  return (
    <div className="relative p-4 md:p-6 lg:p-8 min-h-screen">
      {/* Sticky Search Input (Spotify Style) */}
      <div className="sticky top-16 z-30 py-4 -mx-6 px-6 bg-gradient-to-b from-[#050505] to-transparent">
        <div className="relative group max-w-md">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon className="text-[#b3b3b3] group-focus-within:text-white transition-colors" size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search songs, artists..." 
            className="w-full bg-[#242424] hover:bg-[#2a2a2a] border-none py-3 pl-12 pr-10 rounded-full text-xs md:text-sm font-medium text-white placeholder:text-[#b3b3b3] outline-none transition-all focus:ring-2 focus:ring-[#1ed760]/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#b3b3b3] hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Results or Categories */}
      <div className="mt-8">
        {!searchQuery ? (
          <>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-[24px] md:mb-[32px] tracking-tight text-white">Browse all</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-[12px] md:gap-[20px] lg:gap-[24px]">
              {categories.map((cat, i) => (
                <div 
                  key={i}
                  className={`${cat.color} aspect-square rounded-[16px] md:rounded-[20px] lg:rounded-[24px] p-4 md:p-5 lg:p-6 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform shadow-lg group border border-white/5`}
                >
                  <h3 className="text-lg md:text-xl lg:text-2xl font-black tracking-tighter leading-tight relative z-10 text-white">{cat.name}</h3>
                  <div className="absolute -bottom-2 -right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rotate-[25deg] shadow-2xl transition-transform group-hover:scale-110">
                    <img src={cat.img} alt="" className="w-full h-full object-cover rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <ContentCard key={item.id} item={item} />
              ))
            ) : (
              <div className="col-span-full py-40 text-center">
                 <h3 className="text-2xl font-bold">No results found for "{searchQuery}"</h3>
                 <p className="text-[#b3b3b3] mt-2">Please check your spelling or try searching for something else.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
