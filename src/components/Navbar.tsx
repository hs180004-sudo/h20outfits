import React, { useState } from 'react';
import { CategoryType, PolicyType } from '../types';
import { STORE_INFO } from '../data/content';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  MapPin,
  HelpCircle,
  Droplets,
  Tag,
  PhoneCall
} from 'lucide-react';

interface NavbarProps {
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenPolicy
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navCategories: { label: string; value: CategoryType; isSale?: boolean }[] = [
    { label: 'All Collection', value: 'All' },
    { label: "Women's", value: "Women's Collection" },
    { label: "Men's", value: "Men's Collection" },
    { label: 'Eastern Wear', value: 'Eastern Wear' },
    { label: 'Western Wear', value: 'Western Wear' },
    { label: 'Co-Ord Sets', value: 'Co-Ord Sets' },
    { label: 'Maxi Dresses', value: 'Maxi Dresses' },
    { label: 'Hoodies', value: 'Hoodies' },
    { label: 'Tracksuits', value: 'Tracksuits' },
    { label: 'Accessories', value: 'Accessories' },
    { label: 'FLAT 50% SALE', value: 'Sale', isSale: true }
  ];

  const handleCategoryClick = (cat: CategoryType) => {
    onSelectCategory(cat);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
      {/* Top Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Center/Left: Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleCategoryClick('All')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-sky-900 flex items-center justify-center text-amber-300 shadow-md">
              <Droplets className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-wider text-slate-900 font-serif block leading-none">
                H2O <span className="text-amber-600 font-sans font-extrabold text-xl">OUTFITS</span>
              </span>
              <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-widest hidden sm:block">
                Premium Fashion Pakistan
              </span>
            </div>
          </div>

          {/* Center Desktop Category Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navCategories.map((item) => {
              const isActive = selectedCategory === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleCategoryClick(item.value)}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all flex items-center gap-1 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : item.isSale
                      ? 'text-red-600 hover:bg-red-50 font-black animate-pulse'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.isSale && <Tag className="w-3.5 h-3.5" />}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition relative"
              title="Search Products"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Track Order Button */}
            <button
              onClick={() => onOpenPolicy('trackOrder')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
              title="Track Your Order"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>Track Order</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition relative"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scaleIn">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-mono">Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              {/* Drawer Header */}
              <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-lg tracking-wide font-serif">H2O OUTFITS</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-slate-300 hover:text-white rounded"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation List */}
              <div className="p-4 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
                  Product Categories
                </p>
                {navCategories.map((item) => {
                  const isActive = selectedCategory === item.value;
                  return (
                    <button
                      key={item.value}
                      onClick={() => handleCategoryClick(item.value)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition flex items-center justify-between ${
                        isActive
                          ? 'bg-slate-900 text-amber-300'
                          : item.isSale
                          ? 'text-red-600 bg-red-50 font-bold'
                          : 'text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.isSale && (
                        <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                          50% OFF
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 p-4 space-y-2 text-xs font-medium text-slate-700">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Quick Help
                </p>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenPolicy('trackOrder');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-md"
                >
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span>Track Your Order</span>
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenPolicy('sizeGuide');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-md"
                >
                  <HelpCircle className="w-4 h-4 text-indigo-600" />
                  <span>Pakistani Size Guide</span>
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenPolicy('contact');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-md"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-600" />
                  <span>Contact Customer Support</span>
                </button>
              </div>
            </div>

            {/* Mobile Drawer Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500">
              <p className="font-semibold text-slate-800">{STORE_INFO.brandName}</p>
              <p>{STORE_INFO.tagline}</p>
              <p className="mt-1 font-mono text-[11px] text-emerald-700">Call/WhatsApp: {STORE_INFO.phone}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
