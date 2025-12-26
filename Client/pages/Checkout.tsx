
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, CreditCard, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<'info' | 'success'>('info');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 4000);
  };

  if (step === 'success') {
    return (
      <div className="max-w-2xl mx-auto py-32 px-4 text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="w-12 h-12" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-slate-900">Order Successful!</h1>
        <p className="text-slate-600">Thank you for your purchase. We've sent a confirmation email to your inbox.</p>
        <p className="text-sm text-slate-400 italic">Redirecting you to the home page...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2"><Truck className="w-5 h-5" /> Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <input required placeholder="First Name" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
              <input required placeholder="Last Name" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
            </div>
            <input required placeholder="Address" className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
            <div className="grid grid-cols-2 gap-4">
              <input required placeholder="City" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
              <input required placeholder="Zip Code" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment Method</h2>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded border border-slate-200"><CreditCard className="w-5 h-5 text-slate-400" /></div>
                <span className="font-medium text-slate-700">Credit or Debit Card</span>
              </div>
              <input required placeholder="Card Number" className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="MM/YY" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
                <input required placeholder="CVV" className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-lumina-orange" />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-lumina-navy text-white py-5 rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl active:scale-95"
          >
            Complete Order
          </button>
        </form>

        <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 h-fit space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold">{item.quantity}</span>
                  <span className="text-slate-700 font-medium">{item.name}</span>
                </div>
                <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="pt-6 border-t border-slate-200 space-y-2">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-slate-900 pt-2">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-slate-400 justify-center">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            SSL Encrypted & 100% Secure Checkout
          </div>
        </div>
      </div>
    </div>
  );
};
