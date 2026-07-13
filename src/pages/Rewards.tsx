import React from 'react';
import { Star, Gift, Coffee, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Rewards() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-[#FFC72C] pt-16 pb-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Star className="w-12 h-12 text-[#FFC72C] fill-[#FFC72C]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">MyMcDonald's Rewards</h1>
          <p className="text-xl text-gray-900 font-medium mb-10 max-w-xl mx-auto">
            Earn points on every order and unlock free food. It's our way of saying thanks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/app" className="px-8 py-4 bg-[#DA291C] hover:bg-red-700 text-white font-bold rounded-full text-lg transition-colors">
              Join Now in App
            </Link>
            <button className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 font-bold rounded-full text-lg transition-colors shadow-sm">
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-16">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
                <Download className="w-10 h-10 text-[#DA291C]" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Get the App</h3>
              <p className="text-gray-600">Download the McDonald's app and register to join MyMcDonald's Rewards.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center mb-6">
                <Star className="w-10 h-10 text-[#FFC72C]" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Earn Points</h3>
              <p className="text-gray-600">Get 1 point for every penny you spend on qualifying orders.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Gift className="w-10 h-10 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Enjoy Rewards</h3>
              <p className="text-gray-600">Choose your reward from our tiered menu when you hit 1,500, 2,500, or 4,000 points.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tiers */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">What you can get</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-[#DA291C] mb-2">1,500 Points</h3>
              <p className="text-gray-600 mb-6">Small treats to keep you going.</p>
              <ul className="space-y-4 font-medium text-gray-800">
                <li className="flex items-center gap-3"><Coffee className="w-5 h-5 text-gray-400"/> Regular McCafé®</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍟</span> Mini McFlurry®</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍟</span> Hash Brown</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍟</span> Regular Fries</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-[#FFC72C] mb-2">2,500 Points</h3>
              <p className="text-gray-600 mb-6">A bit more of what you fancy.</p>
              <ul className="space-y-4 font-medium text-gray-800">
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍔</span> Double Cheeseburger</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍔</span> Bacon Mayo Chicken</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🥤</span> Large Drink</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍟</span> Medium Fries</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">4,000 Points</h3>
              <p className="text-gray-600 mb-6">The big hitters.</p>
              <ul className="space-y-4 font-medium text-gray-800">
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍔</span> Big Mac®</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍔</span> McChicken® Sandwich</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍗</span> 6 Chicken McNuggets®</li>
                <li className="flex items-center gap-3"><span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs">🍔</span> Sausage & Egg McMuffin®</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
