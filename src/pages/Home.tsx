import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock } from 'lucide-react';
import { PRODUCTS, OFFERS } from '../data';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-[#FFC72C] pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-[1.1] mb-6">
              Your favourites, <br/>freshly made and <br/><span className="text-[#DA291C]">delivered fast.</span>
            </h1>
            <p className="text-xl text-gray-800 mb-8 font-medium max-w-lg">
              Order your McDonald's favourites for delivery or collection. Fresh, hot, and ready when you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/menu" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#DA291C] hover:bg-red-700 text-white rounded-full font-bold text-lg transition-colors shadow-lg shadow-red-900/20"
              >
                Order for Delivery
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/locations" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 rounded-full font-bold text-lg transition-colors shadow-sm"
              >
                Order for Collection
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:block">
           <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1200" 
            alt="Delicious Burger" 
            className="w-full h-full object-cover rounded-l-full shadow-2xl"
          />
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Favourites</h2>
              <p className="text-gray-600 font-medium">The classics you know and love.</p>
            </div>
            <Link to="/menu" className="hidden md:flex items-center gap-2 text-[#DA291C] font-bold hover:text-red-700 transition-colors">
              View Full Menu
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link to="/menu" className="flex items-center justify-center gap-2 w-full py-4 bg-gray-50 text-gray-900 font-bold rounded-full">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Exclusive Offers</h2>
            <p className="text-gray-600 font-medium">Delicious deals just for you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OFFERS.map(offer => (
              <Link to="/offers" key={offer.id} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all block">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <span className="inline-block px-3 py-1 bg-red-100 text-[#DA291C] font-bold text-sm rounded-full mb-4">
                    {offer.savings}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{offer.title}</h3>
                  <p className="text-gray-600 mb-6">{offer.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-bold text-gray-400 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {offer.expiry}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* App Promo Banner */}
      <section className="bg-gray-900 text-white py-16 md:py-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">More rewards.<br/>Less waiting.</h2>
            <p className="text-xl text-gray-300 mb-8">Download the McDonald's App to earn points on every order, skip the queue, and access exclusive deals.</p>
            <Link to="/app" className="inline-flex items-center justify-center px-8 py-4 bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 rounded-full font-bold text-lg transition-colors">
              Get the App
            </Link>
          </div>
          <div className="w-full md:w-1/2 flex justify-center">
            {/* Mockup Placeholder */}
            <div className="w-64 h-[500px] bg-gray-800 rounded-[3rem] border-8 border-gray-700 p-2 relative shadow-2xl overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-6 bg-gray-700 rounded-b-3xl w-1/2 mx-auto"></div>
              <div className="w-full h-full bg-[#DA291C] rounded-[2rem] flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-[#FFC72C] rounded-xl flex items-center justify-center font-bold text-3xl text-[#DA291C] mb-8">M</div>
                <h3 className="text-2xl font-bold mb-2">Welcome Back</h3>
                <div className="w-full bg-white/20 h-32 rounded-xl mb-4"></div>
                <div className="w-full bg-white/20 h-32 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
