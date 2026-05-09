import React, { useState } from 'react';
import { LayoutDashboard, Upload, Music, BookOpen, DollarSign, Plus, CheckCircle, Loader2, FileAudio, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ContentCard from '../components/ContentCard';

const CreatorDashboard = () => {
  const { addUploadedItem, uploadedItems } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'song',
    price: '',
    description: '',
    imageUrl: '',
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpload = (e) => {
    e.preventDefault();
    setIsUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      addUploadedItem({
        ...formData,
        creator: 'You',
        price: parseFloat(formData.price) || 0,
      });
      setIsUploading(false);
      setShowSuccess(true);
      setFormData({ title: '', type: 'song', price: '', description: '', imageUrl: '' });
      
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
            <LayoutDashboard className="text-indigo-500" size={36} />
            Creator Dashboard
          </h1>
          <p className="text-zinc-400">Upload your work and manage your digital catalog.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Upload Form */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sticky top-24 shadow-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus size={20} className="text-indigo-500" />
              Upload New Content
            </h2>

            <form onSubmit={handleUpload} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Midnight Echoes"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Category</label>
                <div className="flex gap-2">
                  {[
                    { id: 'song', label: 'Song', icon: Music },
                    { id: 'audiobook', label: 'Audiobook', icon: BookOpen },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFormData({...formData, type: cat.id})}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border font-bold transition-all ${
                        formData.type === cat.id 
                          ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500'
                      }`}
                    >
                      <cat.icon size={18} />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Price ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                  <input 
                    type="number" 
                    step="0.01"
                    placeholder="0.00 for free"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Cover Image URL</label>
                <input 
                  type="url" 
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">File Upload</label>
                <div className="border-2 border-dashed border-zinc-800 rounded-xl p-8 text-center hover:border-indigo-500/50 transition-colors cursor-pointer bg-zinc-800/30">
                   <FileAudio className="mx-auto text-zinc-600 mb-2" size={32} />
                   <p className="text-sm font-medium text-zinc-400">Drop your MP3 or Audio file here</p>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isUploading}
                className={`w-full font-bold py-4 rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 ${
                  isUploading 
                    ? 'bg-zinc-800 text-zinc-500 cursor-default' 
                    : 'bg-white text-black hover:bg-zinc-200 active:scale-95'
                }`}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    Publish to Sonexa
                  </>
                )}
              </button>

              {showSuccess && (
                <div className="flex items-center gap-2 text-green-500 font-bold text-sm justify-center animate-bounce">
                  <CheckCircle size={18} />
                  Published successfully!
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Uploaded Content List */}
        <div className="lg:col-span-2">
           <h2 className="text-2xl font-bold mb-8">Your Catalog</h2>
           
           {uploadedItems.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {uploadedItems.map((item) => (
                 <div key={item.id} className="relative group">
                    <ContentCard item={item} />
                    <button className="absolute top-2 right-2 p-2 bg-red-900/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                       <Trash2 size={16} />
                    </button>
                 </div>
               ))}
             </div>
           ) : (
             <div className="py-32 text-center bg-zinc-900/30 rounded-3xl border-2 border-dashed border-zinc-800">
               <Upload size={48} className="mx-auto text-zinc-700 mb-4" />
               <h3 className="text-xl font-bold mb-2">No uploads yet</h3>
               <p className="text-zinc-500">Your published content will appear here.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
