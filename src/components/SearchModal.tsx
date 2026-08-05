import React, { useState } from 'react';
import { Product } from '../types';
import { X, Search, Sparkles, ShoppingBag } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const matchingProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.fabric.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-200">
        
        {/* Search Header */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-600 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search products by fabric (Lawn, Velvet), style (Kurta, Co-Ord), or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-sm font-medium bg-transparent border-none outline-hidden text-slate-900 placeholder-slate-400"
          />
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Popular:
          </span>
          {['Lawn', 'Velvet', 'Kurta', 'Co-Ord', 'Maxi', 'Fleece Hoodie', 'Khussa'].map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-3 py-1 bg-white hover:bg-amber-100 text-slate-700 hover:text-amber-900 border border-slate-200 rounded-full font-semibold transition"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
          {query.trim() && matchingProducts.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No products found matching "<span className="font-bold">{query}</span>". Try searching Lawn, Kurta, or Velvet.
            </div>
          ) : (
            matchingProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectProduct(p);
                  onClose();
                }}
                className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer transition group"
              >
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-14 h-16 object-cover rounded-xl bg-slate-100 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {p.fabric}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm font-serif line-clamp-1 group-hover:text-amber-600 transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-xs font-mono font-bold text-slate-800">Rs. {p.price.toLocaleString()}</p>
                </div>
                <button className="p-2 text-slate-400 group-hover:text-amber-600">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
