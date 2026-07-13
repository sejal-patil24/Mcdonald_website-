import React from 'react';
import { OFFERS } from '../data';
import { Clock, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Offers() {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-[#DA291C] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Exclusive Offers</h1>
          <p className="text-xl font-medium text-red-100 max-w-2xl">
            Save on your favourites with our daily deals, app-exclusive offers, and meal bundles.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {OFFERS.map(offer => (
            <div key={offer.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
              <div className="aspect-[16/9] relative">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white text-[#DA291C] font-bold px-3 py-1.5 rounded-full text-sm shadow-sm">
                  {offer.savings}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{offer.title}</h2>
                <p className="text-gray-600 mb-6 flex-1">{offer.description}</p>
                
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-6">
                  <Clock className="w-4 h-4" />
                  {offer.expiry}
                </div>

                {offer.type === 'app' ? (
                  <Link to="/app" className="w-full py-4 flex items-center justify-center gap-2 bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 font-bold rounded-full transition-colors">
                    <Download className="w-5 h-5" />
                    Get App to Claim
                  </Link>
                ) : (
                  <Link to="/menu" className="w-full py-4 text-center bg-[#DA291C] hover:bg-red-700 text-white font-bold rounded-full transition-colors">
                    Order Now
                  </Link>
                )}
                <p className="text-center text-xs text-gray-400 mt-4">Terms and conditions apply.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
