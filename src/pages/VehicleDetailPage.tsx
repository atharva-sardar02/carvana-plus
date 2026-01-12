import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Share2, ChevronLeft, MapPin, Calendar, Gauge, Fuel, Settings, ArrowRight } from 'lucide-react';
import ImageGallery from '@/components/vehicles/ImageGallery';
import ContactForm from '@/components/vehicles/ContactForm';
import { useVehicle } from '@/hooks/useVehicle';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useAuth } from '@/hooks/useAuth';
import { trackVehicleView } from '@/lib/userPreferences';
import { toast } from 'react-hot-toast';

export default function VehicleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vehicle, loading, error } = useVehicle(id);
  const { addToCart, isInCart } = useCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { user } = useAuth();

  // Track vehicle view
  useEffect(() => {
    if (vehicle && user) {
      trackVehicleView(user.uid, vehicle.id);
    }
  }, [vehicle, user]);

  const inCart = vehicle ? isInCart(vehicle.id) : false;
  const favorited = vehicle ? isFavorite(vehicle.id) : false;

  const handleAddToCart = () => {
    if (vehicle) {
      addToCart(vehicle);
      toast.success('Added to cart');
    }
  };

  const handleGoToCart = () => {
    navigate('/cart');
  };

  const handleFavoriteToggle = () => {
    if (!vehicle) return;
    
    if (favorited) {
      removeFavorite(vehicle.id);
    } else {
      addFavorite(vehicle);
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-8">
            <div className="h-10 bg-muted rounded w-48" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="aspect-video bg-muted rounded-lg" />
                <div className="h-32 bg-muted rounded-lg" />
                <div className="h-64 bg-muted rounded-lg" />
              </div>
              <div className="space-y-6">
                <div className="h-64 bg-muted rounded-lg" />
                <div className="h-96 bg-muted rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Vehicle Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The vehicle you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/inventory">
              <Button>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Inventory
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const vehicleTitle = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/inventory" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <ImageGallery images={vehicle.images} alt={vehicleTitle} />

            {/* Title & Price */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">{vehicleTitle}</h1>
                  <p className="text-xl text-muted-foreground">{vehicle.trim}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Share2 className="h-5 w-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleFavoriteToggle}
                    className={favorited ? 'text-red-500' : ''}
                  >
                    <Heart className={`h-5 w-5 ${favorited ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </div>
              <div className="flex items-baseline gap-4">
                <p className="text-4xl font-bold text-primary">{formatPrice(vehicle.price)}</p>
                {vehicle.condition && (
                  <Badge variant={vehicle.condition === 'new' ? 'default' : 'secondary'}>
                    {vehicle.condition.charAt(0).toUpperCase() + vehicle.condition.slice(1)}
                  </Badge>
                )}
                {vehicle.featured && <Badge>Featured</Badge>}
              </div>
            </div>

            {/* Quick Stats */}
            <Card>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Gauge className="h-4 w-4" />
                    <span className="text-sm">Mileage</span>
                  </div>
                  <p className="text-lg font-semibold">{formatMileage(vehicle.mileage)} mi</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Year</span>
                  </div>
                  <p className="text-lg font-semibold">{vehicle.year}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Settings className="h-4 w-4" />
                    <span className="text-sm">Transmission</span>
                  </div>
                  <p className="text-lg font-semibold">{vehicle.transmission}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Fuel className="h-4 w-4" />
                    <span className="text-sm">Fuel Type</span>
                  </div>
                  <p className="text-lg font-semibold">{vehicle.fuelType}</p>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{vehicle.description}</p>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Make</span>
                    <span className="font-medium">{vehicle.make}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Model</span>
                    <span className="font-medium">{vehicle.model}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Year</span>
                    <span className="font-medium">{vehicle.year}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Body Style</span>
                    <span className="font-medium">{vehicle.bodyStyle}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Exterior Color</span>
                    <span className="font-medium">{vehicle.exteriorColor}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Interior Color</span>
                    <span className="font-medium">{vehicle.interiorColor}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Engine</span>
                    <span className="font-medium">{vehicle.engine}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Drivetrain</span>
                    <span className="font-medium">{vehicle.drivetrain}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">VIN</span>
                    <span className="font-medium font-mono text-sm">{vehicle.vin}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Stock Number</span>
                    <span className="font-medium">{vehicle.stockNumber}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            {vehicle.features && vehicle.features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Features & Options</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {vehicle.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Location */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">{vehicle.location}</p>
                  </div>
                </div>
                {inCart ? (
                  <Button className="w-full mb-2" onClick={handleGoToCart}>
                    Go to Cart
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button className="w-full mb-2" onClick={handleAddToCart}>
                    Add to Cart
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  Schedule Test Drive
                </Button>
              </CardContent>
            </Card>

            {/* Contact Form */}
            <ContactForm vehicleId={vehicle.id} vehicleTitle={vehicleTitle} />
          </div>
        </div>
      </div>
    </div>
  );
}

