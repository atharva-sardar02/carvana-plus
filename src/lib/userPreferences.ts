import { doc, getDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import type { UserPreferences } from '@/types/user';
import type { Vehicle } from '@/types/vehicle';

const COLLECTIONS = {
  USERS: 'users',
};

/**
 * Track when a user views a vehicle
 */
export const trackVehicleView = async (userId: string, vehicleId: string): Promise<void> => {
  if (!userId || !vehicleId) return;

  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) return;

    const userData = userDoc.data();
    const preferences = userData.preferences || {
      viewedVehicles: [],
      searchHistory: [],
      preferredMakes: [],
      preferredBodyStyles: [],
    };

    // Find if vehicle was already viewed
    const existingView = preferences.viewedVehicles?.find(
      (v: any) => v.vehicleId === vehicleId
    );

    if (existingView) {
      // Update count and timestamp
      const updatedViews = preferences.viewedVehicles.map((v: any) =>
        v.vehicleId === vehicleId
          ? { ...v, viewedAt: Timestamp.now(), count: v.count + 1 }
          : v
      );
      preferences.viewedVehicles = updatedViews;
    } else {
      // Add new view
      preferences.viewedVehicles = [
        ...(preferences.viewedVehicles || []),
        {
          vehicleId,
          viewedAt: Timestamp.now(),
          count: 1,
        },
      ];
    }

    // Keep only last 50 viewed vehicles
    if (preferences.viewedVehicles.length > 50) {
      preferences.viewedVehicles = preferences.viewedVehicles.slice(-50);
    }

    await updateDoc(userRef, {
      preferences,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error tracking vehicle view:', error);
  }
};

/**
 * Track search queries and filters
 */
export const trackSearch = async (
  userId: string,
  searchQuery: string | undefined,
  filters: any
): Promise<void> => {
  if (!userId) return;

  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) return;

    const userData = userDoc.data();
    const preferences = userData.preferences || {
      viewedVehicles: [],
      searchHistory: [],
      preferredMakes: [],
      preferredBodyStyles: [],
    };

    // Add search to history
    const searchEntry = {
      searchQuery: searchQuery || undefined,
      filters: {
        make: filters.make,
        bodyStyle: filters.bodyStyle,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        minYear: filters.minYear,
        maxYear: filters.maxYear,
      },
      timestamp: Timestamp.now(),
    };

    preferences.searchHistory = [
      ...(preferences.searchHistory || []),
      searchEntry,
    ];

    // Keep only last 30 searches
    if (preferences.searchHistory.length > 30) {
      preferences.searchHistory = preferences.searchHistory.slice(-30);
    }

    // Update preferred makes and body styles
    if (filters.make && filters.make !== 'All Makes') {
      preferences.preferredMakes = Array.from(
        new Set([...(preferences.preferredMakes || []), filters.make])
      );
    }

    if (filters.bodyStyle && filters.bodyStyle !== 'All Body Styles') {
      preferences.preferredBodyStyles = Array.from(
        new Set([...(preferences.preferredBodyStyles || []), filters.bodyStyle])
      );
    }

    await updateDoc(userRef, {
      preferences,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error tracking search:', error);
  }
};

/**
 * Get user preferences
 */
export const getUserPreferences = async (userId: string): Promise<UserPreferences | null> => {
  if (!userId) return null;

  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) return null;

    const userData = userDoc.data();
    const preferences = userData.preferences;

    if (!preferences) return null;

    // Convert Firestore timestamps to Dates
    return {
      viewedVehicles: (preferences.viewedVehicles || []).map((v: any) => ({
        ...v,
        viewedAt: v.viewedAt?.toDate ? v.viewedAt.toDate() : new Date(v.viewedAt),
      })),
      searchHistory: (preferences.searchHistory || []).map((s: any) => ({
        ...s,
        timestamp: s.timestamp?.toDate ? s.timestamp.toDate() : new Date(s.timestamp),
      })),
      preferredMakes: preferences.preferredMakes || [],
      preferredBodyStyles: preferences.preferredBodyStyles || [],
      priceRange: preferences.priceRange,
    };
  } catch (error) {
    console.error('Error getting user preferences:', error);
    return null;
  }
};

/**
 * Analyze user preferences to extract patterns
 */
export const analyzePreferences = (
  preferences: UserPreferences,
  favoriteVehicles: Vehicle[]
): {
  topMakes: string[];
  topBodyStyles: string[];
  avgPrice: number;
  priceRange: { min: number; max: number };
} => {
  const makes = new Map<string, number>();
  const bodyStyles = new Map<string, number>();
  const prices: number[] = [];

  // Analyze favorites
  favoriteVehicles.forEach((vehicle) => {
    makes.set(vehicle.make, (makes.get(vehicle.make) || 0) + 3); // Weight favorites higher
    if (vehicle.bodyStyle) {
      bodyStyles.set(vehicle.bodyStyle, (bodyStyles.get(vehicle.bodyStyle) || 0) + 3);
    }
    prices.push(vehicle.price);
  });

  // Analyze preferred makes/body styles from searches
  preferences.preferredMakes?.forEach((make) => {
    makes.set(make, (makes.get(make) || 0) + 1);
  });

  preferences.preferredBodyStyles?.forEach((bodyStyle) => {
    bodyStyles.set(bodyStyle, (bodyStyles.get(bodyStyle) || 0) + 1);
  });

  // Get top makes and body styles
  const topMakes = Array.from(makes.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([make]) => make);

  const topBodyStyles = Array.from(bodyStyles.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([bodyStyle]) => bodyStyle);

  // Calculate price statistics
  const avgPrice = prices.length > 0 ? prices.reduce((a, b) => a + b, 0) / prices.length : 0;
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

  return {
    topMakes,
    topBodyStyles,
    avgPrice,
    priceRange: { min: minPrice, max: maxPrice },
  };
};

