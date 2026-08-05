import React from 'react';
import { CategoryType } from '../types';
import mensImg from '../assets/images/h2o_mens_collection_1785933471463.jpg';
import { Tag, Sparkles } from 'lucide-react';

interface CategoriesGridProps {
  onSelectCategory: (category: CategoryType) => void;
  selectedCategory: CategoryType;
}

interface CategoryCardItem {
  title: CategoryType;
  subtitle: string;
  image: string;
  badge?: string;
  isSale?: boolean;
}

export const CategoriesGrid: React.FC<CategoriesGridProps> = ({
  onSelectCategory,
  selectedCategory
}) => {
  const categoriesList: CategoryCardItem[] = [
    {
      title: "Women's Collection",
      subtitle: 'Luxury Lawn, Velvet & Festive Suits',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
      badge: 'Bestseller'
    },
    {
      title: "Men's Collection",
      subtitle: 'Cotton Kurtas, Shalwar & Waistcoats',
      image: mensImg,
      badge: 'New'
    },
    {
      title: 'Eastern Wear',
      subtitle: '3-Piece Suits, Anarkali & Tunics',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Co-Ord Sets',
      subtitle: 'Modern Linen & Cotton 2-Piece Sets',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
      badge: 'Trending'
    },
    {
      title: 'Maxi Dresses',
      subtitle: 'Flowing Floral & Silk Evening Maxis',
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Western Wear',
      subtitle: 'Power Blazers, Shirts & Trousers',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Hoodies',
      subtitle: 'Heavyweight Fleece & Streetwear',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Tracksuits',
      subtitle: 'Comfy Terry Cotton Active Sets',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Accessories',
      subtitle: 'Pashmina Shawls & Handcrafted Juttis',
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Sale',
      subtitle: 'Unbeatable Flat 50% Discounts',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600',
      badge: 'FLAT 50% OFF',
      isSale: true
    }
  ];

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Explore Collections</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 font-serif tracking-tight">
              Shop By Category
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md">
            Discover curated Pakistani fashion for every mood, season, and celebration.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {categoriesList.map((cat) => {
            const isSelected = selectedCategory === cat.title;

            return (
              <div
                key={cat.title}
                onClick={() => onSelectCategory(cat.title)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1 shadow-xs hover:shadow-xl border ${
                  isSelected
                    ? 'ring-4 ring-amber-400 border-amber-400 scale-[1.02]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Aspect ratio container */}
                <div className="aspect-4/5 w-full bg-slate-200 relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${
                    cat.isSale
                      ? 'from-red-950/90 via-slate-900/40 to-transparent'
                      : 'from-slate-950/85 via-slate-950/30 to-transparent'
                  }`} />

                  {/* Top Badge */}
                  {cat.badge && (
                    <div className="absolute top-2 left-2 z-10">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md ${
                        cat.isSale
                          ? 'bg-red-600 text-white animate-bounce'
                          : 'bg-amber-400 text-slate-950'
                      }`}>
                        {cat.badge}
                      </span>
                    </div>
                  )}

                  {/* Card Label */}
                  <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white z-10">
                    <h3 className="font-bold text-sm sm:text-base font-serif tracking-wide leading-tight group-hover:text-amber-300 transition-colors flex items-center gap-1">
                      {cat.isSale && <Tag className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{cat.title}</span>
                    </h3>
                    <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
