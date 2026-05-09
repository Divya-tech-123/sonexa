import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  
  // Persistence for unlocked content
  const [unlockedContent, setUnlockedContent] = useState(() => {
    try {
      const saved = localStorage.getItem('unlockedContent');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error loading unlockedContent:", e);
      return [];
    }
  });

  // Persistence for uploaded items
  const [uploadedItems, setUploadedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('uploadedItems');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error loading uploadedItems:", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('unlockedContent', JSON.stringify(unlockedContent));
  }, [unlockedContent]);

  useEffect(() => {
    localStorage.setItem('uploadedItems', JSON.stringify(uploadedItems));
  }, [uploadedItems]);

  const login = (userData) => {
    setIsLoggedIn(true);
    setUser(userData || { name: 'Jane Doe', email: 'jane@example.com' });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const unlockContent = (id) => {
    if (!unlockedContent.includes(id)) {
      setUnlockedContent((prev) => [...prev, id]);
    }
  };

  const addUploadedItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now(), // Simple unique ID
      isPremium: item.price > 0,
      color: 'from-zinc-800 to-indigo-950', // Default creator color
    };
    setUploadedItems((prev) => [...prev, newItem]);
  };

  const isUnlocked = (id) => unlockedContent.includes(id);

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      user, 
      login, 
      logout, 
      unlockedContent, 
      unlockContent, 
      isUnlocked,
      uploadedItems,
      addUploadedItem
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
