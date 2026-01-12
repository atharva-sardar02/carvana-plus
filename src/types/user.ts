export interface ViewedVehicle {
  vehicleId: string;
  viewedAt: Date;
  count: number;
}

export interface SearchHistory {
  searchQuery?: string;
  filters: {
    make?: string;
    bodyStyle?: string;
    minPrice?: number;
    maxPrice?: number;
    minYear?: number;
    maxYear?: number;
  };
  timestamp: Date;
}

export interface UserPreferences {
  viewedVehicles: ViewedVehicle[];
  searchHistory: SearchHistory[];
  preferredMakes: string[];
  preferredBodyStyles: string[];
  priceRange?: {
    min: number;
    max: number;
  };
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  phoneNumber?: string;
  role: 'customer' | 'admin';
  favorites: string[]; // Array of vehicle IDs
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  displayName?: string;
  phoneNumber?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

