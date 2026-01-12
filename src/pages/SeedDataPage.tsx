import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { seedVehicles } from '@/lib/seedData';
import { Loader2, Check, AlertCircle } from 'lucide-react';

export default function SeedDataPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const handleSeed = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const addedCount = await seedVehicles();
      setCount(addedCount);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to seed data');
      console.error('Seed error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12">
      <div className="container max-w-2xl mx-auto px-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Seed Sample Vehicles</CardTitle>
            <p className="text-muted-foreground">
              This will add 8 sample vehicles to your Firestore database.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {!success && !error && (
              <>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>⚠️ Important:</strong> Make sure you're logged in as an admin before seeding data.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold">Sample vehicles include:</h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>2022 Toyota Camry XLE</li>
                    <li>2023 Honda CR-V EX-L</li>
                    <li>2021 Ford F-150 Lariat</li>
                    <li>2023 Tesla Model 3 Long Range</li>
                    <li>2022 BMW X5 xDrive40i</li>
                    <li>2023 Mazda CX-5 Touring</li>
                    <li>2022 Chevrolet Silverado LTZ</li>
                    <li>2023 Audi Q5 Premium Plus</li>
                  </ul>
                </div>

                <Button 
                  onClick={handleSeed} 
                  disabled={loading}
                  size="lg"
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Seeding Data...
                    </>
                  ) : (
                    'Seed Sample Vehicles'
                  )}
                </Button>
              </>
            )}

            {success && (
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-green-100 rounded-full p-4">
                    <Check className="h-12 w-12 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-green-600">Success!</h3>
                  <p className="text-muted-foreground mt-2">
                    Added {count} vehicles to your database.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => navigate('/')} 
                    variant="default"
                    className="flex-1"
                  >
                    Go to Homepage
                  </Button>
                  <Button 
                    onClick={() => navigate('/inventory')} 
                    variant="outline"
                    className="flex-1"
                  >
                    View Inventory
                  </Button>
                </div>
              </div>
            )}

            {error && (
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-red-100 rounded-full p-4">
                    <AlertCircle className="h-12 w-12 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-red-600">Error</h3>
                  <p className="text-muted-foreground mt-2">{error}</p>
                </div>
                <Button 
                  onClick={() => {
                    setError(null);
                    setSuccess(false);
                  }} 
                  variant="outline"
                >
                  Try Again
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


