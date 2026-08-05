import React, { useState } from 'react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data/content';
import {
  X,
  Trash2,
  ShoppingBag,
  Truck,
  ArrowRight,
  ShieldCheck,
  Tag
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, size: string, color: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string, color: string) => void;
  onOpenCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingNeeded = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);
  const isFreeShipping = subtotal >= STORE_INFO.freeShippingThreshold || cart.length === 0;
  const shippingFee = cart.length === 0 ? 0 : isFreeShipping ? 0 : 250;

  const discountAmount = appliedPromo ? Math.round((subtotal * appliedPromo.percent) / 100) : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (code === 'H2O50' || code === 'WELCOME10') {
      setAppliedPromo({ code, percent: 10 });
      setPromoInput('');
    } else if (code === 'FLAT50') {
      setAppliedPromo({ code, percent: 15 });
      setPromoInput('');
    } else {
      setPromoError('Invalid coupon code. Try WELCOME10 or H2O50.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-lg font-serif">Your Cart</span>
            <span className="bg-amber-400 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg transition"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="bg-amber-50 p-3.5 border-b border-amber-200 text-xs text-slate-800">
          <div className="flex items-center justify-between font-bold mb-1.5">
            <span className="flex items-center gap-1.5 text-amber-900">
              <Truck className="w-4 h-4 text-amber-600" />
              <span>Free Shipping Meter</span>
            </span>
            <span className="font-mono text-amber-950">
              {isFreeShipping ? 'UNLOCKED! 🎉' : `Add Rs. ${freeShippingNeeded.toLocaleString()} more`}
            </span>
          </div>

          <div className="w-full bg-amber-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-500 rounded-full"
              style={{
                width: `${Math.min(100, (subtotal / STORE_INFO.freeShippingThreshold) * 100)}%`
              }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-bold text-slate-700 text-lg font-serif">Your shopping cart is empty</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Explore our latest 2026 Lawn, Velvet, and Kurta collections with Flat 50% Off.
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-slate-900 text-amber-300 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                className="flex gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 relative group"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover rounded-xl bg-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 flex flex-col justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 line-clamp-1 font-serif">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 font-medium">
                      <span className="bg-slate-200 px-1.5 py-0.5 rounded text-slate-700 font-bold">
                        Size: {item.selectedSize}
                      </span>
                      <span>Color: {item.selectedColor}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor, -1)
                        }
                        className="px-2 py-0.5 text-slate-700 hover:bg-slate-100 font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 font-mono font-bold text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor, 1)
                        }
                        className="px-2 py-0.5 text-slate-700 hover:bg-slate-100 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-slate-900 text-sm font-sans">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveItem(item.product.id, item.selectedSize, item.selectedColor)}
                  className="p-1.5 text-slate-400 hover:text-red-600 transition"
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Promo code (e.g. H2O50)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-mono uppercase focus:ring-2 focus:ring-slate-900 outline-hidden"
                />
                <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
              <button
                type="submit"
                className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold text-xs hover:bg-slate-800 transition"
              >
                Apply
              </button>
            </form>

            {promoError && <p className="text-[11px] text-red-600 font-semibold">{promoError}</p>}

            {appliedPromo && (
              <div className="flex items-center justify-between bg-emerald-100 text-emerald-900 px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-300">
                <span>Code '{appliedPromo.code}' Applied ({appliedPromo.percent}% OFF)</span>
                <button
                  onClick={() => setAppliedPromo(null)}
                  className="text-red-700 hover:underline font-normal text-[11px]"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-slate-600 font-medium">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono text-slate-900 font-bold">Rs. {subtotal.toLocaleString()}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount:</span>
                  <span className="font-mono">- Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping (Pakistan):</span>
                <span className="font-mono text-slate-900">
                  {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `Rs. ${shippingFee}`}
                </span>
              </div>

              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                <span>Grand Total:</span>
                <span className="font-mono text-amber-600">Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                onClose();
                onOpenCheckout(discountAmount, appliedPromo?.code || '');
              }}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-medium pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cash on Delivery Available Across All Pakistan</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
