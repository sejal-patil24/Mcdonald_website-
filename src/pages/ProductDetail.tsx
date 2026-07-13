import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, Plus, Minus } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useBasket } from '../context/BasketContext';
import { cn } from '../lib/utils';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToBasket } = useBasket();
  const product = PRODUCTS.find(p => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<'Regular' | 'Large'>('Regular');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/menu" className="text-[#DA291C] hover:underline">Return to Menu</Link>
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    addToBasket(product, quantity, undefined, size);
    // Navigation is handled by context opening drawer, but we could navigate back
  };

  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Top Nav */}
      <div className="max-w-3xl mx-auto px-4 py-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Menu
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Product Image */}
        <div className="bg-gray-50 rounded-3xl aspect-[4/3] sm:aspect-[16/9] mb-8 overflow-hidden flex items-center justify-center p-8 relative">
           {product.isNew && (
            <span className="absolute top-6 left-6 bg-[#DA291C] text-white text-sm font-bold px-3 py-1.5 rounded uppercase tracking-wider">
              New
            </span>
          )}
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{product.name}</h1>
            <span className="text-2xl font-bold text-gray-900">£{product.price.toFixed(2)}</span>
          </div>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">{product.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              <Info className="w-4 h-4" />
              {product.calories} kcal
            </span>
            {product.dietary?.map(diet => (
              <span key={diet} className="inline-flex items-center px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-bold">
                {diet}
              </span>
            ))}
          </div>
        </div>

        {/* Customization Options Placeholder */}
        <div className="space-y-8 mb-12">
          {['Drinks', 'Fries & Sides'].includes(product.category) && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Choose Size</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSize('Regular')}
                  className={cn(
                    "flex-1 py-4 border-2 rounded-xl font-bold text-lg transition-colors",
                    size === 'Regular' ? "border-[#DA291C] bg-red-50 text-[#DA291C]" : "border-gray-200 text-gray-700 hover:border-gray-300"
                  )}
                >
                  Regular
                </button>
                <button 
                  onClick={() => setSize('Large')}
                  className={cn(
                    "flex-1 py-4 border-2 rounded-xl font-bold text-lg transition-colors",
                    size === 'Large' ? "border-[#DA291C] bg-red-50 text-[#DA291C]" : "border-gray-200 text-gray-700 hover:border-gray-300"
                  )}
                >
                  Large (+£0.40)
                </button>
              </div>
            </div>
          )}

          {/* Nutrition Info */}
          {product.nutrition && (
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Nutrition Summary</h3>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Protein</div>
                  <div className="font-bold text-gray-900">{product.nutrition.protein}</div>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Carbs</div>
                  <div className="font-bold text-gray-900">{product.nutrition.carbs}</div>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Fat</div>
                  <div className="font-bold text-gray-900">{product.nutrition.fat}</div>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <div className="text-xs text-gray-500 mb-1">Salt</div>
                  <div className="font-bold text-gray-900">{product.nutrition.salt}</div>
                </div>
              </div>
              
              {product.allergens && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Contains Allergens:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.allergens.map(allergen => (
                      <span key={allergen} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700">
                        {allergen}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 p-4 z-40 pb-safe">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 bg-gray-50 rounded-full p-2 border border-gray-200">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-600 hover:text-[#DA291C]"
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="font-bold text-lg w-6 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-600 hover:text-[#DA291C]"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <button 
            onClick={handleAdd}
            className="flex-1 py-4 bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2"
          >
            Add to Order <span className="font-normal opacity-70">·</span> £{(product.price * quantity + (size === 'Large' ? 0.4 * quantity : 0)).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
