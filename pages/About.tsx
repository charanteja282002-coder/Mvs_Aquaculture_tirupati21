
import React from 'react';
import { ShieldCheck, Truck, Users, Waves } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#003366] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black font-poppins mb-6 tracking-tight">Breathe Life Into Your Space</h1>
          <p className="text-xl text-blue-100/70 font-light leading-relaxed">
            Founded in Tirupati, MVS Aqua is dedicated to providing the highest quality aquarium livestock and equipment to enthusiasts across India.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1544436429-177cd3236fd5?auto=format&fit=crop&q=80&w=800" alt="MVS Aqua Store" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-[#003366] font-poppins">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              MVS Aqua started as a passion project by a group of aquarists who were frustrated by the lack of healthy livestock available online. We decided to change that by building a business centered around the welfare of the fish first.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we operate a state-of-the-art quarantine facility in Tirupati, where every single fish is monitored for 14 days before being listed for sale. This ensures that when you order from MVS Aqua, you receive only the healthiest specimens.
            </p>
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center space-y-4">
            <div className="w-16 h-16 bg-blue-50 text-[#003366] rounded-2xl flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#003366]">Quality Guaranteed</h3>
            <p className="text-sm text-gray-500">14-day quarantine and strict health checks for all livestock.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center space-y-4">
            <div className="w-16 h-16 bg-yellow-50 text-[#FFD700] rounded-2xl flex items-center justify-center mx-auto">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#003366]">Safe Shipping</h3>
            <p className="text-sm text-gray-500">Professional live-fish packaging designed for long-distance travel.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center space-y-4">
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto">
              <Waves className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#003366]">Expert Support</h3>
            <p className="text-sm text-gray-500">Our team is always available via WhatsApp for tank setup advice.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
