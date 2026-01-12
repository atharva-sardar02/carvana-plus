export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  trim?: string;
  price: number;
  mileage: number;
  exteriorColor: string;
  interiorColor: string;
  transmission: 'Automatic' | 'Manual' | 'CVT';
  fuelType: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid' | 'Plug-in Hybrid';
  driveType: 'FWD' | 'RWD' | 'AWD' | '4WD';
  drivetrain?: string; // Alias for driveType as string
  bodyType: 'Sedan' | 'SUV' | 'Truck' | 'Coupe' | 'Convertible' | 'Wagon' | 'Van' | 'Hatchback';
  bodyStyle?: string; // Alias for bodyType as string
  engine: string;
  vin: string;
  stockNumber: string;
  mpgCity?: number;
  mpgHighway?: number;
  description: string;
  features: string[];
  images: string[];
  status: 'available' | 'sold' | 'pending';
  condition?: 'new' | 'used' | 'certified';
  featured?: boolean;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleFormData extends Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'> {
  id?: string;
}

export interface VehicleFilters {
  searchQuery?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  maxMileage?: number;
  bodyType?: Vehicle['bodyType'];
  make?: string;
  transmission?: Vehicle['transmission'];
  fuelType?: Vehicle['fuelType'];
  driveType?: Vehicle['driveType'];
}

export type VehicleSortOption = 
  | 'price-asc' 
  | 'price-desc' 
  | 'year-asc' 
  | 'year-desc' 
  | 'mileage-asc' 
  | 'mileage-desc' 
  | 'newest';

