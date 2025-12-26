
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden border border-slate-100">
      <Link to={`/products/${product.id}`} className="relative overflow-hidden aspect-square block">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-lumina-navy text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">
            Best Seller
          </span>
        )}
        {product.isNewArrival && (
          <span className="absolute top-2 left-2 bg-lumina-orange text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">
            New
          </span>
        )}
      </Link>
      
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{product.category}</span>
          <div className="flex items-center text-amber-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs text-slate-500 ml-1 font-medium">{product.rating}</span>
          </div>
        </div>
        
        <Link to={`/products/${product.id}`} className="text-slate-800 font-semibold text-lg hover:text-lumina-navy transition-colors line-clamp-1 mb-2">
          {product.name}
        </Link>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lumina-navy font-bold text-xl">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-lumina-orange text-white p-2 rounded-lg hover:bg-opacity-90 transition-all shadow-md active:scale-95"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
