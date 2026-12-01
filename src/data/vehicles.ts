import heroFlagshipSuvImg from '../assets/images/hero_flagship_suv_1796128476902.jpg';
import vehicleExecutiveSedanImg from '../assets/images/vehicle_executive_sedan_1796128477628.jpg';
import vehicleExpedition4x4Img from '../assets/images/vehicle_expedition_4x4_1796128477665.jpg';
import vehicleUrbanSuvImg from '../assets/images/vehicle_urban_suv_1796128477658.jpg';
import vehiclePickupTruckImg from '../assets/images/vehicle_pickup_truck_1796128477920.jpg';
import vehicleLuxurySaloonImg from '../assets/images/vehicle_luxury_saloon_1796128476843.jpg';

export type VehicleCategoryId =
  | 'all'
  | 'suvs'
  | 'sedans'
  | 'luxury'
  | '4x4'
  | 'pickup';

export interface VehicleCategory {
  id: Exclude<VehicleCategoryId, 'all'>;
  name: string;
  tagline: string;
  image: string;
  alt: string;
}

export interface SampleVehicle {
  id: string;
  name: string;
  model: string;
  year: number;
  category: Exclude<VehicleCategoryId, 'all'>;
  categoryLabel: string;
  priceDisplay: string;
  description: string;
  image: string;
  alt: string;
  specs: {
    bodyStyle: string;
    drivetrain: string;
    transmission: string;
    fuelType: string;
    seating: string;
    exterior: string;
  };
  highlights: string[];
}

export const BUSINESS_INFO = {
  name: 'NOTA MOTORS',
  phoneDisplay: '0948493030',
  phoneHref: 'tel:0948493030',
  whatsappHref: 'https://wa.me/251948493030',
  market: 'Ethiopia',
};

export const HERO_MEDIA = {
  image: heroFlagshipSuvImg,
  alt: 'Metallic silver flagship luxury SUV displayed inside a bright architectural glass showroom',
};

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    id: 'suvs',
    name: 'SUVs',
    tagline: 'Versatile comfort for city and highway travel',
    image: vehicleUrbanSuvImg,
    alt: 'Glacier silver modern compact luxury SUV in a sunlit showroom',
  },
  {
    id: 'sedans',
    name: 'Sedans',
    tagline: 'Refined daily driving with poised road manners',
    image: vehicleExecutiveSedanImg,
    alt: 'Pearl white executive sedan parked outside modern glass architecture',
  },
  {
    id: 'luxury',
    name: 'Luxury Cars',
    tagline: 'Flagship craftsmanship and executive presence',
    image: vehicleLuxurySaloonImg,
    alt: 'Deep navy blue luxury performance saloon in a bright gallery showroom',
  },
  {
    id: '4x4',
    name: '4x4 Vehicles',
    tagline: 'Commanding capability across demanding terrain',
    image: vehicleExpedition4x4Img,
    alt: 'Deep navy 4x4 expedition vehicle on dark stone courtyard',
  },
  {
    id: 'pickup',
    name: 'Pickup Trucks',
    tagline: 'Dependable utility engineered for heavy work',
    image: vehiclePickupTruckImg,
    alt: 'Silver-grey modern double-cab 4x4 pickup truck on concrete plaza',
  },
];

export const SAMPLE_VEHICLES: SampleVehicle[] = [
  {
    id: 'sample-grand-suv',
    name: 'Flagship Grand Touring SUV',
    model: '3-Row Executive Edition (Sample Showcase)',
    year: 2025,
    category: 'suvs',
    categoryLabel: 'SUVs',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Spacious three-row SUV showcase pairing smooth highway refinement, panoramic cabin light, and all-weather confidence.',
    image: heroFlagshipSuvImg,
    alt: 'Metallic silver Flagship Grand Touring SUV in bright showroom',
    specs: {
      bodyStyle: 'Full-Size SUV',
      drivetrain: 'All-Wheel Drive',
      transmission: 'Automatic',
      fuelType: 'Petrol / Hybrid Options',
      seating: '7 Passengers',
      exterior: 'Metallic Silver',
    },
    highlights: [
      'Sample showcase model — contact NOTA MOTORS to confirm current stock and trim availability',
      'Adaptive suspension tuned for composed urban and highway ride quality',
      'Full leather interior architecture with digital driver instrumentation',
    ],
  },
  {
    id: 'sample-executive-sedan',
    name: 'Executive Touring Sedan',
    model: 'Long-Wheelbase Saloon (Sample Showcase)',
    year: 2025,
    category: 'sedans',
    categoryLabel: 'Sedans',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Clean architectural proportions, quiet cabin acoustics, and balanced handling tailored for executive commuting.',
    image: vehicleExecutiveSedanImg,
    alt: 'Pearl white Executive Touring Sedan in front of glass building',
    specs: {
      bodyStyle: '4-Door Sedan',
      drivetrain: 'All-Wheel Drive',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 Passengers',
      exterior: 'Pearl White',
    },
    highlights: [
      'Sample showcase model — request availability and verified pricing directly',
      'Acoustic laminated glass for serene city and intercity cruising',
      'Matrix LED headlamps and precision alloy wheel package',
    ],
  },
  {
    id: 'sample-expedition-4x4',
    name: 'All-Terrain Expedition 4x4',
    model: 'Utility Overland Spec (Sample Showcase)',
    year: 2024,
    category: '4x4',
    categoryLabel: '4x4 Vehicles',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Purpose-built four-wheel-drive platform engineered for high ground clearance, rugged durability, and confident long-distance travel.',
    image: vehicleExpedition4x4Img,
    alt: 'Deep navy All-Terrain Expedition 4x4 parked outdoors',
    specs: {
      bodyStyle: '4x4 Off-Road SUV',
      drivetrain: 'Permanent 4x4',
      transmission: 'Automatic w/ Low Range',
      fuelType: 'Diesel / Petrol Options',
      seating: '5 Passengers',
      exterior: 'Deep Navy Metallic',
    },
    highlights: [
      'Sample showcase model — inquire for verified availability in Ethiopia',
      'Reinforced roof carrier architecture and heavy-duty all-terrain tires',
      'Terrain management drive modes with hill-descent control',
    ],
  },
  {
    id: 'sample-urban-crossover',
    name: 'Compact Luxury Crossover',
    model: 'Urban Touring Trim (Sample Showcase)',
    year: 2025,
    category: 'suvs',
    categoryLabel: 'SUVs',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Agile footprint with elevated seating visibility, refined metallic finish, and versatile everyday cargo practicality.',
    image: vehicleUrbanSuvImg,
    alt: 'Glacier silver Compact Luxury Crossover inside glass gallery',
    specs: {
      bodyStyle: 'Compact SUV',
      drivetrain: 'Front / AWD Available',
      transmission: '7-Speed Automatic',
      fuelType: 'Turbocharged Petrol',
      seating: '5 Passengers',
      exterior: 'Glacier Silver',
    },
    highlights: [
      'Sample showcase model — speak with our team for current vehicle options',
      'Balanced fuel efficiency suited for daily city navigation',
      'Split-folding rear seating with wide tailgate aperture',
    ],
  },
  {
    id: 'sample-luxury-gt',
    name: 'Grand Performance Saloon',
    model: 'Prestige Sportback (Sample Showcase)',
    year: 2025,
    category: 'luxury',
    categoryLabel: 'Luxury Cars',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Sculpted fastback silhouette combining flagship interior appointments with responsive touring dynamics.',
    image: vehicleLuxurySaloonImg,
    alt: 'Deep navy Grand Performance Saloon in modern glass dealership',
    specs: {
      bodyStyle: 'Luxury Sport Saloon',
      drivetrain: 'All-Wheel Drive',
      transmission: 'Automatic',
      fuelType: 'Electric / Hybrid Options',
      seating: '5 Passengers',
      exterior: 'Deep Navy',
    },
    highlights: [
      'Sample showcase model — contact NOTA MOTORS for bespoke sourcing inquiries',
      'Sculpted aerodynamic profile with 20-inch machined alloy wheels',
      'Driver-focused cockpit with high-contrast digital displays',
    ],
  },
  {
    id: 'sample-double-cab-pickup',
    name: 'Double-Cab 4x4 Pickup',
    model: 'Commercial & Crew Edition (Sample Showcase)',
    year: 2024,
    category: 'pickup',
    categoryLabel: 'Pickup Trucks',
    priceDisplay: 'Price Upon Inquiry',
    description:
      'Full five-seat crew cabin paired with a reinforced cargo bed and dependable four-wheel-drive traction.',
    image: vehiclePickupTruckImg,
    alt: 'Metallic silver Double-Cab 4x4 Pickup truck on clean showroom plaza',
    specs: {
      bodyStyle: 'Double-Cab Pickup',
      drivetrain: '4x4 Part-Time',
      transmission: 'Automatic / Manual Options',
      fuelType: 'Diesel / Petrol Options',
      seating: '5 Passengers',
      exterior: 'Metallic Silver-Grey',
    },
    highlights: [
      'Sample showcase model — call 0948493030 to confirm pickup truck options',
      'High-strength ladder frame chassis built for payload resilience',
      'Comfortable five-passenger cabin suited for fleet or personal use',
    ],
  },
];
