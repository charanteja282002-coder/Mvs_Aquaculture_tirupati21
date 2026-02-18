
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, Clock, Plus, Minus, Share2, RefreshCcw } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { subscribeToCollection } from '../services/firebase';

interface ProductDetailProps {
  onAddToCart: (p: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [liveProducts, setLiveProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToCollection('products', (data) => {
      const merged = [...data, ...MOCK_PRODUCTS.filter(m => !data.find(d => d.sku === m.sku))];
      setLiveProducts(merged);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const product = liveProducts.find(p => p.id === id);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0f172a] flex flex-col items-center justify-center p-4">
        <RefreshCcw className="w-10 h-10 text-gray-200 dark:text-slate-800 animate-spin mb-4" />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Fetching Product Specs...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0f172a] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-[#003366] dark:text-[#FFD700] mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-blue-600 dark:text-blue-400 font-bold underline">Return to Shop</Link>
      </div>
    );
  }

  const handleUpdateQty = (delta: number) => {
    setQuantity(prev => Math.max(1, Math.min(prev + delta, 50)));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f172a] pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#003366] dark:hover:text-[#FFD700] font-bold text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm">
              <img src={product.imageURL} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 cursor-pointer hover:border-[#003366] dark:hover:border-[#FFD700] transition-all">
                  <img src={product.imageURL} alt="" className="w-full h-full object-cover opacity-50 hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-50 dark:bg-green-900/20 rounded-full border border-green-100 dark:border-green-900/30">
                  <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[8px] font-black text-green-600 dark:text-green-400 uppercase tracking-widest">Live Sync Status</span>
                </div>
              </div>
              <h1 className="text-4xl font-black text-[#003366] dark:text-[#FFD700] font-poppins mb-2">{product.name}</h1>
              <p className="text-sm text-gray-400 font-mono tracking-widest">SKU: {product.sku}</p>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-black text-[#003366] dark:text-white">₹{product.price.toLocaleString()}</span>
              <p className="text-sm text-gray-500 mt-1 uppercase font-bold tracking-widest">Unit Wt: {product.weight} kg</p>
            </div>

            <p className="text-gray-600 dark:text-slate-300 leading-relaxed mb-8 text-lg">
              {product.description} All our livestock undergoes a mandatory 14-day quarantine period to ensure the highest health standards before being shipped from our Tirupati facility.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-gray-50 dark:bg-slate-800 rounded-2xl p-1 border border-gray-100 dark:border-slate-700">
                  <button onClick={() => handleUpdateQty(-1)} className="p-3 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-colors dark:text-white"><Minus className="w-5 h-5" /></button>
                  <span className="w-12 text-center font-black text-xl text-[#003366] dark:text-[#FFD700]">{quantity}</span>
                  <button onClick={() => handleUpdateQty(1)} className="p-3 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-colors dark:text-white"><Plus className="w-5 h-5" /></button>
                </div>
                <button 
                  onClick={() => onAddToCart({ ...product, quantity } as any)}
                  disabled={product.stock === 0}
                  className="flex-1 bg-[#003366] dark:bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Tank'}</span>
                </button>
              </div>
            </div>

            {/* Policy Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 dark:border-slate-800 pt-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg"><ShieldCheck className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase leading-tight">14-Day<br/>Quarantine</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-[#003366] dark:text-blue-400 rounded-lg"><Truck className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase leading-tight">Expert Live<br/>Packing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 rounded-lg"><Clock className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase leading-tight">Monday<br/>Dispatch Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
