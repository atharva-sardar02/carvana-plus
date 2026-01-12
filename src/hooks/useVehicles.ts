import { useState, useEffect } from 'react';
import { getVehicles, searchVehicles } from '@/lib/firestore';
import type { Vehicle } from '@/types';

interface UseVehiclesOptions {
  searchQuery?: string;
  make?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  bodyStyle?: string;
  limit?: number;
}

export function useVehicles(options: UseVehiclesOptions = {}) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        setError(null);

        let result: Vehicle[];
        
        if (options.searchQuery) {
          result = await searchVehicles(options.searchQuery);
        } else {
          result = await getVehicles(options.limit);
        }

        // Apply client-side filters
        if (options.make) {
          result = result.filter(v => 
            v.make.toLowerCase().includes(options.make!.toLowerCase())
          );
        }

        if (options.minPrice !== undefined) {
          result = result.filter(v => v.price >= options.minPrice!);
        }

        if (options.maxPrice !== undefined) {
          result = result.filter(v => v.price <= options.maxPrice!);
        }

        if (options.minYear !== undefined) {
          result = result.filter(v => v.year >= options.minYear!);
        }

        if (options.maxYear !== undefined) {
          result = result.filter(v => v.year <= options.maxYear!);
        }

        if (options.bodyStyle) {
          result = result.filter(v => 
            v.bodyStyle?.toLowerCase() === options.bodyStyle!.toLowerCase()
          );
        }

        setVehicles(result);
      } catch (err) {
        setError(err as Error);
        console.error('Error fetching vehicles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, [
    options.searchQuery,
    options.make,
    options.minPrice,
    options.maxPrice,
    options.minYear,
    options.maxYear,
    options.bodyStyle,
    options.limit,
  ]);

  return { vehicles, loading, error };
}

