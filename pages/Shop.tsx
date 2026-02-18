
import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, Filter, X, RefreshCcw } from 'lucide-react';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { subscribeToCollection } from '../services/firebase';

interface ShopProps {
  onAddToCart: (p: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [liveProducts, setLiveProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeToCollection('products', (data) => {
      // Merge live data with mock data, filtering out mocks that match live SKUs
      const merged = [...data, ...MOCK_PRODUCTS.filter(m => !data.find(d => d.sku === m.sku))];
      setLiveProducts(merged);
    });
    return () => unsub();
  }, []);

  const filteredProducts = useMemo(() => {
    return liveProducts.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0; // Default uses the order from merge (Live first, then Mocks)
    });
  }, [selectedCategory, searchQuery, sortBy, liveProducts]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0f172a] transition-colors">
      <div className="bg-[#003366] dark:bg-[#020617] text-white pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black font-poppins tracking-tight uppercase">Marketplace</h1>
              <div className="flex items-center gap-2 text-blue-200 dark:text-[#FFD700] text-[10px] font-black uppercase tracking-widest mt-1">
                <RefreshCcw className="w-3 h-3 animate-spin" />
                <span>Global Inventory Active</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-blue-200">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400"></div> 14-Day Quarantine</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> Safe Arrival</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 pb-20">
        <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-3 mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[280px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search livestock, filters or scaping tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 dark:bg-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none border-none font-bold dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-slate-800 text-[#003366] dark:text-[#FFD700] font-black text-xs uppercase rounded-xl border border-gray-100 dark:border-slate-700"
            >
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <div className="flex items-center space-x-2 bg-gray-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-gray-100 dark:border-slate-700">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-[10px] font-black text-[#003366] dark:text-[#FFD700] uppercase tracking-widest focus:outline-none cursor-pointer border-none"
              >
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`
            fixed inset-0 z-[60] lg:static lg:z-auto bg-black/50 lg:bg-transparent lg:block transition-all duration-300
            ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'}
          `}>
            <div className={`
              bg-white dark:bg-[#1e293b] w-72 h-full lg:h-auto lg:w-64 p-8 overflow-y-auto lg:rounded-[32px] lg:shadow-sm lg:border lg:border-gray-100 lg:dark:border-slate-800 sticky top-24 transition-transform duration-300
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
              <div className="flex items-center justify-between mb-8 lg:hidden">
                <h3 className="font-black text-[#003366] dark:text-[#FFD700] uppercase tracking-wider">Browse</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="dark:text-white"><X className="w-6 h-6" /></button>
              </div>

              <h3 className="font-black text-[#003366]/40 dark:text-slate-500 uppercase tracking-[0.3em] text-[10px] mb-6">Departments</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setIsSidebarOpen(false); }}
                    className={`w-full text-left px-5 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                      selectedCategory === cat 
                      ? 'bg-[#003366] dark:bg-blue-600 text-white shadow-xl shadow-blue-900/10' 
                      : 'text-gray-400 dark:text-slate-500 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Search className="w-12 h-12 text-gray-200 dark:text-slate-800 mb-4" />
                <h3 className="text-xl font-bold text-[#003366] dark:text-[#FFD700]">No matches found</h3>
                <p className="text-gray-400 mt-2">Try adjusting your search or category filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
