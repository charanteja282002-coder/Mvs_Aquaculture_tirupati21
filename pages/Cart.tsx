
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { CartItem } from '../types';
import { SHIPPING_RATE_PER_KG } from '../constants';

interface CartProps {
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ items, onUpdateQty, onRemove }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalWeight = items.reduce((acc, item) => acc + (item.weight * item.quantity), 0);
  const shippingCost = Math.ceil(totalWeight) * SHIPPING_RATE_PER_KG;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center">
        <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag className="w-16 h-16 text-gray-300" />
        </div>
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Your Tank is Empty</h2>
        <p className="text-gray-500 text-lg max-w-md mb-8">It looks like you haven't added anything to your cart yet. Dive into our shop to find something beautiful!</p>
        <Link to="/shop" className="bg-[#003366] text-[#FFD700] px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#003366] mb-8">Shopping Bag</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6 group hover:shadow-md transition-shadow">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 shadow-inner">
                  <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.category}</span>
                      <h3 className="text-lg font-bold text-[#003366] truncate">{item.name}</h3>
                      <p className="text-sm text-gray-500 font-mono">SKU: {item.sku}</p>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-end justify-between mt-4">
                    <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                      <button 
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-bold text-[#003366]">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">₹{item.price} × {item.quantity}</p>
                      <p className="text-xl font-black text-[#003366]">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start gap-4">
              <Truck className="w-6 h-6 text-[#003366] mt-1" />
              <div>
                <h4 className="font-bold text-[#003366]">Shipping Information</h4>
                <p className="text-sm text-blue-800/70">Live arrival is guaranteed. Items are shipped every Monday to ensure minimal transit time over weekends. Weight based shipping: ₹80 per 1kg.</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-24">
              <h3 className="text-2xl font-bold text-[#003366] mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="font-bold text-[#003366]">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Total Weight</span>
                  <span className="font-bold text-[#003366]">{totalWeight.toFixed(2)} kg</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping (₹80/kg)</span>
                  <span className="font-bold text-[#003366]">₹{shippingCost.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-end">
                  <span className="text-lg font-bold text-[#003366]">Total Payable</span>
                  <span className="text-3xl font-black text-[#003366]">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <Link 
                to="/checkout"
                className="w-full bg-[#FFD700] text-[#003366] py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[#003366] hover:text-[#FFD700] transition-all shadow-xl flex items-center justify-center space-x-3 group"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <p className="mt-6 text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
                Secure SSL Encryption Enabled
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
