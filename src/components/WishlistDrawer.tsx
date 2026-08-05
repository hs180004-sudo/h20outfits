import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
  onQuickView: (p: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView
}) => {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <span className="font-bold text-lg font-serif">Saved Wishlist</span>
            <span className="bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded-full">
              {wishlistedProducts.length}
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-300 hover:text-white rounded-lg">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Heart className="w-8 h-8" />
              </div>
              <p className="font-bold text-slate-700 text-lg font-serif">Your Wishlist is Empty</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Tap the heart icon on any outfit to save it to your wishlist.
              </p>
            </div>
          ) : (
            wishlistedProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 relative group cursor-pointer"
                onClick={() => {
                  onQuickView(prod);
                  onClose();
                }}
              >
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-20 h-24 object-cover rounded-xl bg-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 flex flex-col justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {prod.fabric}
                    </span>
                    <h4 className="font-bold text-slate-900 line-clamp-1 font-serif mt-1">
                      {prod.name}
                    </h4>
                    <p className="font-black text-slate-900 text-sm mt-1">
                      Rs. {prod.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(prod, prod.sizes[0] || 'M', prod.colors[0]?.name || 'Standard');
                      }}
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-amber-300 py-2 rounded-xl font-bold text-[11px] uppercase tracking-wider transition flex items-center justify-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFromWishlist(prod);
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-600 transition"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
