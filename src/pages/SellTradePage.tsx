import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'react-hot-toast';
import {
  Car,
  DollarSign,
  Clock,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Shield,
  FileText,
} from 'lucide-react';

const vehicleSchema = z.object({
  year: z.string().min(4, 'Year is required'),
  make: z.string().min(1, 'Make is required'),
  model: z.string().min(1, 'Model is required'),
  trim: z.string().optional(),
  mileage: z.string().min(1, 'Mileage is required'),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
});

type VehicleFormData = z.infer<typeof vehicleSchema>;

export default function SellTradePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      condition: 'good',
    },
  });

  const condition = watch('condition');

  const onSubmit = async (data: VehicleFormData) => {
    try {
      setIsSubmitting(true);
      // In a real app, this would submit to the backend
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Vehicle submitted! Our team will contact you within 24 hours.');
      console.log('Vehicle submission:', data);
      navigate('/');
    } catch (error) {
      console.error('Error submitting vehicle:', error);
      toast.error('Failed to submit vehicle. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Top Dollar Offers',
      description: 'Get competitive offers from multiple buyers',
    },
    {
      icon: Clock,
      title: 'Fast Process',
      description: 'Receive an offer within 24 hours',
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Your information is protected',
    },
    {
      icon: FileText,
      title: 'Simple Paperwork',
      description: 'We handle all the documentation',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Tell Us About Your Vehicle',
      description: 'Fill out the simple form with your vehicle details',
    },
    {
      number: '2',
      title: 'Get Your Offer',
      description: 'Receive a competitive offer within 24 hours',
    },
    {
      number: '3',
      title: 'Schedule Inspection',
      description: 'Book a convenient time for vehicle inspection',
    },
    {
      number: '4',
      title: 'Get Paid',
      description: 'Complete the sale and receive payment instantly',
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              Sell or Trade Your Vehicle
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get Cash for Your Car in Minutes
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Skip the hassle of private sales. Get a fair offer instantly and sell your vehicle on
              your terms.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Free Valuation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">24-Hour Offers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">No Obligation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Sell to Carvana Plus?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-6 w-6 text-primary" />
                  Get Your Free Valuation
                </CardTitle>
                <CardDescription>
                  Tell us about your vehicle and we'll provide a competitive offer within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Vehicle Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold">Vehicle Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="year">Year *</Label>
                        <Input
                          id="year"
                          type="number"
                          placeholder="2020"
                          {...register('year')}
                        />
                        {errors.year && (
                          <p className="text-sm text-destructive">{errors.year.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="make">Make *</Label>
                        <Input id="make" placeholder="Toyota" {...register('make')} />
                        {errors.make && (
                          <p className="text-sm text-destructive">{errors.make.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="model">Model *</Label>
                        <Input id="model" placeholder="Camry" {...register('model')} />
                        {errors.model && (
                          <p className="text-sm text-destructive">{errors.model.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="trim">Trim (Optional)</Label>
                        <Input id="trim" placeholder="XLE" {...register('trim')} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="mileage">Mileage *</Label>
                        <Input
                          id="mileage"
                          type="number"
                          placeholder="50000"
                          {...register('mileage')}
                        />
                        {errors.mileage && (
                          <p className="text-sm text-destructive">{errors.mileage.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="condition">Condition *</Label>
                        <Select value={condition} onValueChange={(value) => setValue('condition', value as any)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="excellent">Excellent</SelectItem>
                            <SelectItem value="good">Good</SelectItem>
                            <SelectItem value="fair">Fair</SelectItem>
                            <SelectItem value="poor">Poor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4 pt-6 border-t">
                    <h3 className="font-semibold">Contact Information</h3>

                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="John Doe" {...register('name')} />
                      {errors.name && (
                        <p className="text-sm text-destructive">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className="text-sm text-destructive">{errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="(555) 123-4567"
                          {...register('phone')}
                        />
                        {errors.phone && (
                          <p className="text-sm text-destructive">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Get My Free Offer'}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting, you agree to receive offers via email and phone. No obligation to
                    sell.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                          {step.number}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Sell Your Vehicle?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of satisfied customers who have sold their vehicles with Carvana Plus.
            </p>
            <Button size="lg" onClick={() => window.scrollTo({ top: 400, behavior: 'smooth' })}>
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

