import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, ArrowRight, Package } from 'lucide-react';

export default function OrderConfirmationPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardContent className="pt-12 pb-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-500" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground mb-2">
              Thank you for your order. We've received your request.
            </p>
            {orderId && (
              <p className="text-sm text-muted-foreground mb-8">
                Order ID: <span className="font-mono font-semibold">{orderId}</span>
              </p>
            )}

            <div className="bg-muted p-6 rounded-lg mb-8 text-left">
              <h2 className="font-semibold mb-2">What's Next?</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Package className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>We'll contact you within 24-48 hours to confirm details and schedule delivery.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Package className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>You'll receive a confirmation email with all the details.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Package className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Track your order status in your account dashboard.</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg mb-8">
              <p className="text-sm">
                <strong>Demo Note:</strong> This is a demonstration project. No actual purchase has been made
                or will be processed. This order is for portfolio demonstration purposes only.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/orders">
                <Button size="lg" variant="outline">
                  View Orders
                </Button>
              </Link>
              <Link to="/inventory">
                <Button size="lg">
                  Continue Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


