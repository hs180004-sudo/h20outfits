import React, { useState } from 'react';
import { Product } from '../types';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Ruler,
  Check,
  Share2,
  Sparkles
} from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
  onInstantCheckout: (product: Product, size: string, color: string, qty: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onOpenSizeGuide: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onInstantCheckout,
  isWishlisted,
  onToggleWishlist,
  onOpenSizeGuide
}) => {
  if (!product) return null;

  const [selectedImg, setSelectedImg] = useState<string>(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState<number>(1);
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row border border-slate-200 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-slate-100 text-slate-700 hover:text-slate-900 rounded-full shadow-md transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Gallery */}
        <div className="w-full md:w-1/2 bg-slate-100 p-6 flex flex-col justify-between">
          <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden shadow-inner bg-slate-200">
            <img
              src={selectedImg}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.discountPercentage && (
              <span className="absolute top-3 left-3 bg-red-600 text-white font-black text-xs px-3 py-1 rounded-lg uppercase tracking-wider">
                FLAT {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 mt-4 overflow-x-auto no-scrollbar pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(img)}
                  className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImg === img ? 'border-amber-500 ring-2 ring-amber-300' : 'border-slate-300 opacity-70'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Product Info */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 flex flex-col justify-between">
          <div>
            {/* Category & Fabric Tag */}
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-amber-700">
              <span className="uppercase tracking-wider">{product.category}</span>
              <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-300">
                {product.fabric}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold font-serif text-slate-900 mt-2 leading-tight">
              {product.name}
            </h2>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-2 mt-2 text-xs">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-slate-800">{product.rating}</span>
              <span className="text-slate-400">({product.reviewsCount} customer reviews)</span>
            </div>

            {/* Price Box */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-black text-slate-900 font-sans">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="ml-3 text-sm text-slate-400 line-through font-normal">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                Cash on Delivery
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-xs sm:text-sm mt-4 leading-relaxed">
              {product.description}
            </p>

            {/* Specifications List */}
            {product.details && (
              <div className="mt-4 space-y-1.5 text-xs text-slate-700 bg-amber-50/50 p-3.5 rounded-xl border border-amber-200">
                <p className="font-bold text-slate-900 uppercase text-[11px] mb-1">
                  Package Details:
                </p>
                {product.details.map((detail, idx) => (
                  <p key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    <span>{detail}</span>
                  </p>
                ))}
              </div>
            )}

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Select Size:
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-xs text-amber-700 font-bold hover:underline flex items-center gap-1"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Chart Guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                      selectedSize === size
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-4">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-2">
                  Select Color: <span className="text-amber-700 font-semibold">{selectedColor}</span>
                </span>
                <div className="flex items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        selectedColor === c.name ? 'ring-2 ring-slate-900 ring-offset-2 scale-110' : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-200 font-bold rounded-l-xl transition"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-slate-900 font-mono">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1.5 text-slate-700 hover:bg-slate-200 font-bold rounded-r-xl transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Actions & Buttons */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              {/* Add to Cart */}
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor, quantity);
                }}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-amber-300 py-3.5 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart</span>
              </button>

              {/* Instant Buy Now COD */}
              <button
                onClick={() => {
                  onInstantCheckout(product, selectedSize, selectedColor, quantity);
                }}
                className="flex-1 bg-amber-400 hover:bg-amber-300 text-slate-950 py-3.5 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Buy Now (COD)</span>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition ${
                  isWishlisted
                    ? 'bg-red-500 text-white border-red-500'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
                title="Toggle Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="p-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition"
                title="Share product link"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-500 pt-2 text-center">
              <div className="flex items-center justify-center gap-1">
                <Truck className="w-3.5 h-3.5 text-amber-600" />
                <span>2–4 Days Delivery</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cash on Delivery</span>
              </div>
              <div className="flex items-center justify-center gap-1">
                <RotateCcw className="w-3.5 h-3.5 text-sky-600" />
                <span>14-Day Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
