import React from 'react';
import { Smartphone, Gift, MapPin, Truck, ChevronRight } from 'lucide-react';

export default function AppPromo() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 space-y-8">
            <div className="inline-block px-4 py-1.5 bg-yellow-100 text-[#DA291C] font-bold rounded-full text-sm">
              The McDonald's App
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
              Order. Pay. <br/>Earn Rewards.
            </h1>
            <p className="text-xl text-gray-600">
              Get exclusive deals, earn points on every order, and skip the queue when you order ahead with the app.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex items-center justify-center gap-3 px-6 py-3 bg-black hover:bg-gray-800 text-white rounded-xl transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
              </button>
              <button className="flex items-center justify-center gap-3 px-6 py-3 bg-black hover:bg-gray-800 text-white rounded-xl transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8" />
              </button>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center">
             <div className="w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-[12px] border-gray-900 p-2 shadow-2xl relative">
              <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-3xl w-1/2 mx-auto z-20"></div>
              <div className="w-full h-full bg-gray-50 rounded-[2rem] overflow-hidden relative">
                <div className="bg-[#DA291C] p-6 pb-12 rounded-b-[2rem] text-white">
                  <h3 className="font-bold text-xl mb-1">Good Afternoon</h3>
                  <p className="text-red-100 text-sm">You have 1,500 points</p>
                </div>
                <div className="px-4 -mt-8 space-y-4">
                  <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <div className="w-full h-24 bg-gray-100 rounded-xl mb-3"></div>
                    <div className="h-4 bg-gray-200 w-3/4 rounded mb-2"></div>
                    <div className="h-3 bg-gray-100 w-1/2 rounded"></div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-xl"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 w-full rounded mb-2"></div>
                      <div className="h-3 bg-gray-100 w-2/3 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <Smartphone className="w-10 h-10 text-[#DA291C] mb-6" />
              <h3 className="text-xl font-bold mb-3">Mobile Order & Pay</h3>
              <p className="text-gray-600">Order ahead and choose how you want to collect. Your food is prepared when you're close.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <Gift className="w-10 h-10 text-[#FFC72C] mb-6" />
              <h3 className="text-xl font-bold mb-3">Exclusive Deals</h3>
              <p className="text-gray-600">Access daily offers and app-only discounts you won't find anywhere else.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <MapPin className="w-10 h-10 text-[#DA291C] mb-6" />
              <h3 className="text-xl font-bold mb-3">Click & Serve</h3>
              <p className="text-gray-600">Park in a designated bay and we'll bring your order straight to your car.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <Truck className="w-10 h-10 text-[#FFC72C] mb-6" />
              <h3 className="text-xl font-bold mb-3">McDelivery</h3>
              <p className="text-gray-600">Order delivery directly through the app and track your food to your door.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
