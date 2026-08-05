import React from 'react';
import { CategoryType } from '../types';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';
import heroBannerImg from '../assets/images/h2o_hero_banner_1785933453560.jpg';

interface HeroProps {
  onShopNow: (cat?: CategoryType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      {/* Hero Visual Container */}
      <div className="relative min-h-[520px] lg:min-h-[620px] flex items-center">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBannerImg}
            alt="H2O Outfits New Collection 2026"
            className="w-full h-full object-cover object-top opacity-55 scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-6">
            
            {/* Offer Pill */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-black uppercase tracking-widest shadow-lg animate-pulse">
              <Sparkles className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>FLAT 50% OFF — Limited Time Offer</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-tight text-white drop-shadow-md">
              New Collection <span className="text-amber-400 italic">2026</span>
            </h1>

            {/* Tagline & Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed max-w-xl">
              Shop the Latest Fashion Trends. Premium Pakistani Lawn, Velvet, Co-Ords, and Kurta Sets designed for everyday elegance and festive celebrations.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-medium text-slate-300 border-l-2 border-amber-500 pl-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>100% Quality Checked Fabric</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Cash on Delivery Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>2–4 Working Days Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>14-Day Easy Size Exchange</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onShopNow('All')}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-xl flex items-center gap-3 group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onShopNow('Sale')}
                className="bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 px-6 py-4 rounded-xl font-bold text-sm tracking-wide transition-all backdrop-blur-md flex items-center gap-2"
              >
                <span>Explore 50% Off Sale</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Strip below Hero */}
      <div className="border-t border-slate-800 bg-slate-900/90 py-5 px-4 text-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 p-2">
            <Truck className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">Fast Nationwide Delivery</p>
              <p className="text-[11px] text-slate-400">2-4 working days major cities</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 p-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">Cash on Delivery</p>
              <p className="text-[11px] text-slate-400">Pay when you receive parcel</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 p-2">
            <RefreshCw className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">14-Day Easy Return</p>
              <p className="text-[11px] text-slate-400">Hassle-free size exchange</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 p-2">
            <Award className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">Premium Fabric</p>
              <p className="text-[11px] text-slate-400">Inspected & quality checked</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
