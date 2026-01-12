import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/hooks/useAuth';
import { createOrder } from '@/lib/firestore';
import { toast } from 'react-hot-toast';
import { Check, CreditCard, Package, User } from 'lucide-react';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  street: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'ZIP code must be at least 5 digits'),
  financingOption: z.enum(['cash', 'finance', 'lease']).optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onSubmit',
    defaultValues: {
      name: user?.displayName || '',
      email: user?.email || '',
      phone: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      financingOption: 'cash',
    },
  });

  const financingOption = watch('financingOption');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleNext = async () => {
    let isValid = false;
    
    if (step === 1) {
      // Validate step 1 fields only
      isValid = await trigger(['name', 'email', 'phone']);
    } else if (step === 2) {
      // Validate step 2 fields only
      isValid = await trigger(['street', 'city', 'state', 'zipCode']);
    }

    if (isValid) {
      setStep(step + 1);
    }
  };

  const onSubmit = async (data: CheckoutFormData) => {
    // Step 3: Submit the order
    try {
      setIsSubmitting(true);

      // Create order for each vehicle in cart
      for (const item of items) {
        await createOrder({
          vehicleId: item.vehicle.id,
          userId: user?.uid || 'guest',
          status: 'pending',
          contactInfo: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            address: {
              street: data.street,
              city: data.city,
              state: data.state,
              zipCode: data.zipCode,
            },
          },
          financingOption: data.financingOption,
          totalAmount: item.vehicle.price,
          paymentMethod: 'mock',
        });
      }

      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order-confirmation?orderId=mock-${Date.now()}`);
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: 'Contact Info', icon: User },
    { number: 2, title: 'Delivery', icon: Package },
    { number: 3, title: 'Payment', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {steps.map((s, index) => (
              <div key={s.number} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                      step >= s.number
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'bg-background border-muted-foreground/30 text-muted-foreground'
                    }`}
                  >
                    {step > s.number ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <s.icon className="h-6 w-6" />
                    )}
                  </div>
                  <span className={`text-sm mt-2 ${step >= s.number ? 'font-semibold' : 'text-muted-foreground'}`}>
                    {s.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      step > s.number ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{steps[step - 1].title}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Step 1: Contact Info */}
                  {step === 1 && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input id="name" {...register('name')} />
                          {errors.name && (
                            <p className="text-sm text-destructive">{errors.name.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input id="email" type="email" {...register('email')} />
                          {errors.email && (
                            <p className="text-sm text-destructive">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" {...register('phone')} />
                        {errors.phone && (
                          <p className="text-sm text-destructive">{errors.phone.message}</p>
                        )}
                      </div>
                    </>
                  )}

                  {/* Step 2: Delivery */}
                  {step === 2 && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="street">Street Address *</Label>
                        <Input id="street" {...register('street')} />
                        {errors.street && (
                          <p className="text-sm text-destructive">{errors.street.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input id="city" {...register('city')} />
                          {errors.city && (
                            <p className="text-sm text-destructive">{errors.city.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="state">State *</Label>
                          <Input id="state" {...register('state')} />
                          {errors.state && (
                            <p className="text-sm text-destructive">{errors.state.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="zipCode">ZIP Code *</Label>
                          <Input id="zipCode" {...register('zipCode')} />
                          {errors.zipCode && (
                            <p className="text-sm text-destructive">{errors.zipCode.message}</p>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 3: Payment */}
                  {step === 3 && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="financingOption">Financing Option</Label>
                        <Select
                          value={financingOption}
                          onValueChange={(value) => setValue('financingOption', value as any)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cash">Pay in Cash</SelectItem>
                            <SelectItem value="finance">Finance</SelectItem>
                            <SelectItem value="lease">Lease</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="p-4 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          <strong>Note:</strong> This is a demo project. No actual payment will be processed.
                          Your order will be marked as "pending" for demonstration purposes.
                        </p>
                      </div>
                    </>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    {step > 1 && (
                      <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                        Back
                      </Button>
                    )}
                    {step < 3 ? (
                      <Button type="button" className="flex-1" onClick={handleNext}>
                        Continue
                      </Button>
                    ) : (
                      <Button type="submit" className="flex-1" disabled={isSubmitting}>
                        {isSubmitting ? 'Processing...' : 'Place Order'}
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.vehicle.id} className="flex gap-3">
                      <img
                        src={item.vehicle.images[0]}
                        alt={`${item.vehicle.year} ${item.vehicle.make} ${item.vehicle.model}`}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.vehicle.year} {item.vehicle.make} {item.vehicle.model}
                        </p>
                        <p className="text-sm font-bold">{formatPrice(item.vehicle.price)}</p>
                      </div>
                    </div>
                  ))}

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Delivery</span>
                      <span>$0</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

