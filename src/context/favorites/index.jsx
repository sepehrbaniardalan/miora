'use client';
import { createContext, useState, useEffect } from 'react';
export const Favorites = createContext([]);
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('favorites');
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites, loaded]);
  const addfavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === item.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== item.id);
      }
      return [...prev, item];
    });
  };
  const isFavorite = (id) => {
    return favorites.some((fav) => fav.id === id);
  };
  return (
    <Favorites.Provider value={{ favorites, addfavorite, isFavorite }}>
      {children}
    </Favorites.Provider>
  );
}