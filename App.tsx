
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
        
        <footer className="bg-white dark:bg-[#0f172a] border-t border-gray-100 dark:border-slate-800 py-8 px-4 mt-auto transition-colors">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-xl font-black text-[#003366] dark:text-[#FFD700] tracking-tighter transition-colors">MVS AQUA</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Premium Livestock • Tirupati</p>
              </div>
              
              <div className="flex items-center gap-6">
                <a href="https://instagram.com/mvs_aqua" target="_blank" className="text-gray-400 hover:text-pink-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://youtube.com/@mvs_aqua" target="_blank" className="text-gray-400 hover:text-red-600 transition-colors">
                  <Youtube className="w-6 h-6" />
                </a>
                <div className="w-px h-4 bg-gray-200 dark:bg-slate-700 hidden md:block"></div>
                <div className="hidden md:flex gap-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <a href="#/shop" className="hover:text-[#003366] dark:hover:text-[#FFD700]">Shipping</a>
                  <a href="#/about" className="hover:text-[#003366] dark:hover:text-[#FFD700]">Terms</a>
                  <a href="#/contact" className="hover:text-[#003366] dark:hover:text-[#FFD700]">Contact</a>
                </div>
              </div>

              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <span>© 2024</span>
                <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-slate-700"></div>
                <span>Made for enthusiasts</span>
                <Heart className="w-3 h-3 text-red-400 fill-red-400" />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
