import type { Vehicle } from '@/types/vehicle';
import type { UserPreferences } from '@/types/user';

interface RelevanceScore {
  score: number;
  breakdown: {
    makeMatch: number;
    bodyStyleMatch: number;
    priceMatch: number;
    favoritesSimilarity: number;
    searchHistoryMatch: number;
  };
}

/**
 * Calculate relevance score using weighted algorithm
 * Returns score from 0-100
 */
export const calculateWeightedRelevance = (
  vehicle: Vehicle,
  preferences: UserPreferences,
  favoriteVehicles: Vehicle[]
): RelevanceScore => {
  let makeMatch = 0;
  let bodyStyleMatch = 0;
  let priceMatch = 0;
  let favoritesSimilarity = 0;
  let searchHistoryMatch = 0;

  // 1. Make/Model Match (30 points max)
  if (preferences.preferredMakes?.includes(vehicle.make)) {
    makeMatch = 30;
  } else {
    // Partial match if make appears in viewed vehicles
    const makeCount = preferences.preferredMakes?.filter((m) => m === vehicle.make).length || 0;
    makeMatch = Math.min(makeCount * 10, 30);
  }

  // 2. Body Style Match (20 points max)
  if (vehicle.bodyStyle && preferences.preferredBodyStyles?.includes(vehicle.bodyStyle)) {
    bodyStyleMatch = 20;
  } else if (vehicle.bodyStyle) {
    const styleCount =
      preferences.preferredBodyStyles?.filter((s) => s === vehicle.bodyStyle).length || 0;
    bodyStyleMatch = Math.min(styleCount * 7, 20);
  }

  // 3. Price Match (20 points max)
  if (preferences.priceRange) {
    const { min, max } = preferences.priceRange;
    const midPoint = (min + max) / 2;
    const range = max - min;

    // Calculate distance from user's preferred price range
    const distance = Math.abs(vehicle.price - midPoint);
    const normalizedDistance = range > 0 ? distance / range : 0;

    // Closer prices get higher scores
    priceMatch = Math.max(0, 20 * (1 - normalizedDistance));
  } else {
    // If no price range, use medium score
    priceMatch = 10;
  }

  // 4. Favorites Similarity (25 points max)
  if (favoriteVehicles.length > 0) {
    let similarityScore = 0;

    favoriteVehicles.forEach((fav) => {
      // Same make: +5 points
      if (fav.make === vehicle.make) similarityScore += 5;

      // Same body style: +3 points
      if (fav.bodyStyle && vehicle.bodyStyle && fav.bodyStyle === vehicle.bodyStyle) {
        similarityScore += 3;
      }

      // Similar price (within 20%): +2 points
      const priceDiff = Math.abs(fav.price - vehicle.price) / fav.price;
      if (priceDiff < 0.2) similarityScore += 2;
    });

    favoritesSimilarity = Math.min(similarityScore, 25);
  }

  // 5. Search History Match (5 points max)
  const recentSearches = preferences.searchHistory?.slice(-10) || [];
  let searchMatches = 0;

  recentSearches.forEach((search) => {
    if (search.filters.make === vehicle.make) searchMatches += 1;
    if (vehicle.bodyStyle && search.filters.bodyStyle === vehicle.bodyStyle) {
      searchMatches += 0.5;
    }
    if (
      search.filters.minPrice &&
      search.filters.maxPrice &&
      vehicle.price >= search.filters.minPrice &&
      vehicle.price <= search.filters.maxPrice
    ) {
      searchMatches += 0.5;
    }
  });

  searchHistoryMatch = Math.min(searchMatches, 5);

  // Calculate total score
  const totalScore = makeMatch + bodyStyleMatch + priceMatch + favoritesSimilarity + searchHistoryMatch;

  return {
    score: Math.round(totalScore),
    breakdown: {
      makeMatch,
      bodyStyleMatch,
      priceMatch,
      favoritesSimilarity,
      searchHistoryMatch,
    },
  };
};

/**
 * Calculate relevance for multiple vehicles
 */
export const calculateRelevanceScores = (
  vehicles: Vehicle[],
  preferences: UserPreferences,
  favoriteVehicles: Vehicle[]
): Map<string, RelevanceScore> => {
  const scores = new Map<string, RelevanceScore>();

  vehicles.forEach((vehicle) => {
    const score = calculateWeightedRelevance(vehicle, preferences, favoriteVehicles);
    scores.set(vehicle.id, score);
  });

  return scores;
};

