
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Home from './pages/Home.tsx';
import Shop from './pages/Shop.tsx';
import Cart from './pages/Cart.tsx';
import Checkout from './pages/Checkout.tsx';
import Admin from './pages/Admin.tsx';
import About from './pages/About.tsx';
import Contact from './pages/Contact.tsx';
import ProductDetail from './pages/ProductDetail.tsx';
import AIHelper from './components/AIHelper.tsx';
import { Product, CartItem } from './types.ts';
import { Instagram, Youtube, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('mvs_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('mvs_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('mvs_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mvs_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mvs_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 50) } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, Math.min(item.quantity + delta, 50));
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleRemove = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Router>
      <div className="flex flex-col min-h-screen transition-colors duration-300">
        <Navbar cartCount={cartCount} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route path="/cart" element={<Cart items={cart} onUpdateQty={handleUpdateQty} onRemove={handleRemove} />} />
            <Route path="/checkout" element={<Checkout items={cart} clearCart={clearCart} />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <AIHelper />

        <footer className="bg-white dark:bg-[#0f172a] border-t border-gray-100 dark:border-slate-800 py-12 px-4 mt-auto transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-black text-[#003366] dark:text-[#FFD700] tracking-tighter mb-4">MVS AQUA</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 max-w-sm leading-relaxed">
                  Tirupati's premier aquarium destination. We specialize in high-quality livestock, expert aquascaping, and premium equipment for the modern enthusiast.
                </p>
              </div>
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-6">Explore</h4>
                <ul className="space-y-3 text-sm font-bold text-[#003366] dark:text-slate-300">
                  <li><a href="#/shop" className="hover:text-[#FFD700] transition-colors">Marketplace</a></li>
                  <li><a href="#/about" className="hover:text-[#FFD700] transition-colors">Our Ethos</a></li>
                  <li><a href="#/contact" className="hover:text-[#FFD700] transition-colors">Support</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-6">Social Connect</h4>
                <div className="flex items-center gap-4">
                  <a href="https://instagram.com/mvs_aqua" target="_blank" className="p-3 bg-gray-50 dark:bg-slate-800 text-gray-400 hover:text-pink-600 rounded-xl transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="https://youtube.com/@mvs_aqua" target="_blank" className="p-3 bg-gray-50 dark:bg-slate-800 text-gray-400 hover:text-red-600 rounded-xl transition-all">
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <span>© 2024 MVS AQUA</span>
                <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-slate-700"></div>
                <span>Livestock • Logistics • Love</span>
                <Heart className="w-3 h-3 text-red-400 fill-red-400" />
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Safe Arrival Guaranteed From Tirupati
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
