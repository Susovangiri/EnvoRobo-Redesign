export interface ProductHighlight {
  label: string;
  value: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductSpecCategory {
  category: string;
  items: ProductSpecItem[];
}

export interface ProductReview {
  name: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: string;
  images: string[];
  ratingsCount: number;
  answeredQuestions: number;
  bestseller: boolean;
  badge?: string;
  highlights: ProductHighlight[];
  specs: ProductSpecCategory[];
  inTheBox: string;
  reviews: ProductReview[];
  status: "in-stock" | "out-of-stock" | "upcoming";
}

export const products: Product[] = [
  {
    id: "robo-x-6-pro",
    slug: "robo-x-6.0-pro",
    name: "Robo X 6.0 Pro",
    subtitle: "#1 in Fleet Management",
    description:
      "Enterprise-grade GPS tracking with advanced vibration and movement alerts. Perfect for heavy trucks, electric vehicles, logistics fleets, and car rentals.",
    price: 2499,
    originalPrice: 6999,
    discount: "67% OFF",
    images: [
      "/product/robo_x_6_pro/1.png",
      "/product/robo_x_6_pro/2.png",
      "/product/robo_x_6_pro/3.png",
    ],
    ratingsCount: 1250,
    answeredQuestions: 450,
    bestseller: true,
    badge: "Best Value",
    status: "in-stock",
    highlights: [
      { label: "Live Tracking", value: "Real-time (Every 10s)" },
      { label: "Remote Cut-off", value: "Relay Supported" },
      { label: "Alerts", value: "Anti Theft, Ignition" },
      { label: "History", value: "30 Days Playback" },
    ],
    specs: [
      {
        category: "Technical Details",
        items: [
          { label: "GPS Chipset", value: "High Sensitivity MTK Chip" },
          { label: "Position Accuracy", value: "< 5 Meters" },
          { label: "Connectivity", value: "GSM/GPRS 850/900/1800/1900MHz" },
          { label: "Antenna", value: "Internal High Gain Ceramic" },
          { label: "Operating Voltage", value: "9V - 90V DC (Supports EVs)" },
          { label: "Internal Battery", value: "150mAh Li-Po Backup" },
          { label: "Working Temp", value: "-20°C to +70°C" },
        ],
      },
    ],
    inTheBox:
      "1x Robo-X 6.0 Pro Device, Heavy-duty Wiring Harness, Engine Immobilizer Relay, Pre-installed SIM Card, Quick Installation Guide, 2x Cable Ties.",
    reviews: [
      {
        name: "Rahul S.",
        rating: 5,
        date: "May 10, 2026",
        text: "Best tracker for my truck fleet. The engine cut-off feature works flawlessly!",
        verified: true,
      },
      {
        name: "Anita K.",
        rating: 4,
        date: "May 05, 2026",
        text: "Good app interface. Installation was quick with the provided manual.",
        verified: true,
      },
    ],
  },
  {
    id: "roto-max-pro",
    slug: "roto-max-pro",
    name: "Roto Max Pro",
    subtitle: "Best for Personal Vehicles",
    description:
      "Advanced GPS tracking for modern vehicles. Real-time location, geofencing, engine cut-off, and SOS alerts in a compact, reliable design.",
    price: 2899,
    originalPrice: 7999,
    discount: "64% OFF",
    images: [
      "/product/roto_max_pro/1.png",
      "/product/roto_max_pro/2.png"
    ],
    ratingsCount: 850,
    answeredQuestions: 120,
    bestseller: false,
    badge: "Popular",
    status: "in-stock",
    highlights: [
      { label: "Live Tracking", value: "Real-time" },
      { label: "Geofencing", value: "Supported" },
      { label: "Engine Cut-off", value: "Relay Supported" },
      { label: "SOS Alert", value: "Supported" },
    ],
    specs: [
      {
        category: "Technical Details",
        items: [
          { label: "GPS Chipset", value: "Standard MTK Chip" },
          { label: "Position Accuracy", value: "< 10 Meters" },
          { label: "Connectivity", value: "GSM/GPRS" },
          { label: "Operating Voltage", value: "9V - 36V DC" },
        ],
      },
    ],
    inTheBox:
      "1x Roto Max Pro Device, Wiring Harness, Quick Installation Guide.",
    reviews: [
      {
        name: "Amit P.",
        rating: 5,
        date: "April 20, 2026",
        text: "Very reliable for my car. Easy to use.",
        verified: true,
      },
    ],
  },
  {
    id: "robo-x-6-elite",
    slug: "robo-x-6.0-elite",
    name: "Robo X 6.0 Elite",
    subtitle: "Advanced AI Fleet & Vehicle GPS Tracker",
    description:
      "The ultimate AI-powered tracking solution with real-time location monitoring, advance fuel management, ignition sensing, and anti-theft program for cars, bikes, trucks, buses, tractors, and e-rickshaws.",
    price: 1999,
    originalPrice: 5999,
    discount: "67% OFF",
    images: [
      "/product/robo_x_6_elite/1.jpg",
      "/product/robo_x_6_elite/2.png",
      "/product/robo_x_6_elite/3.png",
      "/product/robo_x_6_elite/4.jpg",
    ],
    ratingsCount: 320,
    answeredQuestions: 68,
    bestseller: false,
    badge: "New Release",
    status: "in-stock",
    highlights: [
      { label: "Live Tracking", value: "Real-time Precision GPS" },
      { label: "Fuel & Ignition", value: "Advance Fuel & Ignition Sense" },
      { label: "Vehicle Security", value: "Anti-Theft Program & SOS Alert" },
      { label: "AI Management", value: "AI Vehicle & Health Analytics" },
    ],
    specs: [
      {
        category: "Hardware & Specifications",
        items: [
          { label: "Model Number", value: "Robo-X 6.0 Elite" },
          { label: "Operating Voltage", value: "DC 9V - 90V" },
          { label: "Network Band", value: "2G / 4G Network Support" },
          { label: "SIM Card Type", value: "Nano SIM 5G / Airtel IoT" },
          { label: "Internal Battery", value: "60mAh / 3.7V Inbuilt" },
          { label: "Data Storage", value: "32MB Storage" },
          { label: "Protection Rating", value: "IP65 Weatherproof" },
        ],
      },
      {
        category: "Compatibility & Smart Features",
        items: [
          { label: "Vehicle Compatibility", value: "Car, Bike, Truck, Bus, Tractor, E-Rickshaw" },
          { label: "Smart Sensors", value: "Ignition On/Off Sense, Vibration & Tamper Alert" },
          { label: "Security", value: "Anti-Theft System, Remote Immobilizer, SOS" },
          { label: "AI & Cloud", value: "AI Vehicle Management, EnvoRobo App Integration" },
        ],
      },
    ],
    inTheBox:
      "1x Robo-X 6.0 Elite GPS Device, 1x Connection Cord Set, Inbuilt Battery (Installed), 1x Airtel IoT 5G SIM, 1x User Manual, 1x Warranty Card.",
    reviews: [
      {
        name: "Vikram R.",
        rating: 5,
        date: "May 18, 2026",
        text: "Outstanding tracker for my commercial fleet. The AI features and real-time ignition sense work brilliantly.",
        verified: true,
      },
    ],
  },
  {
    id: "roto-max-elite",
    slug: "roto-max-elite",
    name: "Roto Max Elite",
    subtitle: "Advanced Urban Commute Guardian",
    description:
      "Designed for premium personal vehicles and two-wheelers. Offers instant crash notifications, smart parking guard, and an ultra-compact stealth design that fits anywhere.",
    price: 2199,
    originalPrice: 6799,
    discount: "62% OFF",
    images: [
      "/product/roto_max_elite/1.png",
    ],
    ratingsCount: 85,
    answeredQuestions: 12,
    bestseller: false,
    badge: "New Release",
    status: "in-stock",
    highlights: [
      { label: "Parking Guard", value: "24/7 Monitoring" },
      { label: "Design", value: "Ultra-Stealth Micro Size" },
      { label: "Crash Alert", value: "Automated SOS" },
      { label: "Geofencing", value: "Dynamic Safe Zones" },
    ],
    specs: [
      {
        category: "Hardware Specifications",
        items: [
          { label: "GPS Chipset", value: "U-blox M9 High Precision" },
          { label: "Position Accuracy", value: "< 2.5 Meters" },
          { label: "Connectivity", value: "4G LTE Cat-M1/NB-IoT" },
          { label: "Operating Voltage", value: "12V - 48V DC" },
          { label: "Backup Battery", value: "500mAh Smart Backup" },
        ],
      },
      {
        category: "Security Features",
        items: [
          { label: "Engine Cut-off", value: "Wireless Relay Support" },
          { label: "Tamper Alert", value: "Instant Push Notification" },
          { label: "Immobilizer", value: "App-controlled" },
        ],
      },
    ],
    inTheBox:
      "1x Roto Max Elite Device, Wiring Harness, Quick Installation Guide.",
    reviews: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
