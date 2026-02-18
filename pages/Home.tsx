
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Waves, ShieldCheck, Truck, Clock, Instagram, Youtube, RefreshCcw } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { subscribeToCollection } from '../services/firebase';

interface HomeProps {
  onAddToCart: (p: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const [liveProducts, setLiveProducts] = useState<Product[]>([]);

  useEffect(() => {
    const unsub = subscribeToCollection('products', (data) => {
      const merged = [...data, ...MOCK_PRODUCTS.filter(m => !data.find(d => d.sku === m.sku))];
      setLiveProducts(merged);
    });
    return () => unsub();
  }, []);

  const featured = liveProducts.filter(p => p.featured).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold font-poppins leading-tight animate-in slide-in-from-left duration-700">
              Breathe <span className="text-[#FFD700]">Life</span> Into Your Space.
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light font-roboto animate-in slide-in-from-left delay-200 duration-700">
              Premium fish, exotic plants, and expert equipment delivered from Tirupati to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4 pt-6 animate-in slide-in-from-left delay-400 duration-700">
              <Link to="/shop" className="bg-[#FFD700] text-[#003366] px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl flex items-center space-x-2">
                <span>Explore Shop</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/about" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white hover:text-[#003366] transition-all shadow-lg">
                Our Story
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <Waves className="w-8 h-8" />
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white dark:bg-[#0f172a] py-12 border-b border-gray-100 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-[#003366] dark:text-blue-400 rounded-2xl"><Truck className="w-8 h-8" /></div>
            <h4 className="font-bold dark:text-slate-100">Safe Shipping</h4>
            <p className="text-sm text-gray-500 dark:text-slate-400">Expert live-arrival packing</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 text-[#FFD700] rounded-2xl"><ShieldCheck className="w-8 h-8" /></div>
            <h4 className="font-bold dark:text-slate-100">Guaranteed Healthy</h4>
            <p className="text-sm text-gray-500 dark:text-slate-400">Quarantined livestock only</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-2xl"><Clock className="w-8 h-8" /></div>
            <h4 className="font-bold dark:text-slate-100">Monday Dispatch</h4>
            <p className="text-sm text-gray-500 dark:text-slate-400">Fresh weekly shipments</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-2xl"><Waves className="w-8 h-8" /></div>
            <h4 className="font-bold dark:text-slate-100">Water Experts</h4>
            <p className="text-sm text-gray-500 dark:text-slate-400">Free advice from @mvs_aqua</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#FFD700] font-black uppercase tracking-[0.3em] text-sm">Our Favorites</span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 dark:bg-green-900/20 rounded-full">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[8px] font-black text-green-600 dark:text-green-400 uppercase tracking-widest">Live Sync</span>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-[#003366] dark:text-[#FFD700]">Best Sellers This Week</h2>
          </div>
          <Link to="/shop" className="text-[#003366] dark:text-slate-400 font-bold flex items-center space-x-2 group hover:text-blue-700 dark:hover:text-[#FFD700] transition-colors">
            <span>View All Collections</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.length > 0 ? featured.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          )) : (
            <div className="col-span-full py-20 text-center">
              <RefreshCcw className="w-10 h-10 text-gray-200 dark:text-slate-700 animate-spin mx-auto mb-4" />
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Live Marketplace...</p>
            </div>
          )}
        </div>
      </section>

      {/* Promo Section */}
      <section className="py-24 bg-[#003366] dark:bg-[#020617] relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
          <Waves className="w-full h-full text-white" />
        </div>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-white relative z-10">
          <div className="max-w-xl space-y-6 mb-12 md:mb-0">
            <h2 className="text-4xl font-bold font-poppins">Join Our Community</h2>
            <p className="text-lg text-blue-100 dark:text-slate-400 font-light">
              Follow <span className="font-bold text-[#FFD700]">@mvs_aqua</span> on Instagram and YouTube for unboxing videos, aquascaping tutorials, and exclusive live sessions with our experts.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://instagram.com/mvs_aqua" target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-slate-800 text-[#003366] dark:text-[#FFD700] px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-3">
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
              <a href="https://youtube.com/@mvs_aqua" target="_blank" rel="noopener noreferrer" className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-3">
                <Youtube className="w-5 h-5" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
             <img src="https://images.unsplash.com/photo-1544436429-177cd3236fd5?auto=format&fit=crop&q=80&w=800" alt="Aquarium" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
