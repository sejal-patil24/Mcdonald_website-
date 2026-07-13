import React, { useState } from 'react';
import { Search, MapPin, Clock, Car, Navigation, Phone, Wifi } from 'lucide-react';
import { RESTAURANTS } from '../data';
import { cn } from '../lib/utils';

export default function Locations() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col md:flex-row pb-safe">
      {/* Sidebar List */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-gray-200 flex flex-col h-[50vh] md:h-[calc(100vh-80px)] md:sticky top-20 z-10">
        <div className="p-4 border-b border-gray-100 shadow-sm z-20 bg-white">
          <h1 className="text-xl font-bold mb-4">Find a Restaurant</h1>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Enter postcode or city..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none bg-gray-50"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <button className="mt-3 flex items-center gap-2 text-[#DA291C] font-bold text-sm hover:text-red-700 transition-colors">
            <Navigation className="w-4 h-4" /> Use current location
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {RESTAURANTS.map(restaurant => (
            <div key={restaurant.id} className="border border-gray-200 rounded-2xl p-4 hover:border-[#FFC72C] transition-colors cursor-pointer bg-white">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900 pr-4">{restaurant.name}</h3>
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap">{restaurant.distance} mi</span>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{restaurant.address}</p>
              
              <div className="flex items-center gap-2 text-sm text-green-600 font-medium mb-4">
                <Clock className="w-4 h-4" />
                {restaurant.isOpen ? 'Open Now' : 'Closed'}
                <span className="text-gray-500 font-normal">· {restaurant.hours}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.features.map(feature => (
                  <span key={feature} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-[#DA291C] hover:bg-red-700 text-white rounded-full font-bold text-sm transition-colors text-center">
                  Order Here
                </button>
                <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 text-gray-600 transition-colors">
                  <Navigation className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Area Placeholder */}
      <div className="flex-1 h-[50vh] md:h-[calc(100vh-80px)] bg-gray-200 relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
          <MapPin className="w-16 h-16 mb-4 text-gray-400" />
          <p className="font-medium text-lg">Interactive Map Placeholder</p>
          <p className="text-sm">Google Maps integration goes here.</p>
        </div>
        
        {/* Mock Map Markers */}
        {RESTAURANTS.map((restaurant, idx) => (
          <div 
            key={restaurant.id}
            className={cn(
              "absolute w-10 h-10 -ml-5 -mt-10 flex items-center justify-center transform transition-transform hover:scale-110 cursor-pointer",
              idx === 0 ? "top-1/2 left-1/2" : "top-1/3 left-1/4"
            )}
          >
            <div className="relative">
              <MapPin className="w-10 h-10 text-[#DA291C] fill-[#DA291C]" />
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#FFC72C] rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
