import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Vehicle } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { addToFavorites, removeFromFavorites, getFavoriteVehicles } from '@/lib/firestore';
import { toast } from 'react-hot-toast';

interface FavoritesContextType {
  favorites: Vehicle[];
  loading: boolean;
  addFavorite: (vehicle: Vehicle) => Promise<void>;
  removeFavorite: (vehicleId: string) => Promise<void>;
  isFavorite: (vehicleId: string) => boolean;
  favoriteCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);

  // Load favorites when user logs in
  useEffect(() => {
    if (user) {
      loadFavorites();
    } else {
      setFavorites([]);
    }
  }, [user]);

  const loadFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const userFavorites = await getFavoriteVehicles(user.uid);
      setFavorites(userFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = async (vehicle: Vehicle) => {
    if (!user) {
      toast.error('Please sign in to save favorites');
      return;
    }

    try {
      await addToFavorites(user.uid, vehicle.id);
      setFavorites((prev) => [...prev, vehicle]);
      toast.success('Added to favorites');
    } catch (error) {
      console.error('Error adding favorite:', error);
      toast.error('Failed to add to favorites');
    }
  };

  const removeFavorite = async (vehicleId: string) => {
    if (!user) return;

    try {
      await removeFromFavorites(user.uid, vehicleId);
      setFavorites((prev) => prev.filter((v) => v.id !== vehicleId));
      toast.success('Removed from favorites');
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast.error('Failed to remove from favorites');
    }
  };

  const isFavorite = (vehicleId: string) => {
    return favorites.some((v) => v.id === vehicleId);
  };

  const favoriteCount = favorites.length;

  const value: FavoritesContextType = {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    isFavorite,
    favoriteCount,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

