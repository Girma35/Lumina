
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ORDERS } from '../constants';
import { Settings, Package, MapPin, CreditCard, ChevronRight } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();

  if (!user) return <div className="p-20 text-center">Please login to view your profile.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
      <aside className="w-full md:w-80 space-y-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 text-center space-y-4">
          <div className="relative inline-block">
            <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-lumina-cream mx-auto" alt="Avatar" />
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-lumina-navy text-white rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:bg-lumina-orange transition-colors">
              <Settings className="w-4 h-4" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
          <span className="inline-block px-3 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded-full uppercase tracking-widest">
            {user.role} Member
          </span>
        </div>

        <nav className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {[
            { label: 'Order History', icon: Package },
            { label: 'Saved Addresses', icon: MapPin },
            { label: 'Payment Methods', icon: CreditCard },
            { label: 'Settings', icon: Settings }
          ].map((item, i) => (
            <button 
              key={i} 
              className="w-full flex items-center justify-between p-4 text-sm font-medium text-slate-700 hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-all"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4 text-slate-400" />
                {item.label}
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-grow space-y-12">
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900">Recent Orders</h3>
          <div className="space-y-4">
            {MOCK_ORDERS.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid grid-cols-2 gap-1 w-12 h-12">
                    {order.items.slice(0, 4).map((item, i) => (
                      <img key={i} src={item.image} className="w-full h-full object-cover rounded-md" alt="" />
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{order.id}</p>
                    <p className="text-xs text-slate-500">{order.items.length} items • Ordered on {order.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Status</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Total</p>
                    <p className="font-bold text-lumina-navy">${order.total}</p>
                  </div>
                  <button className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all text-slate-400">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-lumina-navy rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">Lumina Gold Rewards</h3>
            <p className="text-white/70 max-w-sm">You have <span className="text-lumina-cream font-bold">2,450 points</span> available. Redeem them for exclusive discounts.</p>
            <button className="bg-lumina-orange text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg text-sm">
              View Rewards
            </button>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-lumina-cream opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-white/5 rounded-full translate-y-1/2"></div>
        </section>
      </main>
    </div>
  );
};
