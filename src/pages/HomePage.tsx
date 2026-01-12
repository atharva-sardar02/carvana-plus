import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, TrendingUp, Shield } from 'lucide-react';
import FeaturedVehicles from '@/components/home/FeaturedVehicles';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Find Your Perfect Car{' '}
              <span className="text-primary">Without Leaving Home</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Shop thousands of vehicles online. Get financing, trade-in value, and delivery — all from the comfort of your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/inventory">
                <Button size="lg" className="w-full sm:w-auto">
                  <Search className="mr-2 h-5 w-5" />
                  Search Cars
                </Button>
              </Link>
              <Link to="/sell-trade">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Sell or Trade
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <FeaturedVehicles />

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Extensive Inventory</h3>
              <p className="text-muted-foreground">
                Browse thousands of quality used vehicles from the comfort of your home.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                Every vehicle undergoes a thorough 150-point inspection before listing.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-sm border">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Financing</h3>
              <p className="text-muted-foreground">
                Get pre-qualified in minutes and find the perfect payment plan for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-primary/5 border rounded-lg p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Create an account today and get access to exclusive deals, save your favorites, and more.
              </p>
              <Link to="/signup">
                <Button size="lg">
                  Sign Up Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

