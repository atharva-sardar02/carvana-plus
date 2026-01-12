import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createVehicle, updateVehicle, getVehicleById } from '@/lib/firestore';
import { toast } from 'react-hot-toast';

const vehicleSchema = z.object({
  make: z.string().min(1, 'Make is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  trim: z.string().optional(),
  price: z.number().min(0),
  mileage: z.number().min(0),
  exteriorColor: z.string().min(1, 'Exterior color is required'),
  interiorColor: z.string().min(1, 'Interior color is required'),
  transmission: z.enum(['Automatic', 'Manual', 'CVT']),
  fuelType: z.enum(['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid']),
  driveType: z.enum(['FWD', 'RWD', 'AWD', '4WD']),
  bodyType: z.enum(['Sedan', 'SUV', 'Truck', 'Coupe', 'Convertible', 'Wagon', 'Van', 'Hatchback']),
  engine: z.string().min(1, 'Engine is required'),
  vin: z.string().min(17, 'VIN must be 17 characters').max(17),
  stockNumber: z.string().min(1, 'Stock number is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().optional(),
  status: z.enum(['available', 'sold', 'pending']),
  condition: z.string().optional(), // Changed to string to accept any case
  featured: z.boolean().optional(),
  images: z.array(z.string()).min(1, 'At least one image URL is required'),
  features: z.array(z.string()),
});

type VehicleFormData = z.infer<typeof vehicleSchema>;

export default function VehicleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [feature, setFeature] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      status: 'available',
      condition: 'used',
      featured: false,
      images: [],
      features: [],
      transmission: 'Automatic',
      fuelType: 'Gasoline',
      driveType: 'FWD',
      bodyType: 'Sedan',
    },
  });

  const images = watch('images') || [];
  const features = watch('features') || [];
  const transmission = watch('transmission') || 'Automatic';
  const fuelType = watch('fuelType') || 'Gasoline';
  const driveType = watch('driveType') || 'FWD';
  const bodyType = watch('bodyType') || 'Sedan';
  const status = watch('status') || 'available';
  const condition = watch('condition') || 'used';

  useEffect(() => {
    if (id) {
      loadVehicle();
    }
  }, [id]);

  const loadVehicle = async () => {
    if (!id) return;

    try {
      const vehicle = await getVehicleById(id);
      if (vehicle) {
        // Normalize condition to lowercase if it exists
        const normalizedCondition = vehicle.condition ? vehicle.condition.toLowerCase() : 'used';
        
        reset({
          make: vehicle.make,
          model: vehicle.model,
          year: vehicle.year,
          trim: vehicle.trim || '',
          price: vehicle.price,
          mileage: vehicle.mileage,
          exteriorColor: vehicle.exteriorColor,
          interiorColor: vehicle.interiorColor,
          transmission: vehicle.transmission,
          fuelType: vehicle.fuelType,
          driveType: vehicle.driveType,
          bodyType: vehicle.bodyType,
          engine: vehicle.engine,
          vin: vehicle.vin,
          stockNumber: vehicle.stockNumber,
          description: vehicle.description,
          location: vehicle.location || '',
          status: vehicle.status,
          condition: normalizedCondition,
          featured: vehicle.featured || false,
          images: vehicle.images,
          features: vehicle.features,
        });
        console.log('✅ Vehicle loaded with condition:', normalizedCondition);
      }
    } catch (error) {
      console.error('Error loading vehicle:', error);
      toast.error('Failed to load vehicle');
    }
  };

  const addImage = () => {
    if (imageUrl && !images.includes(imageUrl)) {
      setValue('images', [...images, imageUrl]);
      setImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    setValue('images', images.filter((_, i) => i !== index));
  };

  const addFeature = () => {
    if (feature && !features.includes(feature)) {
      setValue('features', [...features, feature]);
      setFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setValue('features', features.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: VehicleFormData) => {
    console.log('🚀 Form submitted with data:', data);
    console.log('🔑 Vehicle ID:', id);
    
    try {
      setLoading(true);

      const vehicleData: any = {
        make: data.make,
        model: data.model,
        year: data.year,
        trim: data.trim,
        price: data.price,
        mileage: data.mileage,
        exteriorColor: data.exteriorColor,
        interiorColor: data.interiorColor,
        transmission: data.transmission,
        fuelType: data.fuelType,
        driveType: data.driveType,
        bodyType: data.bodyType,
        bodyStyle: data.bodyType, // Use bodyType for bodyStyle
        drivetrain: data.driveType, // Use driveType for drivetrain
        engine: data.engine,
        vin: data.vin,
        stockNumber: data.stockNumber,
        description: data.description,
        location: data.location || '',
        status: data.status,
        condition: data.condition,
        featured: data.featured,
        images: data.images,
        features: data.features,
      };

      console.log('📝 Prepared vehicle data:', vehicleData);

      if (id) {
        // Update existing vehicle
        console.log('🔄 Updating vehicle with ID:', id);
        await updateVehicle(id, vehicleData);
        console.log('✅ Vehicle updated successfully');
        toast.success('Vehicle updated successfully!');
      } else {
        // Create new vehicle
        console.log('➕ Creating new vehicle');
        await createVehicle(vehicleData);
        console.log('✅ Vehicle created successfully');
        toast.success('Vehicle created successfully!');
      }

      console.log('🔀 Navigating to /admin/vehicles');
      navigate('/admin/vehicles');
    } catch (error: any) {
      console.error('❌ Error saving vehicle:', error);
      console.error('❌ Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      toast.error(error.message || 'Failed to save vehicle. Please try again.');
    } finally {
      setLoading(false);
      console.log('🏁 Form submission complete');
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">{id ? 'Edit Vehicle' : 'Add New Vehicle'}</h1>

      <form 
        onSubmit={(e) => {
          console.log('📨 Form onSubmit event triggered');
          const result = handleSubmit(
            (data) => {
              console.log('✅ Validation passed, calling onSubmit');
              onSubmit(data);
            },
            (errors) => {
              console.error('❌ Validation failed with errors:', errors);
            }
          )(e);
          console.log('🔄 handleSubmit returned:', result);
        }} 
        className="space-y-6"
      >
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="make">Make *</Label>
                <Input id="make" {...register('make')} />
                {errors.make && (
                  <p className="text-sm text-destructive">{errors.make.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model *</Label>
                <Input id="model" {...register('model')} />
                {errors.model && (
                  <p className="text-sm text-destructive">{errors.model.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Year *</Label>
                <Input
                  id="year"
                  type="number"
                  {...register('year', { valueAsNumber: true })}
                />
                {errors.year && (
                  <p className="text-sm text-destructive">{errors.year.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trim">Trim</Label>
                <Input id="trim" {...register('trim')} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bodyType">Body Type *</Label>
                <Select value={bodyType} onValueChange={(value) => setValue('bodyType', value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select body type" />
                  </SelectTrigger>
                  <SelectContent>
                    {['Sedan', 'SUV', 'Truck', 'Coupe', 'Convertible', 'Wagon', 'Van', 'Hatchback'].map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.bodyType && (
                  <p className="text-sm text-destructive">{errors.bodyType.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing & Mileage */}
        <Card>
          <CardHeader>
            <CardTitle>Pricing & Mileage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price *</Label>
                <Input
                  id="price"
                  type="number"
                  {...register('price', { valueAsNumber: true })}
                />
                {errors.price && (
                  <p className="text-sm text-destructive">{errors.price.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage *</Label>
                <Input
                  id="mileage"
                  type="number"
                  {...register('mileage', { valueAsNumber: true })}
                />
                {errors.mileage && (
                  <p className="text-sm text-destructive">{errors.mileage.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Specifications */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Specifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="transmission">Transmission *</Label>
                <Select value={transmission} onValueChange={(value) => setValue('transmission', value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transmission" />
                  </SelectTrigger>
                  <SelectContent>
                    {['Automatic', 'Manual', 'CVT'].map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuelType">Fuel Type *</Label>
                <Select value={fuelType} onValueChange={(value) => setValue('fuelType', value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                  <SelectContent>
                    {['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'].map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="driveType">Drive Type *</Label>
                <Select value={driveType} onValueChange={(value) => setValue('driveType', value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select drive type" />
                  </SelectTrigger>
                  <SelectContent>
                    {['FWD', 'RWD', 'AWD', '4WD'].map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="engine">Engine *</Label>
                <Input id="engine" {...register('engine')} placeholder="e.g., 2.0L 4-Cylinder Turbo" />
                {errors.engine && (
                  <p className="text-sm text-destructive">{errors.engine.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="exteriorColor">Exterior Color *</Label>
                <Input id="exteriorColor" {...register('exteriorColor')} />
                {errors.exteriorColor && (
                  <p className="text-sm text-destructive">{errors.exteriorColor.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="interiorColor">Interior Color *</Label>
              <Input id="interiorColor" {...register('interiorColor')} />
              {errors.interiorColor && (
                <p className="text-sm text-destructive">{errors.interiorColor.message}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vin">VIN *</Label>
                <Input id="vin" {...register('vin')} maxLength={17} />
                {errors.vin && (
                  <p className="text-sm text-destructive">{errors.vin.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="stockNumber">Stock Number *</Label>
                <Input id="stockNumber" {...register('stockNumber')} />
                {errors.stockNumber && (
                  <p className="text-sm text-destructive">{errors.stockNumber.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register('location')} placeholder="City, State" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status *</Label>
                <Select value={status} onValueChange={(value) => setValue('status', value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['available', 'sold', 'pending'].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Condition</Label>
                <Select value={condition} onValueChange={(value) => setValue('condition', value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {['new', 'used', 'certified'].map((c) => (
                      <SelectItem key={c} value={c}>
                        {c.charAt(0).toUpperCase() + c.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="featured">Featured</Label>
                <div className="flex items-center space-x-2 pt-2">
                  <input
                    type="checkbox"
                    id="featured"
                    {...register('featured')}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="featured" className="font-normal">
                    Mark as featured
                  </Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <textarea
                id="description"
                {...register('description')}
                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Detailed description of the vehicle..."
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description.message}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Images */}
        <Card>
          <CardHeader>
            <CardTitle>Images</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Enter image URL"
              />
              <Button type="button" onClick={addImage}>
                Add
              </Button>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((url, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={url}
                      alt={`Vehicle ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeImage(index)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {errors.images && (
              <p className="text-sm text-destructive">{errors.images.message}</p>
            )}
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={feature}
                onChange={(e) => setFeature(e.target.value)}
                placeholder="Enter feature (e.g., Leather Seats)"
              />
              <Button type="button" onClick={addFeature}>
                Add
              </Button>
            </div>

            {features.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {features.map((f, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full"
                  >
                    <span className="text-sm">{f}</span>
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/admin/vehicles')}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={loading}
            onClick={() => {
              console.log('🖱️ Update button clicked');
              console.log('📋 Form errors:', errors);
            }}
          >
            {loading ? 'Saving...' : id ? 'Update Vehicle' : 'Create Vehicle'}
          </Button>
        </div>
      </form>
    </div>
  );
}

