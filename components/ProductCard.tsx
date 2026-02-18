
import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { Plus, Package, AlertTriangle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const isLowStock = product.stock > 0 && product.stock < 10;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-gray-50 dark:bg-slate-900">
        <img 
          src={product.imageURL} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Status Badges Overlay */}
        {isOutOfStock ? (
          <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="text-[#003366] dark:text-[#FFD700] font-black text-sm uppercase tracking-[0.2em] px-4 py-2 border-2 border-[#003366] dark:border-[#FFD700] rotate-[-5deg]">Out of Stock</span>
          </div>
        ) : isLowStock && (
           <div className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-full shadow-lg z-10 flex items-center gap-1.5 animate-pulse border border-red-400">
            <AlertTriangle className="w-3 h-3" />
            <span>Low Stock</span>
          </div>
        )}
        
        {product.featured && !isOutOfStock && (
          <span className="absolute top-3 left-3 bg-[#FFD700] text-[#003366] text-[9px] font-black uppercase px-2.5 py-1.5 rounded-lg shadow-md z-10 border border-[#003366]/10">Staff Pick</span>
        )}
      </Link>
      
      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.15em]">
            {product.category}
          </span>
          <div className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isLowStock ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-slate-400'}`}>
            <Package className="w-3.5 h-3.5" />
            <span>{product.stock} Units Left</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-[#003366] dark:text-slate-100 mb-3 line-clamp-1 group-hover:text-blue-700 dark:group-hover:text-[#FFD700] transition-colors leading-tight font-poppins">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-[#003366] dark:text-[#FFD700]">
              ₹{product.price.toLocaleString()}
            </span>
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className={`flex items-center justify-center w-11 h-11 rounded-2xl transition-all ${
              isOutOfStock 
              ? 'bg-gray-100 dark:bg-slate-800 text-gray-300 dark:text-slate-700 cursor-not-allowed' 
              : 'bg-[#003366] dark:bg-blue-600 text-white hover:bg-[#FFD700] hover:text-[#003366] hover:shadow-xl hover:shadow-blue-500/20 active:scale-90 border border-transparent'
            }`}
            title={isOutOfStock ? "Out of Stock" : "Add to Cart"}
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
