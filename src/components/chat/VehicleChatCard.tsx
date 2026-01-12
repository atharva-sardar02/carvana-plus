import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Vehicle } from '@/types/vehicle';
import { toast } from 'react-hot-toast';

interface VehicleChatCardProps {
  vehicle: Vehicle;
}

export default function VehicleChatCard({ vehicle }: VehicleChatCardProps) {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(vehicle);
    toast.success('Added to cart');
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow">
      <div className="flex gap-3 p-3">
        {/* Vehicle Image */}
        <Link to={`/vehicles/${vehicle.id}`} className="flex-shrink-0">
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            className="w-24 h-24 object-cover rounded"
          />
        </Link>

        {/* Vehicle Info */}
        <div className="flex-1 min-w-0">
          <Link to={`/vehicles/${vehicle.id}`} className="hover:underline">
            <h4 className="font-semibold text-sm truncate">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h4>
          </Link>
          
          <p className="text-lg font-bold text-primary mt-1">
            {formatPrice(vehicle.price)}
          </p>

          <div className="flex gap-2 mt-2 text-xs text-muted-foreground flex-wrap">
            <span>{vehicle.mileage.toLocaleString()} mi</span>
            <span>•</span>
            <span>{vehicle.transmission}</span>
            {vehicle.fuelType && (
              <>
                <span>•</span>
                <span>{vehicle.fuelType}</span>
              </>
            )}
          </div>

          {vehicle.condition && (
            <Badge variant="secondary" className="mt-2 text-xs">
              {vehicle.condition}
            </Badge>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="border-t p-2 flex gap-2">
        <Link to={`/vehicles/${vehicle.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            <ExternalLink className="h-3 w-3 mr-1" />
            View Details
          </Button>
        </Link>
        <Button size="sm" onClick={handleAddToCart} className="flex-1">
          <ShoppingCart className="h-3 w-3 mr-1" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

