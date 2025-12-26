
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Your cart is empty</h2>
        <p className="text-slate-500 max-w-sm mx-auto italic">Looks like you haven't added anything to your cart yet. Time to go shopping!</p>
        <Link 
          to="/products" 
          className="inline-block bg-lumina-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 shadow-xl transition-all"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-slate-900 mb-12 flex items-center gap-3">
        Your Cart <span className="text-slate-400 text-lg">({cart.length} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-6 items-center">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow">
                <Link to={`/products/${item.id}`} className="font-bold text-slate-900 hover:text-lumina-navy transition-colors">{item.name}</Link>
                <p className="text-sm text-slate-500 mb-2">{item.category}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:text-lumina-orange"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:text-lumina-orange"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-lumina-navy text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                {item.quantity > 1 && <p className="text-[10px] text-slate-400">${item.price.toFixed(2)} each</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-fit space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>
          
          <div className="space-y-4 text-sm font-medium">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="text-slate-900">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Shipping</span>
              <span className="text-green-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Estimated Tax</span>
              <span className="text-slate-900">$0.00</span>
            </div>
            <div className="pt-4 border-t border-slate-100 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-lumina-navy">${total.toFixed(2)}</span>
            </div>
          </div>

          <Link 
            to="/checkout"
            className="w-full bg-lumina-orange text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            Checkout <ArrowRight className="w-5 h-5" />
          </Link>

          <p className="text-[10px] text-center text-slate-400">Secure payments powered by LuminaPay</p>
        </div>
      </div>
    </div>
  );
};
