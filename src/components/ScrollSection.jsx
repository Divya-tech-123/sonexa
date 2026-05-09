import React from 'react';
import ContentCard from './ContentCard';

const ScrollSection = ({ title, items }) => {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <button className="text-sm font-bold text-zinc-400 hover:text-white transition-colors">
          Show all
        </button>
      </div>
      
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2 scroll-smooth">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default ScrollSection;
