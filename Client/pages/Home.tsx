
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, Package } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const featured = MOCK_PRODUCTS.slice(0, 4);
  const bestSellers = MOCK_PRODUCTS.filter(p => p.isBestSeller);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-lumina-navy">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080?blur=4" 
            className="w-full h-full object-cover opacity-40" 
            alt="Hero BG"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-lumina-navy via-lumina-navy/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl text-white space-y-8">
            <span className="inline-block py-1 px-3 bg-lumina-orange/20 text-lumina-orange rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              Exclusive Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Elegance in Every <span className="text-lumina-cream italic">Detail.</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-lg">
              Discover a curated selection of premium electronics, fashion, and home goods designed for the modern lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/products" 
                className="bg-lumina-orange text-white px-8 py-4 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(232,128,77,0.4)] transition-all flex items-center gap-2"
              >
                Shop Collection <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/products" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
          { icon: Shield, title: 'Secure Payment', desc: '100% Protected transactions' },
          { icon: Zap, title: 'Fast Delivery', desc: 'Next day dispatch' },
          { icon: Package, title: 'Easy Returns', desc: '30-day money back' }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center space-y-2 p-6 rounded-2xl bg-white shadow-sm border border-slate-50">
            <div className="w-12 h-12 bg-lumina-navy/5 rounded-full flex items-center justify-center text-lumina-navy mb-2">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800">{item.title}</h3>
            <p className="text-xs text-slate-500">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-900">Popular Categories</h2>
          <Link to="/products" className="text-lumina-navy font-semibold hover:underline flex items-center gap-1">
            Browse All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.slice(1).map((cat, i) => (
            <Link 
              key={i} 
              to={`/products?category=${cat}`}
              className="group relative h-40 rounded-2xl overflow-hidden shadow-sm"
            >
              <img 
                src={`https://picsum.photos/seed/${cat}/400/300`} 
                className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                alt={cat}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <span className="absolute bottom-4 left-4 text-white font-bold tracking-wide">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Featured Products</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Selected by our curators for exceptional quality and performance.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-lumina-slate rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="flex-1 p-12 md:p-20 text-white space-y-6 flex flex-col justify-center">
            <span className="text-lumina-cream font-bold tracking-[0.3em] uppercase">Limited Offer</span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Elevate Your Lifestyle with 20% Off All Electronics.</h2>
            <p className="text-white/80 max-w-md">Use code LUMINA24 at checkout. Offer ends this weekend.</p>
            <div>
              <Link to="/products" className="inline-block bg-white text-lumina-navy px-10 py-4 rounded-xl font-bold hover:bg-lumina-cream transition-colors">
                Shop Sale
              </Link>
            </div>
          </div>
          <div className="flex-1 min-h-[400px]">
            <img 
              src="https://picsum.photos/seed/promo/800/800" 
              className="w-full h-full object-cover" 
              alt="Promo"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
