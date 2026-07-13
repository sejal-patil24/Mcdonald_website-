import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { useBasket } from '../context/BasketContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToBasket } = useBasket();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col group h-full">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/3] bg-gray-50 p-6 flex items-center justify-center overflow-hidden">
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-[#DA291C] text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider z-10">
            New
          </span>
        )}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 rounded-xl"
        />
      </Link>
      
      <div className="p-5 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="block flex-1">
          <div className="flex justify-between items-start mb-2 gap-4">
            <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-[#DA291C] transition-colors">
              {product.name}
            </h3>
            <span className="font-bold text-gray-900">£{product.price.toFixed(2)}</span>
          </div>
          <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        </Link>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xs font-medium text-gray-500">{product.calories} kcal</span>
          <button 
            onClick={() => addToBasket(product)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-[#FFC72C] text-gray-900 rounded-full font-bold text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
