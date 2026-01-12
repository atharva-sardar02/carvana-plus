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
import { useAuth } from '@/hooks/useAuth';
import {
  Calculator,
  Percent,
  Clock,
  CheckCircle2,
  ArrowRight,
  CreditCard,
  Shield,
  FileCheck,
} from 'lucide-react';

const calculatorSchema = z.object({
  vehiclePrice: z.string().min(1, 'Vehicle price is required'),
  downPayment: z.string().min(1, 'Down payment is required'),
  term: z.string().min(1, 'Loan term is required'),
  creditScore: z.enum(['excellent', 'good', 'fair', 'poor']),
});

const preApprovalSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  annualIncome: z.string().min(1, 'Annual income is required'),
  employmentStatus: z.enum(['employed', 'self-employed', 'retired', 'other']),
  ssn: z.string().min(4, 'Last 4 digits of SSN required').max(4, 'Only last 4 digits'),
});

type CalculatorFormData = z.infer<typeof calculatorSchema>;
type PreApprovalFormData = z.infer<typeof preApprovalSchema>;

export default function FinancingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);
  const [showPreApprovalForm, setShowPreApprovalForm] = useState(false);
  const [isSubmittingPreApproval, setIsSubmittingPreApproval] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CalculatorFormData>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      vehiclePrice: '35000',
      downPayment: '7000',
      term: '60',
      creditScore: 'good',
    },
  });

  const {
    register: registerPreApproval,
    handleSubmit: handlePreApprovalSubmit,
    formState: { errors: preApprovalErrors },
    setValue: setPreApprovalValue,
    watch: watchPreApproval,
  } = useForm<PreApprovalFormData>({
    resolver: zodResolver(preApprovalSchema),
    defaultValues: {
      firstName: user?.displayName?.split(' ')[0] || '',
      lastName: user?.displayName?.split(' ')[1] || '',
      email: user?.email || '',
      phone: '',
      annualIncome: '',
      employmentStatus: 'employed',
      ssn: '',
    },
  });

  const employmentStatus = watchPreApproval('employmentStatus');

  const creditScore = watch('creditScore');
  const term = watch('term');

  const calculatePayment = (data: CalculatorFormData) => {
    const price = parseFloat(data.vehiclePrice);
    const down = parseFloat(data.downPayment);
    const months = parseInt(data.term);

    // Estimate APR based on credit score
    const aprMap = {
      excellent: 3.5,
      good: 5.5,
      fair: 8.5,
      poor: 12.5,
    };

    const apr = aprMap[data.creditScore];
    const principal = price - down;
    const monthlyRate = apr / 100 / 12;
    const payment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
      (Math.pow(1 + monthlyRate, months) - 1);

    setMonthlyPayment(payment);
    toast.success('Payment calculated!');
  };

  const handlePreApproval = async (data: PreApprovalFormData) => {
    try {
      setIsSubmittingPreApproval(true);
      // In a real app, this would submit to the backend
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success('Pre-approval application submitted! We\'ll contact you within 24 hours.');
      console.log('Pre-approval submission:', data);
      setShowPreApprovalForm(false);
      
      // Optionally navigate to a confirmation page
      // navigate('/financing-application-submitted');
    } catch (error) {
      console.error('Error submitting pre-approval:', error);
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmittingPreApproval(false);
    }
  };

  const handleGetPreApproved = () => {
    if (!user) {
      toast.error('Please sign in to apply for pre-approval');
      navigate('/signin?redirect=/financing');
      return;
    }
    setShowPreApprovalForm(true);
    // Scroll to form
    setTimeout(() => {
      document.getElementById('preapproval-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const benefits = [
    {
      icon: Percent,
      title: 'Low APR Rates',
      description: 'Competitive rates starting at 3.5% APR',
    },
    {
      icon: Clock,
      title: 'Quick Approval',
      description: 'Get approved in minutes, not days',
    },
    {
      icon: Shield,
      title: 'No Hidden Fees',
      description: 'Transparent pricing with no surprises',
    },
    {
      icon: FileCheck,
      title: 'Flexible Terms',
      description: 'Choose terms from 24 to 84 months',
    },
  ];

  const features = [
    {
      title: 'Pre-Qualification',
      description: 'Check your rate without impacting your credit score',
      icon: CheckCircle2,
    },
    {
      title: 'Multiple Lenders',
      description: 'Compare offers from our network of trusted lenders',
      icon: CheckCircle2,
    },
    {
      title: 'Trade-In Credit',
      description: 'Use your trade-in value as a down payment',
      icon: CheckCircle2,
    },
    {
      title: 'Same-Day Funding',
      description: 'Drive home in your new vehicle today',
      icon: CheckCircle2,
    },
  ];

  const aprRanges = [
    { creditScore: 'Excellent (750+)', apr: '3.5% - 4.5%', color: 'text-green-600' },
    { creditScore: 'Good (700-749)', apr: '5.0% - 7.0%', color: 'text-blue-600' },
    { creditScore: 'Fair (650-699)', apr: '7.5% - 10.0%', color: 'text-orange-600' },
    { creditScore: 'Poor (<650)', apr: '10.5% - 15.0%', color: 'text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              Auto Financing
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get Pre-Approved in Minutes
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Flexible financing options with competitive rates. Check your rate without affecting
              your credit score.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">No Credit Impact</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Instant Decisions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm">Terms up to 84 Months</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Financing Benefits</h2>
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

      {/* Calculator Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calculator Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-6 w-6 text-primary" />
                    Payment Calculator
                  </CardTitle>
                  <CardDescription>
                    Estimate your monthly payment based on vehicle price and credit score.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(calculatePayment)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="vehiclePrice">Vehicle Price</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          id="vehiclePrice"
                          type="number"
                          className="pl-7"
                          {...register('vehiclePrice')}
                        />
                      </div>
                      {errors.vehiclePrice && (
                        <p className="text-sm text-destructive">{errors.vehiclePrice.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="downPayment">Down Payment</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          id="downPayment"
                          type="number"
                          className="pl-7"
                          {...register('downPayment')}
                        />
                      </div>
                      {errors.downPayment && (
                        <p className="text-sm text-destructive">{errors.downPayment.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="term">Loan Term</Label>
                      <Select value={term} onValueChange={(value) => setValue('term', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="24">24 months (2 years)</SelectItem>
                          <SelectItem value="36">36 months (3 years)</SelectItem>
                          <SelectItem value="48">48 months (4 years)</SelectItem>
                          <SelectItem value="60">60 months (5 years)</SelectItem>
                          <SelectItem value="72">72 months (6 years)</SelectItem>
                          <SelectItem value="84">84 months (7 years)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="creditScore">Credit Score Range</Label>
                      <Select
                        value={creditScore}
                        onValueChange={(value) => setValue('creditScore', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="excellent">Excellent (750+)</SelectItem>
                          <SelectItem value="good">Good (700-749)</SelectItem>
                          <SelectItem value="fair">Fair (650-699)</SelectItem>
                          <SelectItem value="poor">Poor (&lt;650)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Calculate Payment
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Results */}
              <div className="space-y-6">
                {monthlyPayment !== null ? (
                  <Card className="border-primary">
                    <CardHeader>
                      <CardTitle>Your Estimated Payment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-6">
                        <p className="text-sm text-muted-foreground mb-2">Monthly Payment</p>
                        <p className="text-5xl font-bold text-primary mb-4">
                          {formatCurrency(monthlyPayment)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Based on estimated APR for {creditScore} credit
                        </p>
                      </div>

                      <div className="border-t pt-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Loan Amount</span>
                          <span className="font-medium">
                            {formatCurrency(
                              parseFloat(watch('vehiclePrice') || '0') -
                                parseFloat(watch('downPayment') || '0')
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Loan Term</span>
                          <span className="font-medium">{term} months</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Est. APR</span>
                          <span className="font-medium">
                            {creditScore === 'excellent' && '3.5%'}
                            {creditScore === 'good' && '5.5%'}
                            {creditScore === 'fair' && '8.5%'}
                            {creditScore === 'poor' && '12.5%'}
                          </span>
                        </div>
                      </div>

                      <Button className="w-full mt-6" size="lg" onClick={handleGetPreApproved}>
                        Get Pre-Approved
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                      <Calculator className="h-16 w-16 text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Calculate Your Payment</h3>
                      <p className="text-muted-foreground">
                        Fill out the calculator form to see your estimated monthly payment.
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* APR Ranges */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Current APR Ranges</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {aprRanges.map((range, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm">{range.creditScore}</span>
                          <Badge variant="secondary" className={range.color}>
                            {range.apr}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">
                      * Rates are estimates and subject to change based on creditworthiness and loan
                      terms.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Finance With Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <feature.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Approval Form Section */}
      {showPreApprovalForm && (
        <section id="preapproval-form" className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheck className="h-6 w-6 text-primary" />
                    Pre-Approval Application
                  </CardTitle>
                  <CardDescription>
                    Complete this form to get pre-approved. Takes less than 5 minutes and won't
                    affect your credit score.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePreApprovalSubmit(handlePreApproval)} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Personal Information</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" {...registerPreApproval('firstName')} />
                          {preApprovalErrors.firstName && (
                            <p className="text-sm text-destructive">
                              {preApprovalErrors.firstName.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" {...registerPreApproval('lastName')} />
                          {preApprovalErrors.lastName && (
                            <p className="text-sm text-destructive">
                              {preApprovalErrors.lastName.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input id="email" type="email" {...registerPreApproval('email')} />
                          {preApprovalErrors.email && (
                            <p className="text-sm text-destructive">
                              {preApprovalErrors.email.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input id="phone" type="tel" {...registerPreApproval('phone')} />
                          {preApprovalErrors.phone && (
                            <p className="text-sm text-destructive">
                              {preApprovalErrors.phone.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Employment & Income */}
                    <div className="space-y-4 pt-6 border-t">
                      <h3 className="font-semibold">Employment & Income</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="employmentStatus">Employment Status *</Label>
                          <Select
                            value={employmentStatus}
                            onValueChange={(value) =>
                              setPreApprovalValue('employmentStatus', value as any)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="employed">Employed</SelectItem>
                              <SelectItem value="self-employed">Self-Employed</SelectItem>
                              <SelectItem value="retired">Retired</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="annualIncome">Annual Income *</Label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                              $
                            </span>
                            <Input
                              id="annualIncome"
                              type="number"
                              className="pl-7"
                              placeholder="75000"
                              {...registerPreApproval('annualIncome')}
                            />
                          </div>
                          {preApprovalErrors.annualIncome && (
                            <p className="text-sm text-destructive">
                              {preApprovalErrors.annualIncome.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ssn">Last 4 Digits of SSN *</Label>
                        <Input
                          id="ssn"
                          type="text"
                          maxLength={4}
                          placeholder="1234"
                          {...registerPreApproval('ssn')}
                        />
                        {preApprovalErrors.ssn && (
                          <p className="text-sm text-destructive">
                            {preApprovalErrors.ssn.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <strong>Note:</strong> This is a soft credit inquiry that won't affect your
                        credit score. By submitting this form, you agree to our terms and privacy
                        policy.
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowPreApprovalForm(false)}
                        disabled={isSubmittingPreApproval}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={isSubmittingPreApproval}
                      >
                        {isSubmittingPreApproval ? 'Submitting...' : 'Submit Application'}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <CreditCard className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Get Pre-Approved?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Check your rate in minutes without impacting your credit score. No obligation required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="flex-1 sm:flex-initial" onClick={handleGetPreApproved}>
                Get Pre-Approved
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="flex-1 sm:flex-initial" onClick={() => navigate('/inventory')}>
                View Inventory
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

