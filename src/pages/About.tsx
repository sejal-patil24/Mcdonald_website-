import React from 'react';
import { Leaf, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-[#004A36] text-white py-24 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Our Purpose & Impact</h1>
        <p className="text-xl max-w-3xl mx-auto font-medium text-emerald-100">
          We believe in feeding and fostering communities. See how we're working to make a positive impact on the world around us.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
        {/* Quality Section */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&q=80&w=800" 
              alt="Fresh ingredients" 
              className="rounded-3xl shadow-lg w-full h-[400px] object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Quality you can trust</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We're passionate about our food. That's why we use 100% British and Irish beef in all our burgers, free-range eggs, and organic milk. We work closely with our farmers to ensure high standards of animal welfare and sustainable farming practices.
            </p>
            <ul className="space-y-3 font-medium text-gray-800">
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-[#DA291C] rounded-full"></div> 100% British & Irish Beef</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-[#DA291C] rounded-full"></div> RSPCA Assured Pork</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-[#DA291C] rounded-full"></div> Free-range eggs</li>
            </ul>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center pt-12 border-t border-gray-100">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Planet</h3>
            <p className="text-gray-600">
              We're committed to achieving net zero emissions by 2050. We're moving to sustainable packaging and reducing waste across our restaurants.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">People</h3>
            <p className="text-gray-600">
              We believe in creating an inclusive, diverse workplace where everyone is welcome and has the opportunity to grow.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-[#DA291C]" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Community</h3>
            <p className="text-gray-600">
              Through Ronald McDonald House Charities and our local community programs, we strive to be a good neighbor everywhere we operate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
