import { useState, useCallback } from 'react';

const STORAGE_KEY = 'sah_favorites';

const loadFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(loadFavorites);

  const toggleFavorite = useCallback((item) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f._id === item._id);
      const updated = exists ? prev.filter((f) => f._id !== item._id) : [...prev, item];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (id) => favorites.some((f) => f._id === id),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
};
