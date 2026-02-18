
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Youtube, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-[#003366] font-poppins mb-4 tracking-tight">Get in Touch</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Have questions about a product or need help with your order? Reach out to our team in Tirupati.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-[#003366] mb-8">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-[#003366] rounded-xl"><MapPin className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Our Store</h4>
                    <p className="text-sm text-gray-500">MVS Aqua, Main Road, Tirupati, AP 517501</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-50 text-green-600 rounded-xl"><Phone className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Call / WhatsApp</h4>
                    <p className="text-sm text-gray-500">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><Mail className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Email Us</h4>
                    <p className="text-sm text-gray-500">support@mvsaqua.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-gray-50">
                <h4 className="font-bold text-[#003366] mb-4 uppercase text-xs tracking-widest">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="https://instagram.com/mvs_aqua" target="_blank" className="p-3 bg-gray-50 text-gray-400 hover:text-pink-600 rounded-xl transition-all"><Instagram className="w-6 h-6" /></a>
                  <a href="https://youtube.com/@mvs_aqua" target="_blank" className="p-3 bg-gray-50 text-gray-400 hover:text-red-600 rounded-xl transition-all"><Youtube className="w-6 h-6" /></a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-64 bg-gray-200 relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold">Google Maps Embed Placeholder</div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#003366] mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-blue-600 font-bold underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-bold text-[#003366] mb-8">Send a Message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input required className="w-full bg-gray-50 border-transparent focus:ring-2 focus:ring-[#003366]/5 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                    <input required type="email" className="w-full bg-gray-50 border-transparent focus:ring-2 focus:ring-[#003366]/5 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Subject</label>
                  <select className="w-full bg-gray-50 border-transparent focus:ring-2 focus:ring-[#003366]/5 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all">
                    <option>General Inquiry</option>
                    <option>Order Status</option>
                    <option>Stock Request</option>
                    <option>Livestock Advice</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Message</label>
                  <textarea required rows={5} className="w-full bg-gray-50 border-transparent focus:ring-2 focus:ring-[#003366]/5 focus:bg-white rounded-xl px-4 py-3 text-sm transition-all" placeholder="Tell us more..."></textarea>
                </div>
                <button type="submit" className="w-full bg-[#003366] text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-blue-900 transition-all shadow-xl flex items-center justify-center gap-3 group">
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
