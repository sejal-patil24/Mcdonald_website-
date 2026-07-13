import React, { useState } from 'react';
import { useBasket } from '../context/BasketContext';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, CreditCard, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Checkout() {
  const { items, subtotal, clearBasket } = useBasket();
  const navigate = useNavigate();
  const [method, setMethod] = useState<'delivery' | 'collection'>('delivery');
  
  const deliveryFee = method === 'delivery' ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearBasket();
    navigate('/confirmation');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Your basket is empty</h2>
          <p className="text-gray-600 mb-8">Add some items before checking out.</p>
          <Link to="/menu" className="block w-full py-4 bg-[#FFC72C] font-bold rounded-full text-gray-900">
            Return to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white border-b border-gray-100 py-4 sticky top-16 z-30">
        <div className="max-w-4xl mx-auto px-4 flex items-center">
          <Link to="/menu" className="text-gray-500 hover:text-gray-900">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold ml-4">Secure Checkout</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Order Method */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4">How would you like your order?</h2>
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setMethod('delivery')}
                className={cn(
                  "p-4 rounded-xl border-2 font-bold transition-colors flex flex-col items-center gap-2",
                  method === 'delivery' ? "border-[#DA291C] bg-red-50 text-[#DA291C]" : "border-gray-200 text-gray-700 hover:border-gray-300"
                )}
              >
                <span>Delivery</span>
                <span className="text-sm font-normal text-gray-500">From £2.99</span>
              </button>
              <button 
                type="button"
                onClick={() => setMethod('collection')}
                className={cn(
                  "p-4 rounded-xl border-2 font-bold transition-colors flex flex-col items-center gap-2",
                  method === 'collection' ? "border-[#DA291C] bg-red-50 text-[#DA291C]" : "border-gray-200 text-gray-700 hover:border-gray-300"
                )}
              >
                <span>Collection</span>
                <span className="text-sm font-normal text-gray-500">Free</span>
              </button>
            </div>
          </div>

          <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-8">
            {/* Details */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <h2 className="text-xl font-bold mb-2">Your Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input required type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input required type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input required type="email" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
              </div>
              
              {method === 'delivery' && (
                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <h3 className="font-bold">Delivery Address</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                    <input required type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input required type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Postcode</label>
                      <input required type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFC72C] focus:border-transparent outline-none" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Payment <Lock className="w-4 h-4 text-green-600" />
              </h2>
              <div className="space-y-4">
                <div className="p-4 border border-gray-200 rounded-xl flex items-center gap-3">
                  <input type="radio" name="payment" id="card" defaultChecked className="w-4 h-4 text-[#DA291C]" />
                  <label htmlFor="card" className="flex-1 font-medium flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    Credit / Debit Card
                  </label>
                </div>
                {/* Dummy Card Input */}
                <div className="pl-8 space-y-3">
                  <input placeholder="Card Number" className="w-full p-3 border border-gray-200 rounded-xl outline-none" />
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="MM/YY" className="w-full p-3 border border-gray-200 rounded-xl outline-none" />
                    <input placeholder="CVC" className="w-full p-3 border border-gray-200 rounded-xl outline-none" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.quantity}x {item.product.name}</span>
                  <span className="font-medium text-gray-900">£{(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 border-t border-gray-100 pt-4 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>£{deliveryFee.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between font-bold text-xl mb-6 pt-4 border-t border-gray-100">
              <span>Total</span>
              <span>£{total.toFixed(2)}</span>
            </div>

            <button 
              type="submit"
              form="checkout-form"
              className="w-full py-4 bg-[#DA291C] hover:bg-red-700 text-white rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Pay £{total.toFixed(2)}
            </button>
            <p className="text-xs text-center text-gray-500 mt-4">
              By placing your order, you agree to our Terms and Conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
