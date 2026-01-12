import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFavorites } from '@/context/FavoritesContext';
import type { Vehicle } from '@/types';

interface VehicleCardProps {
  vehicle: Vehicle;
  onFavoriteToggle?: (vehicleId: string) => void;
  isFavorite?: boolean;
}

export default function VehicleCard({ vehicle, onFavoriteToggle }: VehicleCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(vehicle.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat('en-US').format(mileage);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onFavoriteToggle) {
      onFavoriteToggle(vehicle.id);
    } else if (favorited) {
      removeFavorite(vehicle.id);
    } else {
      addFavorite(vehicle);
    }
  };

  return (
    <Link to={`/vehicles/${vehicle.id}`} className="group block">
      <div className="bg-card rounded-lg shadow-sm border overflow-hidden transition-all hover:shadow-md">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={vehicle.images[0] || '/placeholder-car.jpg'}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
          {vehicle.featured && (
            <Badge className="absolute top-3 left-3" variant="default">
              Featured
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-3 right-3 bg-background/80 backdrop-blur-sm hover:bg-background ${
              favorited ? 'text-red-500' : ''
            }`}
            onClick={handleFavoriteClick}
          >
            <Heart className={`h-5 w-5 ${favorited ? 'fill-current' : ''}`} />
            <span className="sr-only">Add to favorites</span>
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Title */}
          <div>
            <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-sm text-muted-foreground">{vehicle.trim}</p>
          </div>

          {/* Price */}
          <div className="text-2xl font-bold text-primary">
            {formatPrice(vehicle.price)}
          </div>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{formatMileage(vehicle.mileage)} mi</span>
            <span>•</span>
            <span>{vehicle.transmission}</span>
            <span>•</span>
            <span>{vehicle.fuelType}</span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{vehicle.location}</span>
          </div>

          {/* Condition Badge */}
          {vehicle.condition && (
            <Badge variant={vehicle.condition === 'new' ? 'default' : 'secondary'}>
              {vehicle.condition.charAt(0).toUpperCase() + vehicle.condition.slice(1)}
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}

