import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, MapPin, User, Search, Menu as MenuIcon, X } from 'lucide-react';
import { useBasket } from '../context/BasketContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const { totalItems, openDrawer } = useBasket();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Offers', path: '/offers' },
    { name: 'Rewards', path: '/rewards' },
  ];

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 text-gray-700 hover:text-[#DA291C]"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              {/* Golden Arches Placeholder */}
              <div className="w-10 h-10 bg-[#FFC72C] rounded-lg flex items-center justify-center font-bold text-xl text-[#DA291C] shadow-sm transform transition hover:scale-105">
                M
              </div>
              <span className="font-bold text-xl hidden sm:block text-gray-900 tracking-tight">McDonald's</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={cn(
                  "font-medium text-[15px] hover:text-[#DA291C] transition-colors",
                  location.pathname === link.path ? "text-[#DA291C]" : "text-gray-700"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/locations" className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#DA291C] transition-colors mr-2">
              <MapPin className="w-4 h-4" />
              <span>Find a Restaurant</span>
            </Link>
            
            <button className="p-2 text-gray-700 hover:bg-gray-50 rounded-full transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
            
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-full font-medium text-sm transition-colors">
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            <button 
              onClick={openDrawer}
              className="relative p-2 text-gray-700 hover:bg-gray-50 rounded-full transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-[#DA291C] border-2 border-white rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            
            <Link 
              to="/menu" 
              className="hidden md:block px-5 py-2.5 bg-[#FFC72C] hover:bg-[#ffb700] text-gray-900 rounded-full font-bold text-sm transition-colors shadow-sm"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-[80%] max-w-sm bg-white z-50 md:hidden shadow-xl flex flex-col"
            >
              <div className="p-4 flex items-center justify-between border-b border-gray-100">
                <div className="w-8 h-8 bg-[#FFC72C] rounded flex items-center justify-center font-bold text-lg text-[#DA291C]">
                  M
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-4">
                <nav className="flex flex-col gap-1 px-2">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      to={link.path}
                      className={cn(
                        "px-4 py-3 rounded-xl font-medium text-lg transition-colors",
                        location.pathname === link.path ? "bg-red-50 text-[#DA291C]" : "text-gray-900 hover:bg-gray-50"
                      )}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <div className="h-px bg-gray-100 my-2 mx-4" />
                  <Link 
                    to="/locations"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-900 hover:bg-gray-50"
                  >
                    <MapPin className="w-5 h-5 text-gray-500" />
                    Find a Restaurant
                  </Link>
                  <Link 
                    to="/about"
                    className="px-4 py-3 rounded-xl font-medium text-gray-900 hover:bg-gray-50"
                  >
                    About Us
                  </Link>
                </nav>
              </div>
              <div className="p-4 border-t border-gray-100 space-y-3">
                <button className="w-full flex justify-center items-center gap-2 px-4 py-3 border border-gray-200 hover:bg-gray-50 text-gray-900 rounded-full font-medium transition-colors">
                  <User className="w-5 h-5" />
                  Sign In
                </button>
                <Link to="/app" className="w-full flex justify-center items-center px-4 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-medium transition-colors">
                  Get the App
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
