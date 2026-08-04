export interface Product {
  id: string;
  name: string;
  brand: 'HP' | 'Dell' | 'Lenovo' | 'Asus' | 'Apple';
  category: 'gaming' | 'business' | 'ultrabook' | 'workstation' | 'budget';
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  specs: {
    processor: string;
    ram: string;
    storage: string;
    display: string;
    graphics: string;
    battery: string;
    weight: string;
    os: string;
  };
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
}

export const products: Product[] = [
  // HP Laptops
  {
    id: 'hp-spectre-x360',
    name: 'HP Spectre x360 14',
    brand: 'HP',
    category: 'ultrabook',
    price: 129999,
    originalPrice: 149999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800',
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-1355U',
      ram: '16GB DDR5',
      storage: '1TB NVMe SSD',
      display: '13.5" 3K2K OLED Touch',
      graphics: 'Intel Iris Xe',
      battery: '17 hours',
      weight: '1.36 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.8,
    reviews: 324,
    inStock: true,
    isNew: true,
    discount: 13,
  },
  {
    id: 'hp-omen-16',
    name: 'HP OMEN 16 Gaming',
    brand: 'HP',
    category: 'gaming',
    price: 159999,
    originalPrice: 179999,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
    images: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-13700HX',
      ram: '32GB DDR5',
      storage: '1TB NVMe SSD',
      display: '16.1" QHD 240Hz IPS',
      graphics: 'NVIDIA RTX 4070 8GB',
      battery: '6 hours',
      weight: '2.44 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.7,
    reviews: 189,
    inStock: true,
    isBestSeller: true,
    discount: 11,
  },
  {
    id: 'hp-pavilion-15',
    name: 'HP Pavilion 15',
    brand: 'HP',
    category: 'budget',
    price: 54999,
    originalPrice: 64999,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800',
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800',
    ],
    specs: {
      processor: 'AMD Ryzen 5 7530U',
      ram: '8GB DDR4',
      storage: '512GB NVMe SSD',
      display: '15.6" FHD IPS',
      graphics: 'AMD Radeon Graphics',
      battery: '8 hours',
      weight: '1.75 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.4,
    reviews: 567,
    inStock: true,
  },

  // Dell Laptops
  {
    id: 'dell-xps-15',
    name: 'Dell XPS 15 (2024)',
    brand: 'Dell',
    category: 'ultrabook',
    price: 174999,
    originalPrice: 199999,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
    images: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-13700H',
      ram: '32GB DDR5',
      storage: '1TB NVMe SSD',
      display: '15.6" 3.5K OLED Touch',
      graphics: 'NVIDIA RTX 4060 6GB',
      battery: '13 hours',
      weight: '1.86 kg',
      os: 'Windows 11 Pro',
    },
    rating: 4.9,
    reviews: 456,
    inStock: true,
    isBestSeller: true,
    discount: 13,
  },
  {
    id: 'dell-alienware-m18',
    name: 'Alienware m18 R2',
    brand: 'Dell',
    category: 'gaming',
    price: 249999,
    originalPrice: 279999,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    ],
    specs: {
      processor: 'Intel Core i9-14900HX',
      ram: '64GB DDR5',
      storage: '2TB NVMe SSD',
      display: '18" QHD+ 165Hz',
      graphics: 'NVIDIA RTX 4090 16GB',
      battery: '4 hours',
      weight: '4.04 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.8,
    reviews: 123,
    inStock: true,
    isNew: true,
    discount: 11,
  },
  {
    id: 'dell-latitude-7440',
    name: 'Dell Latitude 7440',
    brand: 'Dell',
    category: 'business',
    price: 119999,
    originalPrice: 139999,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800',
    images: [
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-1365U vPro',
      ram: '16GB DDR5',
      storage: '512GB NVMe SSD',
      display: '14" FHD+ IPS',
      graphics: 'Intel Iris Xe',
      battery: '15 hours',
      weight: '1.53 kg',
      os: 'Windows 11 Pro',
    },
    rating: 4.6,
    reviews: 234,
    inStock: true,
  },

  // Lenovo Laptops
  {
    id: 'lenovo-thinkpad-x1',
    name: 'ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    category: 'business',
    price: 154999,
    originalPrice: 174999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-1365U vPro',
      ram: '32GB LPDDR5',
      storage: '1TB NVMe SSD',
      display: '14" 2.8K OLED',
      graphics: 'Intel Iris Xe',
      battery: '15 hours',
      weight: '1.12 kg',
      os: 'Windows 11 Pro',
    },
    rating: 4.9,
    reviews: 678,
    inStock: true,
    isBestSeller: true,
    discount: 11,
  },
  {
    id: 'lenovo-legion-pro',
    name: 'Legion Pro 7i Gen 8',
    brand: 'Lenovo',
    category: 'gaming',
    price: 219999,
    originalPrice: 249999,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
    images: [
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800',
    ],
    specs: {
      processor: 'Intel Core i9-13900HX',
      ram: '32GB DDR5',
      storage: '2TB NVMe SSD',
      display: '16" WQXGA 240Hz',
      graphics: 'NVIDIA RTX 4080 12GB',
      battery: '5 hours',
      weight: '2.72 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.8,
    reviews: 234,
    inStock: true,
    isNew: true,
    discount: 12,
  },
  {
    id: 'lenovo-yoga-9i',
    name: 'Yoga 9i Gen 8',
    brand: 'Lenovo',
    category: 'ultrabook',
    price: 139999,
    originalPrice: 159999,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    ],
    specs: {
      processor: 'Intel Core i7-1360P',
      ram: '16GB LPDDR5',
      storage: '1TB NVMe SSD',
      display: '14" 4K OLED Touch',
      graphics: 'Intel Iris Xe',
      battery: '14 hours',
      weight: '1.42 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.7,
    reviews: 345,
    inStock: true,
  },

  // Asus Laptops
  {
    id: 'asus-rog-strix',
    name: 'ROG Strix SCAR 18',
    brand: 'Asus',
    category: 'gaming',
    price: 289999,
    originalPrice: 319999,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    ],
    specs: {
      processor: 'Intel Core i9-14900HX',
      ram: '64GB DDR5',
      storage: '2TB NVMe SSD RAID',
      display: '18" QHD+ 240Hz',
      graphics: 'NVIDIA RTX 4090 16GB',
      battery: '4 hours',
      weight: '3.2 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.9,
    reviews: 156,
    inStock: true,
    isNew: true,
    discount: 9,
  },
  {
    id: 'asus-zenbook-pro',
    name: 'ZenBook Pro 16X OLED',
    brand: 'Asus',
    category: 'workstation',
    price: 199999,
    originalPrice: 229999,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800',
    images: [
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800',
    ],
    specs: {
      processor: 'Intel Core i9-13900H',
      ram: '32GB DDR5',
      storage: '1TB NVMe SSD',
      display: '16" 4K OLED Touch',
      graphics: 'NVIDIA RTX 4070 8GB',
      battery: '9 hours',
      weight: '2.4 kg',
      os: 'Windows 11 Pro',
    },
    rating: 4.7,
    reviews: 189,
    inStock: true,
    isBestSeller: true,
    discount: 13,
  },
  {
    id: 'asus-vivobook-15',
    name: 'VivoBook 15 OLED',
    brand: 'Asus',
    category: 'budget',
    price: 49999,
    originalPrice: 59999,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800',
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800',
    ],
    specs: {
      processor: 'AMD Ryzen 5 7530U',
      ram: '8GB DDR4',
      storage: '512GB NVMe SSD',
      display: '15.6" FHD OLED',
      graphics: 'AMD Radeon Graphics',
      battery: '8 hours',
      weight: '1.7 kg',
      os: 'Windows 11 Home',
    },
    rating: 4.5,
    reviews: 789,
    inStock: true,
  },

  // Apple Laptops
  {
    id: 'macbook-pro-16',
    name: 'MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'workstation',
    price: 349999,
    originalPrice: 349999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    specs: {
      processor: 'Apple M3 Max (16-core)',
      ram: '48GB Unified Memory',
      storage: '1TB SSD',
      display: '16.2" Liquid Retina XDR',
      graphics: 'Apple M3 Max (40-core GPU)',
      battery: '22 hours',
      weight: '2.14 kg',
      os: 'macOS Sonoma',
    },
    rating: 4.9,
    reviews: 567,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14" M3 Pro',
    brand: 'Apple',
    category: 'workstation',
    price: 199999,
    originalPrice: 199999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    specs: {
      processor: 'Apple M3 Pro (12-core)',
      ram: '18GB Unified Memory',
      storage: '512GB SSD',
      display: '14.2" Liquid Retina XDR',
      graphics: 'Apple M3 Pro (18-core GPU)',
      battery: '17 hours',
      weight: '1.61 kg',
      os: 'macOS Sonoma',
    },
    rating: 4.8,
    reviews: 456,
    inStock: true,
    isNew: true,
  },
  {
    id: 'macbook-air-15',
    name: 'MacBook Air 15" M3',
    brand: 'Apple',
    category: 'ultrabook',
    price: 134999,
    originalPrice: 134999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    specs: {
      processor: 'Apple M3 (8-core)',
      ram: '8GB Unified Memory',
      storage: '256GB SSD',
      display: '15.3" Liquid Retina',
      graphics: 'Apple M3 (10-core GPU)',
      battery: '18 hours',
      weight: '1.51 kg',
      os: 'macOS Sonoma',
    },
    rating: 4.7,
    reviews: 890,
    inStock: true,
  },
];

export const brands = [
  { id: 'hp', name: 'HP', logo: 'HP', color: 'brand-hp' },
  { id: 'dell', name: 'Dell', logo: 'Dell', color: 'brand-dell' },
  { id: 'lenovo', name: 'Lenovo', logo: 'Lenovo', color: 'brand-lenovo' },
  { id: 'asus', name: 'Asus', logo: 'ASUS', color: 'brand-asus' },
  { id: 'apple', name: 'Apple', logo: 'Apple', color: 'brand-apple' },
];

export const categories = [
  { id: 'gaming', name: 'Gaming Laptops', icon: '🎮' },
  { id: 'business', name: 'Business Laptops', icon: '💼' },
  { id: 'ultrabook', name: 'Ultrabooks', icon: '✨' },
  { id: 'workstation', name: 'Workstations', icon: '🖥️' },
  { id: 'budget', name: 'Budget Laptops', icon: '💰' },
];

export const getProductsByBrand = (brand: string) => 
  products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());

export const getProductById = (id: string) => 
  products.find(p => p.id === id);

export const getBestSellers = () => 
  products.filter(p => p.isBestSeller);

export const getNewArrivals = () => 
  products.filter(p => p.isNew);

export const formatPrice = (price: number) => 
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
