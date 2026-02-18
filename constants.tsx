
import { Product } from './types';

export const COLORS = {
  primary: '#003366',
  secondary: '#FFD700',
  accent: '#FFFFFF',
  error: '#FF6B6B',
  success: '#51CF66',
};

export const MOCK_PRODUCTS: Product[] = [
  // LIVESTOCK
  {
    id: '1', sku: 'LIV-001', name: 'Electric Blue Ram', category: 'Livestock',
    price: 450, weight: 0.1, stock: 25, featured: true, imageURL: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&q=80&w=400',
    description: 'Vibrant dwarf cichlid, perfect for community tanks. Quarantined for 14 days.'
  },
  {
    id: '2', sku: 'LIV-002', name: 'Red Fancy Guppy Pair', category: 'Livestock',
    price: 250, weight: 0.1, stock: 40, featured: false, imageURL: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=400',
    description: 'High-quality breeding pair with flowing red tails. Easy to care for.'
  },
  {
    id: '3', sku: 'LIV-003', name: 'Neon Tetra (Set of 10)', category: 'Livestock',
    price: 600, weight: 0.2, stock: 100, featured: true, imageURL: 'https://images.unsplash.com/photo-1544436429-177cd3236fd5?auto=format&fit=crop&q=80&w=400',
    description: 'Classic schooling fish with iconic blue and red stripes. Ideal for planted tanks.'
  },
  {
    id: '4', sku: 'LIV-004', name: 'Cherry Shrimp (Grade A)', category: 'Livestock',
    price: 80, weight: 0.05, stock: 150, featured: false, imageURL: 'https://images.unsplash.com/photo-1509914398892-963f53ebe911?auto=format&fit=crop&q=80&w=400',
    description: 'Excellent algae eaters and very peaceful. Vibrant red color.'
  },
  {
    id: '5', sku: 'LIV-005', name: 'Siamese Fighting Fish (Halfmoon)', category: 'Livestock',
    price: 850, weight: 0.1, stock: 10, featured: true, imageURL: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&q=80&w=400',
    description: 'Premium show-grade Betta with spectacular finnage and deep blue hues.'
  },
  {
    id: 'LIV-006', sku: 'LIV-006', name: 'Angelfish (Marble)', category: 'Livestock',
    price: 350, weight: 0.2, stock: 15, featured: false, imageURL: 'https://images.unsplash.com/photo-1544436429-177cd3236fd5?auto=format&fit=crop&q=80&w=400',
    description: 'Beautiful marble patterned angelfish for larger tanks.'
  },

  // PLANTS
  {
    id: '6', sku: 'PLN-001', name: 'Anubias Nana Petite', category: 'Plants',
    price: 350, weight: 0.05, stock: 50, featured: true, imageURL: 'https://images.unsplash.com/photo-1508500387557-5e6f3134d13f?auto=format&fit=crop&q=80&w=400',
    description: 'Small, hardy slow-growing plant for rocks or wood. Very low maintenance.'
  },
  {
    id: '7', sku: 'PLN-002', name: 'Java Moss (5x5cm)', category: 'Plants',
    price: 150, weight: 0.05, stock: 80, featured: false, imageURL: 'https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc7?auto=format&fit=crop&q=80&w=400',
    description: 'Essential for shrimp tanks and fry cover. Attaches easily.'
  },
  {
    id: '8', sku: 'PLN-003', name: 'Amazon Sword XL', category: 'Plants',
    price: 400, weight: 0.2, stock: 30, featured: false, imageURL: 'https://images.unsplash.com/photo-1520302630591-fd1c66ed11a8?auto=format&fit=crop&q=80&w=400',
    description: 'Stunning background plant with large green leaves. Needs root tabs.'
  },
  {
    id: '9', sku: 'PLN-004', name: 'Monte Carlo Mat', category: 'Plants',
    price: 280, weight: 0.1, stock: 45, featured: true, imageURL: 'https://images.unsplash.com/photo-1501004318641-729e8e3986ff?auto=format&fit=crop&q=80&w=400',
    description: 'Best carpeting plant for high-tech scapes. Creates a lush green carpet.'
  },

  // EQUIPMENT
  {
    id: '10', sku: 'EQP-001', name: 'MVS Pro Canister Filter', category: 'Equipment',
    price: 5500, weight: 4.5, stock: 12, featured: true, imageURL: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=400',
    description: 'Ultra-silent filtration for 100-300L tanks. High flow rate.'
  },
  {
    id: '11', sku: 'EQP-002', name: 'CO2 Regulator with Solenoid', category: 'Equipment',
    price: 3200, weight: 1.2, stock: 8, featured: false, imageURL: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400',
    description: 'Precision CO2 control for planted aquariums. Industry grade.'
  },
  {
    id: '12', sku: 'EQP-003', name: 'WRGB LED Light (60cm)', category: 'Equipment',
    price: 4800, weight: 1.5, stock: 15, featured: true, imageURL: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400',
    description: 'App-controlled lighting for vivid colors. 16M colors.'
  },
  {
    id: '13', sku: 'EQP-004', name: 'Stainless Steel Tool Kit', category: 'Equipment',
    price: 1200, weight: 0.5, stock: 20, featured: false, imageURL: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
    description: '5-piece aquascaping set in velvet pouch. Medical grade steel.'
  },
  {
    id: 'EQP-005', sku: 'EQP-005', name: 'Surface Skimmer', category: 'Equipment',
    price: 950, weight: 0.4, stock: 25, featured: false, imageURL: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=400',
    description: 'Removes oily surface film and improves oxygenation.'
  },

  // SUBSTRATE & ACCESSORIES
  {
    id: '14', sku: 'SUB-001', name: 'Premium Black Sand 5kg', category: 'Substrate',
    price: 750, weight: 5, stock: 40, featured: false, imageURL: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400',
    description: 'Inert black sand, perfect for bottom dwellers like Corydoras.'
  },
  {
    id: '15', sku: 'SUB-002', name: 'Aquasoil Nutrient Rich 9L', category: 'Substrate',
    price: 2400, weight: 9, stock: 25, featured: true, imageURL: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=400',
    description: 'The ultimate substrate for heavy root feeders. Lowers pH naturally.'
  },
  {
    id: '16', sku: 'ACC-001', name: 'Floating Magnetic Scraper', category: 'Accessories',
    price: 450, weight: 0.3, stock: 60, featured: false, imageURL: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=400',
    description: 'Easy glass cleaning without getting hands wet. Strong magnets.'
  },
  {
    id: '17', sku: 'ACC-002', name: 'Automatic Fish Feeder', category: 'Accessories',
    price: 1450, weight: 0.4, stock: 30, featured: false, imageURL: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=400',
    description: 'Digital timer for feeding while on vacation. Adjustable portion size.'
  },
  {
    id: '18', sku: 'ACC-003', name: 'Anti-Chlorine Conditioner', category: 'Accessories',
    price: 350, weight: 0.5, stock: 100, featured: false, imageURL: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=400',
    description: 'Makes tap water safe instantly. 500ml bottle. Treats 2500L.'
  }
];

export const CATEGORIES = ['All', 'Livestock', 'Plants', 'Equipment', 'Substrate', 'Accessories'];

export const SHIPPING_RATE_PER_KG = 80;
