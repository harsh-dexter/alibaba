
import { Product, Inquiry, Order, Conversation } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Industrial Grade Cotton Fabric (100% Organic)',
    category: 'Textiles',
    priceRange: '$2.50 - $4.00',
    tiers: [
      { minQuantity: 500, price: 4.00 },
      { minQuantity: 2000, price: 3.20 },
      { minQuantity: 5000, price: 2.50 },
    ],
    moq: 500,
    vendorId: 'v1',
    vendorName: 'Global Tex Ltd.',
    image: 'https://images.unsplash.com/photo-1524292332623-3560fe13f28d?auto=format&fit=crop&q=80&w=800',
    description: 'Our industrial grade cotton is treated for durability and flame resistance. Perfect for workwear and heavy-duty industrial applications.',
    specs: { Material: '100% Organic Cotton', Width: '58 inches', Weight: '240 GSM', Origin: 'India' },
    stock: 15000,
    rating: 4.8,
    reviews: 124
  },
  {
    id: 'p2',
    name: 'Wholesale Wireless Earbuds Pro (Gen 2)',
    category: 'Electronics',
    priceRange: '$12.00 - $18.00',
    tiers: [
      { minQuantity: 100, price: 18.00 },
      { minQuantity: 500, price: 15.00 },
      { minQuantity: 1000, price: 12.00 },
    ],
    moq: 100,
    vendorId: 'v2',
    vendorName: 'Shenzhen Tech Innovations',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
    description: 'High-fidelity audio with active noise cancellation. The Gen 2 model features improved battery life and seamless multi-device pairing.',
    specs: { Bluetooth: '5.3', Battery: '500mAh Case', Charging: 'USB-C / Wireless', Warranty: '1 Year' },
    stock: 2500,
    rating: 4.5,
    reviews: 89
  },
  {
    id: 'p3',
    name: 'Stainless Steel Precision Mixing Valves',
    category: 'Machinery',
    priceRange: '$45.00 - $60.00',
    tiers: [
      { minQuantity: 20, price: 60.00 },
      { minQuantity: 100, price: 52.00 },
      { minQuantity: 500, price: 45.00 },
    ],
    moq: 20,
    vendorId: 'v1',
    vendorName: 'Global Tex Ltd.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800',
    description: 'Precision engineered for chemical and food processing. 304 Stainless steel construction ensures corrosion resistance.',
    specs: { Grade: 'SUS304', Pressure: 'PN16', Connection: 'Threaded', Certification: 'ISO 9001' },
    stock: 450,
    rating: 4.9,
    reviews: 42
  },
  {
    id: 'p4',
    name: 'Sustainable Bamboo Paper Straws',
    category: 'Packaging',
    priceRange: '$0.01 - $0.03',
    tiers: [
      { minQuantity: 5000, price: 0.03 },
      { minQuantity: 50000, price: 0.02 },
      { minQuantity: 500000, price: 0.01 },
    ],
    moq: 5000,
    vendorId: 'v3',
    vendorName: 'EcoPack Solutions',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800',
    description: 'Food-safe bamboo paper straws that stay firm for up to 4 hours in cold beverages. Fully compostable.',
    specs: { Length: '210mm', Diameter: '6mm', Material: 'Bamboo Pulp', Certs: 'FSC, FDA' },
    stock: 1000000,
    rating: 4.7,
    reviews: 215
  }
];

export const MOCK_INQUIRIES: Inquiry[] = [
  {
    id: 'inq1',
    productId: 'p1',
    productName: 'Industrial Grade Cotton Fabric',
    retailerId: 'r1',
    retailerName: 'City Apparel Outlets',
    vendorId: 'v1',
    message: 'We are looking for a long-term supplier for our summer uniform line. Can you provide swatches of the midnight blue variant?',
    status: 'NEGOTIATING',
    createdAt: '2023-11-01T10:00:00Z'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'TRD-8842',
    productId: 'p1',
    productName: 'Industrial Grade Cotton Fabric',
    retailerId: 'r1',
    retailerName: 'City Apparel Outlets',
    vendorId: 'v1',
    quantity: 1200,
    unitPrice: 3.50,
    totalValue: 4200,
    status: 'SHIPPED',
    orderDate: '2023-10-28',
    trackingNumber: 'UPS-7721-002'
  },
  {
    id: 'TRD-9001',
    productId: 'p2',
    productName: 'Wholesale Wireless Earbuds Pro',
    retailerId: 'r1',
    retailerName: 'City Apparel Outlets',
    vendorId: 'v2',
    quantity: 250,
    unitPrice: 16.50,
    totalValue: 4125,
    status: 'CONFIRMED',
    orderDate: '2023-11-02'
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1',
    participantId: 'r1',
    participantName: 'City Apparel Outlets',
    productId: 'p1',
    productName: 'Industrial Grade Cotton Fabric',
    lastMessage: 'The shipping cost seems a bit high, can we optimize that?',
    messages: [
      { id: 'm1', senderId: 'r1', text: 'Hi, interested in 1200 yards. What is the best price including shipping?', timestamp: 'Oct 28, 09:30' },
      { id: 'm2', senderId: 'v1', text: 'For 1200 yards, we can offer $3.65. Shipping to your zone is approx $150.', timestamp: 'Oct 28, 10:05' },
      { id: 'm3', senderId: 'r1', text: 'If we commit to 2000 yards next month, can we do $3.50 now?', timestamp: 'Oct 28, 11:20' },
      { id: 'm4', senderId: 'v1', text: 'Agreed. I will update the order price to $3.50.', timestamp: 'Oct 28, 14:15' },
    ]
  }
];
