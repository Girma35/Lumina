
import { Product, User, Order } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Horizon Smart Watch',
    price: 199.99,
    description: 'A premium smart watch with heart rate monitoring, GPS, and a sleek titanium finish.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/watch/600/600',
    rating: 4.8,
    reviewsCount: 124,
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Canvas Tote Bag',
    price: 45.00,
    description: 'Durable eco-friendly canvas tote perfect for daily commutes or weekend getaways.',
    category: 'Fashion',
    image: 'https://picsum.photos/seed/bag/600/600',
    rating: 4.5,
    reviewsCount: 89,
    isNewArrival: true
  },
  {
    id: '3',
    name: 'Ultra-Quiet Keyboard',
    price: 129.50,
    description: 'Mechanical keyboard designed for quiet precision typing with customizable RGB lighting.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/keyboard/600/600',
    rating: 4.9,
    reviewsCount: 230,
    isBestSeller: true
  },
  {
    id: '4',
    name: 'Organic Cotton Tee',
    price: 32.00,
    description: 'Soft, breathable 100% organic cotton basic tee in a variety of natural colors.',
    category: 'Fashion',
    image: 'https://picsum.photos/seed/shirt/600/600',
    rating: 4.3,
    reviewsCount: 56
  },
  {
    id: '5',
    name: 'Zen Ceramic Teapot',
    price: 68.00,
    description: 'Handcrafted ceramic teapot with a minimalist aesthetic and ergonomic handle.',
    category: 'Home & Living',
    image: 'https://picsum.photos/seed/tea/600/600',
    rating: 4.7,
    reviewsCount: 42,
    isNewArrival: true
  },
  {
    id: '6',
    name: 'Noise-Cancelling Buds',
    price: 159.99,
    description: 'True wireless earbuds with active noise cancellation and 24-hour battery life.',
    category: 'Electronics',
    image: 'https://picsum.photos/seed/buds/600/600',
    rating: 4.6,
    reviewsCount: 112
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  email: 'admin@lumina.com',
  name: 'Alex Rivera',
  role: 'admin',
  avatar: 'https://picsum.photos/seed/user/100/100'
};

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    userId: 'u1',
    items: [{ ...MOCK_PRODUCTS[0], quantity: 1 }],
    total: 199.99,
    status: 'delivered',
    date: '2023-10-15',
    shippingInfo: { address: '123 Main St', city: 'Metropolis', zip: '10001' }
  },
  {
    id: 'ORD-002',
    userId: 'u1',
    items: [{ ...MOCK_PRODUCTS[1], quantity: 2 }],
    total: 90.00,
    status: 'shipped',
    date: '2023-11-01',
    shippingInfo: { address: '456 Oak Ave', city: 'Riverdale', zip: '90210' }
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Accessories'];
