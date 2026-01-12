import { useState, useMemo, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Grid, List, SlidersHorizontal, Sparkles } from 'lucide-react';
import VehicleCard from '@/components/vehicles/VehicleCard';
import FilterSidebar from '@/components/vehicles/FilterSidebar';
import { VehicleGridSkeleton } from '@/components/ui/skeleton';
import { useVehicles } from '@/hooks/useVehicles';
import { useAuth } from '@/hooks/useAuth';
import { getUserPreferences, trackSearch } from '@/lib/userPreferences';
import { calculateWeightedRelevance } from '@/lib/relevanceScore';
import { calculateRelevanceWithAI } from '@/lib/openai';
import { getVehicleById } from '@/lib/firestore';
import type { Vehicle } from '@/types/vehicle';
import type { UserPreferences } from '@/types/user';
import { toast } from 'react-hot-toast';

interface FilterState {
  search: string;
  make: string;
  bodyStyle: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
  condition: string;
}

export default function InventoryPage() {
  const { user } = useAuth();
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    make: 'All Makes',
    bodyStyle: 'All Body Styles',
    minPrice: '',
    maxPrice: '',
    minYear: 'Any',
    maxYear: 'Any',
    condition: 'All Conditions',
  });

  const [sortBy, setSortBy] = useState('price-low');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [isCalculatingRelevance, setIsCalculatingRelevance] = useState(false);
  const [relevanceScores, setRelevanceScores] = useState<Map<string, number>>(new Map());
  const [userPreferences, setUserPreferences] = useState<UserPreferences | null>(null);
  const [favoriteVehicles, setFavoriteVehicles] = useState<Vehicle[]>([]);

  // Load user preferences on mount
  useEffect(() => {
    if (user) {
      loadUserPreferences();
    }
  }, [user]);

  const loadUserPreferences = async () => {
    if (!user) return;

    try {
      const prefs = await getUserPreferences(user.uid);
      setUserPreferences(prefs);

      // Load favorite vehicles
      const favs = await Promise.all(
        (prefs?.viewedVehicles || [])
          .slice(0, 5)
          .map((v) => getVehicleById(v.vehicleId).catch(() => null))
      );
      setFavoriteVehicles(favs.filter((v): v is Vehicle => v !== null));
    } catch (error) {
      console.error('Error loading user preferences:', error);
    }
  };

  // Track searches
  useEffect(() => {
    if (user && filters.search) {
      const timer = setTimeout(() => {
        trackSearch(user.uid, filters.search, {
          make: filters.make !== 'All Makes' ? filters.make : undefined,
          bodyStyle: filters.bodyStyle !== 'All Body Styles' ? filters.bodyStyle : undefined,
          minPrice: filters.minPrice ? parseInt(filters.minPrice) : undefined,
          maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : undefined,
          minYear: filters.minYear !== 'Any' ? parseInt(filters.minYear) : undefined,
          maxYear: filters.maxYear !== 'Any' ? parseInt(filters.maxYear) : undefined,
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [filters, user]);

  // Convert filters to useVehicles options
  const vehicleOptions = useMemo(() => {
    return {
      searchQuery: filters.search || undefined,
      make: filters.make !== 'All Makes' ? filters.make : undefined,
      bodyStyle: filters.bodyStyle !== 'All Body Styles' ? filters.bodyStyle : undefined,
      minPrice: filters.minPrice ? parseInt(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : undefined,
      minYear: filters.minYear !== 'Any' ? parseInt(filters.minYear) : undefined,
      maxYear: filters.maxYear !== 'Any' ? parseInt(filters.maxYear) : undefined,
    };
  }, [filters]);

  const { vehicles, loading, error } = useVehicles(vehicleOptions);

  // Calculate relevance scores when "relevance" sort is selected
  useEffect(() => {
    if (sortBy === 'relevance' && user && userPreferences && vehicles.length > 0) {
      calculateRelevance();
    }
  }, [sortBy, user, userPreferences, vehicles]);

  const calculateRelevance = async () => {
    if (!userPreferences) return;

    setIsCalculatingRelevance(true);
    try {
      // Try OpenAI first
      const aiScores = await calculateRelevanceWithAI(vehicles, userPreferences, favoriteVehicles);

      // If OpenAI returns scores, use them
      if (aiScores.size > 0) {
        const scoreMap = new Map<string, number>();
        aiScores.forEach((result, vehicleId) => {
          scoreMap.set(vehicleId, result.score);
        });
        setRelevanceScores(scoreMap);
        toast.success('Personalized results ready!');
      } else {
        // Fallback to weighted algorithm
        const scoreMap = new Map<string, number>();
        vehicles.forEach((vehicle) => {
          const result = calculateWeightedRelevance(vehicle, userPreferences, favoriteVehicles);
          scoreMap.set(vehicle.id, result.score);
        });
        setRelevanceScores(scoreMap);
        toast.success('Showing personalized results');
      }
    } catch (error) {
      console.error('Error calculating relevance:', error);
      // Fallback to weighted algorithm
      const scoreMap = new Map<string, number>();
      vehicles.forEach((vehicle) => {
        const result = calculateWeightedRelevance(vehicle, userPreferences, favoriteVehicles);
        scoreMap.set(vehicle.id, result.score);
      });
      setRelevanceScores(scoreMap);
    } finally {
      setIsCalculatingRelevance(false);
    }
  };

  // Sort vehicles
  const sortedVehicles = useMemo(() => {
    const sorted = [...vehicles];
    switch (sortBy) {
      case 'relevance':
        if (relevanceScores.size > 0) {
          sorted.sort((a, b) => {
            const scoreA = relevanceScores.get(a.id) || 0;
            const scoreB = relevanceScores.get(b.id) || 0;
            return scoreB - scoreA;
          });
        }
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'year-new':
        sorted.sort((a, b) => b.year - a.year);
        break;
      case 'year-old':
        sorted.sort((a, b) => a.year - b.year);
        break;
      case 'mileage':
        sorted.sort((a, b) => a.mileage - b.mileage);
        break;
      default:
        break;
    }

    // Filter by condition if specified
    if (filters.condition !== 'All Conditions') {
      return sorted.filter(v => v.condition === filters.condition);
    }

    return sorted;
  }, [vehicles, sortBy, filters.condition, relevanceScores]);

  const clearFilters = () => {
    setFilters({
      search: '',
      make: 'All Makes',
      bodyStyle: 'All Body Styles',
      minPrice: '',
      maxPrice: '',
      minYear: 'Any',
      maxYear: 'Any',
      condition: 'All Conditions',
    });
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Browse Our Inventory</h1>
          <p className="text-muted-foreground">
            {loading ? 'Loading...' : `${sortedVehicles.length} vehicles found`}
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <aside className="w-80 flex-shrink-0 hidden lg:block">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onClearFilters={clearFilters}
              />
            </aside>
          )}

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-card border rounded-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <span className="text-sm text-muted-foreground">
                  {sortedVehicles.length} results
                </span>
                {sortBy === 'relevance' && user && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Personalized for you
                  </Badge>
                )}
                {sortBy === 'relevance' && isCalculatingRelevance && (
                  <Badge variant="outline" className="animate-pulse">
                    Calculating relevance...
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {user && (
                        <SelectItem value="relevance">✨ Relevance (For You)</SelectItem>
                      )}
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="year-new">Year: Newest First</SelectItem>
                      <SelectItem value="year-old">Year: Oldest First</SelectItem>
                      <SelectItem value="mileage">Mileage: Low to High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* View Mode */}
                <div className="flex items-center gap-1 border rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Vehicle Grid */}
            {loading ? (
              <VehicleGridSkeleton count={9} />
            ) : error ? (
              <div className="text-center py-12 animate-in fade-in">
                <p className="text-muted-foreground">Error loading vehicles. Please try again later.</p>
              </div>
            ) : sortedVehicles.length === 0 ? (
              <div className="text-center py-12 animate-in fade-in">
                <p className="text-muted-foreground">No vehicles found matching your criteria.</p>
                <Button className="mt-4" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {sortedVehicles.map((vehicle, index) => (
                  <div 
                    key={vehicle.id}
                    className="animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <VehicleCard vehicle={vehicle} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

