
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ShieldCheck, RefreshCw, MessageCircle, Sparkles, Plus, Minus } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { geminiService } from '../services/geminiService';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  const product = MOCK_PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    if (product) {
      setLoadingAi(true);
      geminiService.generateReviewInsight(product.name).then(insight => {
        setAiInsight(insight);
        setLoadingAi(false);
      });
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) return <div className="p-20 text-center">Product not found.</div>;

  const related = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl bg-white">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-80 border-2 border-transparent hover:border-lumina-orange">
                <img src={`https://picsum.photos/seed/${product.id + i}/200/200`} className="w-full h-full object-cover" alt="Thumb" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-lumina-orange font-bold text-xs uppercase tracking-widest">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'}`} />
                ))}
                <span className="ml-2 text-slate-600 font-bold">{product.rating}</span>
              </div>
              <span className="text-slate-400">|</span>
              <span className="text-slate-500 text-sm font-medium">{product.reviewsCount} verified reviews</span>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed text-lg">
            {product.description}
          </p>

          {/* AI Insight Box */}
          <div className="bg-lumina-cream/30 border border-lumina-cream p-4 rounded-2xl flex gap-3 items-start animate-pulse">
            <Sparkles className="w-6 h-6 text-lumina-orange flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-lumina-navy uppercase mb-1">AI Smart Insight</p>
              {loadingAi ? (
                <div className="h-4 w-48 bg-lumina-cream rounded"></div>
              ) : (
                <p className="text-slate-800 italic text-sm">"{aiInsight || 'This product is highly rated for its versatility and design.'}"</p>
              )}
            </div>
          </div>

          <div className="text-4xl font-bold text-lumina-navy">
            ${product.price.toFixed(2)}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-4 hover:bg-slate-50 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-4 hover:bg-slate-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            <button 
              onClick={() => {
                for(let i=0; i<quantity; i++) addToCart(product);
              }}
              className="flex-grow bg-lumina-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-xl flex items-center justify-center gap-2 active:scale-95"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            
            <button className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
              <Heart className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-lumina-navy">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-slate-700">2-Year Warranty</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-lumina-navy">
                <RefreshCw className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-slate-700">30-Day Free Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-8 pt-20 border-t border-slate-100">
          <h2 className="text-3xl font-bold text-slate-900">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
