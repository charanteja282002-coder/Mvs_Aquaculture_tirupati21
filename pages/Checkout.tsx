
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { CreditCard, MapPin, Phone, Mail, User, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { addDocument } from '../services/firebase';

interface CheckoutProps {
  items: CartItem[];
  clearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, clearCart }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = Math.ceil(items.reduce((acc, item) => acc + (item.weight * item.quantity), 0)) * 80;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    const orderData = {
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      address: `${formData.address}, ${formData.city} - ${formData.pincode}`,
      items: items.map(i => ({ productName: i.name, qty: i.quantity, price: i.price })),
      subtotal,
      shipping,
      total,
      status: 'PENDING'
    };

    try {
      await addDocument('orders', orderData);
      setStep(3);
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 8000);
    } catch (err) {
      alert('Error placing order. Please try again.');
    }
  };

  if (step === 3) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Order Confirmed!</h2>
        <p className="text-gray-500 mb-8">Thank you, {formData.name}! Your order has been synced to our global tracking system. We'll contact you at {formData.phone} via WhatsApp for dispatch updates.</p>
        <div className="bg-yellow-50 p-8 rounded-[40px] border border-yellow-100 mb-8 text-left shadow-xl shadow-yellow-900/5">
          <h4 className="font-black text-[#003366] mb-4 uppercase text-sm tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-yellow-600" />
            <span>MVS Business Policy</span>
          </h4>
          <ul className="space-y-3 text-sm text-yellow-900/80 font-medium">
            <li className="flex gap-3"><span>•</span> <span>Livestock shipments are dispatched on <b>Mondays only</b>.</span></li>
            <li className="flex gap-3"><span>•</span> <span>Tracking shared via The Professional Courier (tpcindia.com).</span></li>
            <li className="flex gap-3"><span>•</span> <span>Refunds valid only with clear, continuous unboxing video.</span></li>
          </ul>
        </div>
        <br />
        <button onClick={() => navigate('/')} className="text-[#003366] font-bold underline hover:text-blue-700 transition-colors">Return to Homepage</button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black text-[#003366]">Secure Checkout</h1>
          <div className="flex items-center space-x-4">
             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step >= 1 ? 'bg-[#003366] text-white shadow-lg' : 'bg-gray-200 text-gray-400'}`}>1</div>
             <div className="w-8 h-px bg-gray-300"></div>
             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step >= 2 ? 'bg-[#003366] text-white shadow-lg' : 'bg-gray-200 text-gray-400'}`}>2</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {step === 1 ? (
              <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 animate-in slide-in-from-left">
                <h3 className="text-xl font-black text-[#003366] mb-8 flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  <span>Ship To</span>
                </h3>
                <div className="space-y-5">
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="w-full bg-gray-50 pl-14 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="w-full bg-gray-50 pl-14 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone (WhatsApp)" className="w-full bg-gray-50 pl-14 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                    </div>
                  </div>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} placeholder="Full Delivery Address" rows={3} className="w-full bg-gray-50 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                  <div className="grid grid-cols-2 gap-4">
                    <input name="city" value={formData.city} onChange={handleInputChange} placeholder="City" className="w-full bg-gray-50 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                    <input name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="Pincode" className="w-full bg-gray-50 px-6 py-4 rounded-2xl focus:ring-2 focus:ring-blue-500/10 border-none text-sm" />
                  </div>
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-[#003366] text-white py-5 rounded-3xl mt-10 font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-2xl shadow-blue-900/10"
                >
                  Continue to Payment
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 animate-in slide-in-from-right">
                <h3 className="text-xl font-black text-[#003366] mb-2 flex items-center space-x-3">
                  <CreditCard className="w-6 h-6 text-green-600" />
                  <span>UPI Payment</span>
                </h3>
                <p className="text-sm text-gray-400 mb-8 font-medium">Scan to pay <b>₹{total.toLocaleString()}</b> instantly.</p>
                
                <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                  <div className="bg-white p-6 rounded-3xl shadow-2xl mb-6 scale-110">
                    <QRCodeSVG 
                      value={`upi://pay?pa=mvsaqua@okaxis&pn=MVS%20Aqua&am=${total}&cu=INR`} 
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <div className="text-center">
                    <p className="font-black text-[#003366] text-lg">₹{total.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black mt-1">Payee: MVS AQUA TIRUPATI</p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <button 
                    onClick={handlePlaceOrder}
                    className="w-full bg-[#FFD700] text-[#003366] py-5 rounded-3xl font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-2xl shadow-yellow-900/10"
                  >
                    Paid, Confirm Order
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full text-gray-400 font-black text-xs uppercase tracking-widest hover:text-gray-600 transition-colors"
                  >
                    Edit Delivery Info
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
              <h4 className="font-black text-[#003366] mb-6 uppercase text-[10px] tracking-[0.3em]">Tank Review</h4>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-2xl bg-gray-50 overflow-hidden flex-shrink-0">
                        <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#003366] truncate">{item.name}</p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-black text-[#003366]">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-gray-100 space-y-3">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span className="text-[#003366]">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>Safe Shipping</span>
                  <span className="text-[#003366]">₹{shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end pt-5">
                  <span className="font-black text-[#003366] uppercase text-xs tracking-widest">Total</span>
                  <span className="text-3xl font-black text-[#003366]">₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
