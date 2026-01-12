import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

// Sample vehicle data
const sampleVehicles = [
  {
    make: 'Toyota',
    model: 'Camry',
    year: 2022,
    trim: 'XLE',
    price: 28999,
    mileage: 15420,
    exteriorColor: 'Silver',
    interiorColor: 'Black',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: 'FWD',
    drivetrain: 'Front-Wheel Drive',
    bodyType: 'Sedan',
    bodyStyle: 'Sedan',
    engine: '2.5L 4-Cylinder',
    vin: 'JTDS4RCE4NJ123456',
    stockNumber: 'TC2022001',
    mpgCity: 28,
    mpgHighway: 39,
    description: 'Clean, low-mileage 2022 Toyota Camry XLE. Features premium sound system, leather seats, and advanced safety features. Single owner, well maintained.',
    features: [
      'Leather Seats',
      'Sunroof',
      'Backup Camera',
      'Bluetooth',
      'Navigation',
      'Heated Seats',
      'Apple CarPlay',
      'Lane Departure Warning',
      'Adaptive Cruise Control'
    ],
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: true,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Honda',
    model: 'CR-V',
    year: 2023,
    trim: 'EX-L',
    price: 32499,
    mileage: 8200,
    exteriorColor: 'Blue',
    interiorColor: 'Gray',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: 'AWD',
    drivetrain: 'All-Wheel Drive',
    bodyType: 'SUV',
    bodyStyle: 'SUV',
    engine: '1.5L Turbo',
    vin: 'JHLRWG8H5PC123456',
    stockNumber: 'HC2023001',
    mpgCity: 27,
    mpgHighway: 32,
    description: 'Like-new 2023 Honda CR-V EX-L with all-wheel drive. Perfect for families, spacious interior, excellent fuel economy.',
    features: [
      'All-Wheel Drive',
      'Leather Interior',
      'Panoramic Sunroof',
      'Power Liftgate',
      'Blind Spot Monitoring',
      'Remote Start',
      'Honda Sensing Suite',
      'Wireless Charging'
    ],
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: true,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Ford',
    model: 'F-150',
    year: 2021,
    trim: 'Lariat',
    price: 45999,
    mileage: 28000,
    exteriorColor: 'Black',
    interiorColor: 'Tan',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: '4WD',
    drivetrain: 'Four-Wheel Drive',
    bodyType: 'Truck',
    bodyStyle: 'Pickup Truck',
    engine: '3.5L EcoBoost V6',
    vin: 'FTFW1ET52MFA12345',
    stockNumber: 'FF2021001',
    mpgCity: 19,
    mpgHighway: 24,
    description: 'Powerful 2021 Ford F-150 Lariat with EcoBoost engine. Perfect for work or play. Towing package included.',
    features: [
      '4WD',
      'Crew Cab',
      'Leather Seats',
      'Navigation',
      'Towing Package',
      'Bed Liner',
      'Running Boards',
      'FordPass Connect',
      'Pro Trailer Backup Assist'
    ],
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800',
      'https://images.unsplash.com/photo-1625231334544-ca430561ac85?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: false,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    trim: 'Long Range',
    price: 46990,
    mileage: 5200,
    exteriorColor: 'White',
    interiorColor: 'White',
    transmission: 'Automatic',
    fuelType: 'Electric',
    driveType: 'AWD',
    drivetrain: 'Dual Motor All-Wheel Drive',
    bodyType: 'Sedan',
    bodyStyle: 'Sedan',
    engine: 'Electric Dual Motor',
    vin: 'LRWXB2B12PC123456',
    stockNumber: 'TM2023001',
    mpgCity: 0,
    mpgHighway: 0,
    description: 'Nearly new 2023 Tesla Model 3 Long Range. Autopilot enabled, over 350 miles of range. Premium interior, glass roof.',
    features: [
      'Autopilot',
      'Premium Audio',
      'Glass Roof',
      'Over-the-Air Updates',
      'Supercharger Access',
      '358 Mile Range',
      'Premium Interior',
      '0-60 in 4.2s'
    ],
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: true,
    location: 'Phoenix, AZ'
  },
  {
    make: 'BMW',
    model: 'X5',
    year: 2022,
    trim: 'xDrive40i',
    price: 58900,
    mileage: 12000,
    exteriorColor: 'Gray',
    interiorColor: 'Black',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: 'AWD',
    drivetrain: 'All-Wheel Drive',
    bodyType: 'SUV',
    bodyStyle: 'SUV',
    engine: '3.0L Turbo I6',
    vin: 'WBAJJ0C05NCW12345',
    stockNumber: 'BX2022001',
    mpgCity: 21,
    mpgHighway: 26,
    description: 'Luxury 2022 BMW X5 with premium features. Spacious interior, powerful engine, and BMW\'s latest technology.',
    features: [
      'Premium Package',
      'Panoramic Moonroof',
      'Harman Kardon Audio',
      'Wireless Charging',
      'Heated Steering Wheel',
      'Ventilated Seats',
      'Parking Assist',
      'Head-Up Display'
    ],
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
      'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: true,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Mazda',
    model: 'CX-5',
    year: 2023,
    trim: 'Touring',
    price: 29900,
    mileage: 6500,
    exteriorColor: 'Red',
    interiorColor: 'Black',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: 'AWD',
    drivetrain: 'All-Wheel Drive',
    bodyType: 'SUV',
    bodyStyle: 'SUV',
    engine: '2.5L 4-Cylinder',
    vin: 'JM3KFBDM5N0123456',
    stockNumber: 'MC2023001',
    mpgCity: 25,
    mpgHighway: 31,
    description: 'Sporty 2023 Mazda CX-5 with excellent handling and fuel economy. Premium interior, modern technology.',
    features: [
      'All-Wheel Drive',
      'Apple CarPlay',
      'Android Auto',
      'Blind Spot Monitoring',
      'Rear Cross Traffic Alert',
      'Power Driver Seat',
      'Dual-Zone Climate',
      'LED Headlights'
    ],
    images: [
      'https://images.unsplash.com/photo-1617654112368-307921291f42?w=800',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: false,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Chevrolet',
    model: 'Silverado',
    year: 2022,
    trim: 'LTZ',
    price: 48500,
    mileage: 18000,
    exteriorColor: 'White',
    interiorColor: 'Black',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: '4WD',
    drivetrain: 'Four-Wheel Drive',
    bodyType: 'Truck',
    bodyStyle: 'Pickup Truck',
    engine: '5.3L V8',
    vin: 'GCUYEED42NF123456',
    stockNumber: 'CS2022001',
    mpgCity: 16,
    mpgHighway: 20,
    description: 'Heavy-duty 2022 Chevrolet Silverado 1500 LTZ. Great for towing, work, or daily driving. Well-equipped.',
    features: [
      '4WD',
      'Crew Cab',
      'Leather Interior',
      'Bose Audio',
      'Towing Package',
      'Spray-In Bedliner',
      'Trailering Camera',
      'Wireless CarPlay'
    ],
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800',
      'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800',
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: false,
    location: 'Phoenix, AZ'
  },
  {
    make: 'Audi',
    model: 'Q5',
    year: 2023,
    trim: 'Premium Plus',
    price: 49900,
    mileage: 4800,
    exteriorColor: 'Black',
    interiorColor: 'Beige',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    driveType: 'AWD',
    drivetrain: 'Quattro All-Wheel Drive',
    bodyType: 'SUV',
    bodyStyle: 'SUV',
    engine: '2.0L Turbo',
    vin: 'WA1BNAFY1P2123456',
    stockNumber: 'AQ2023001',
    mpgCity: 22,
    mpgHighway: 28,
    description: 'Luxury 2023 Audi Q5 with Quattro AWD. Premium interior, advanced tech, and Audi\'s legendary build quality.',
    features: [
      'Quattro AWD',
      'Virtual Cockpit',
      'Bang & Olufsen Audio',
      'Panoramic Sunroof',
      'Heated/Cooled Seats',
      'MMI Navigation',
      'Wireless Charging',
      'Driver Assistance Package'
    ],
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800'
    ],
    status: 'available',
    condition: 'Used',
    featured: true,
    location: 'Phoenix, AZ'
  }
];

// Function to seed vehicles
export const seedVehicles = async () => {
  const vehiclesRef = collection(db, 'vehicles');
  const now = Timestamp.now();
  
  let count = 0;
  
  for (const vehicle of sampleVehicles) {
    try {
      const vehicleWithTimestamp = {
        ...vehicle,
        createdAt: now,
        updatedAt: now,
      };
      
      await addDoc(vehiclesRef, vehicleWithTimestamp);
      count++;
      console.log(`✅ Added: ${vehicle.year} ${vehicle.make} ${vehicle.model}`);
    } catch (error) {
      console.error(`❌ Failed to add ${vehicle.make} ${vehicle.model}:`, error);
    }
  }
  
  console.log(`\n🎉 Successfully added ${count} out of ${sampleVehicles.length} vehicles!`);
  return count;
};

// Export individual vehicles if needed
export { sampleVehicles };

