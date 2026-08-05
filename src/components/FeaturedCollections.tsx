import React, { useState, useMemo } from 'react';
import { CollectionTab, CategoryType, Product } from '../types';
import { ProductCard } from './ProductCard';
import { Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface FeaturedCollectionsProps {
  products: Product[];
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist
}) => {
  const [activeTab, setActiveTab] = useState<CollectionTab>('New Arrivals');
  const [sortOption, setSortOption] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('All');

  const tabs: { label: CollectionTab; badge?: string }[] = [
    { label: 'New Arrivals', badge: 'Hot' },
    { label: 'Trending Now' },
    { label: 'Best Sellers', badge: 'Popular' },
    { label: 'Limited Edition' },
    { label: 'Summer Collection' },
    { label: 'Winter Collection' }
  ];

  // Filter products based on Category, Tab, and Size
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (selectedCategory === 'Sale') {
        if (!p.discountPercentage || p.discountPercentage < 30) return false;
      } else if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }

      // Tab match
      const matchesTab = p.tags.includes(activeTab) || (activeTab === 'New Arrivals' && p.isNewArrival) || (activeTab === 'Best Sellers' && p.isBestSeller);
      if (!matchesTab) return false;

      // Size match
      if (selectedSizeFilter !== 'All') {
        if (!p.sizes.includes(selectedSizeFilter as any)) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, selectedCategory, activeTab, selectedSizeFilter, sortOption]);

  return (
    <section id="featured-collections" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated For You</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
            Featured Collections
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Explore Pakistan's finest embroidered Lawn, Royal Velvet, Menswear, and Western Co-Ords.
          </p>
        </div>

        {/* Collection Filter Tabs */}
        <div className="flex items-center justify-center overflow-x-auto pb-4 gap-2 no-scrollbar mb-8">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-slate-900 text-amber-300 shadow-md scale-105'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-black ${
                    isActive ? 'bg-amber-400 text-slate-950' : 'bg-red-500 text-white'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Category & Sorting Toolbar */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          
          {/* Left: Category filter indicator */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-500">Active Filter:</span>
            <span className="bg-slate-900 text-amber-300 px-3 py-1 rounded-lg font-bold">
              {selectedCategory}
            </span>
            {selectedCategory !== 'All' && (
              <button
                onClick={() => onSelectCategory('All')}
                className="text-red-600 hover:underline font-bold text-[11px]"
              >
                Clear Category
              </button>
            )}
          </div>

          {/* Right: Size Filter & Sort By Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Size Filter */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 font-medium">Size:</span>
              <select
                value={selectedSizeFilter}
                onChange={(e) => setSelectedSizeFilter(e.target.value)}
                aria-label="Filter by Size"
                className="bg-transparent text-slate-800 font-bold outline-hidden cursor-pointer"
              >
                <option value="All">All Sizes</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 font-medium">Sort:</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                aria-label="Sort products"
                className="bg-transparent text-slate-800 font-bold outline-hidden cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                isWishlisted={wishlistIds.includes(prod.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <p className="text-lg font-bold text-slate-700 font-serif">No products found matching filters</p>
            <p className="text-sm text-slate-500 mt-1">Try switching tabs or resetting category filters.</p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setSelectedSizeFilter('All');
                setActiveTab('New Arrivals');
              }}
              className="mt-4 bg-slate-900 text-amber-300 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
