
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'Admin', path: '/admin', hide: user?.role !== 'admin' }
  ];

  return (
    <nav className="bg-lumina-navy text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <span className="bg-lumina-orange w-8 h-8 rounded-full flex items-center justify-center text-white">L</span>
              LUMINA
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.filter(l => !l.hide).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-lumina-cream ${
                    location.pathname === link.path ? 'text-lumina-cream' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <div className="relative group">
              <Search className="w-5 h-5 cursor-pointer hover:text-lumina-cream transition-colors" />
            </div>
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 hover:text-lumina-cream transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-lumina-orange text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile">
                   <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full border-2 border-lumina-cream" />
                </Link>
                <button onClick={logout} className="hover:text-red-400 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-lumina-orange px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-all text-sm">
                Login
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
             <Link to="/cart" className="relative mr-2">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-lumina-orange text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-lumina-navy border-t border-slate-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.filter(l => !l.hide).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-lumina-slate"
              >
                {link.name}
              </Link>
            ))}
            {!user && (
               <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium bg-lumina-orange text-center mt-4"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-lumina-dark text-slate-300 py-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white text-xl font-bold mb-4">LUMINA</h3>
        <p className="text-sm">Defining modern commerce with elegance and intelligence. Experience shopping like never before.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Shop</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/products" className="hover:text-lumina-cream">Electronics</Link></li>
          <li><Link to="/products" className="hover:text-lumina-cream">Fashion</Link></li>
          <li><Link to="/products" className="hover:text-lumina-cream">Home Decor</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Support</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="#" className="hover:text-lumina-cream">Contact Us</Link></li>
          <li><Link to="#" className="hover:text-lumina-cream">Shipping Policy</Link></li>
          <li><Link to="#" className="hover:text-lumina-cream">FAQ</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Newsletter</h4>
        <div className="flex gap-2">
          <input type="email" placeholder="Email" className="bg-slate-800 rounded px-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-lumina-orange" />
          <button className="bg-lumina-orange text-white px-4 py-2 rounded text-sm hover:bg-opacity-90">Join</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
      &copy; {new Date().getFullYear()} Lumina E-Commerce. All rights reserved.
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
