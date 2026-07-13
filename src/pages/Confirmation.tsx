import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, MapPin } from 'lucide-react';

export default function Confirmation() {
  const orderNumber = Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center p-4 py-12">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 max-w-xl w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">We've received your order and are getting it ready.</p>
        
        <div className="bg-gray-50 rounded-2xl p-6 text-left mb-8 space-y-4">
          <div className="flex justify-between items-center border-b border-gray-200 pb-4">
            <span className="text-gray-500 font-medium">Order Number</span>
            <span className="font-bold text-lg text-gray-900">#{orderNumber}</span>
          </div>
          <div className="flex items-start gap-3 pt-2">
            <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="font-bold text-gray-900">Estimated Time</p>
              <p className="text-gray-600 text-sm">15 - 25 minutes</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="font-bold text-gray-900">Delivery Address</p>
              <p className="text-gray-600 text-sm">123 Example Street<br/>London, SW1A 1AA</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="px-8 py-4 bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 rounded-full font-bold transition-colors">
            Track Order
          </Link>
          <Link to="/menu" className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full font-bold transition-colors">
            Return to Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
