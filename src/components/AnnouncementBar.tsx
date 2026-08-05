import React, { useState, useEffect } from 'react';
import { STORE_INFO } from '../data/content';
import { ChevronLeft, ChevronRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % STORE_INFO.announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + STORE_INFO.announcements.length) % STORE_INFO.announcements.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % STORE_INFO.announcements.length);
  };

  return (
    <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 select-none border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden lg:flex items-center gap-6 text-slate-300">
          <span className="flex items-center gap-1.5 hover:text-white transition">
            <Truck className="w-3.5 h-3.5 text-amber-400" />
            <span>Free Shipping &gt; Rs. 3,999</span>
          </span>
          <span className="flex items-center gap-1.5 hover:text-white transition">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cash on Delivery Available</span>
          </span>
          <span className="flex items-center gap-1.5 hover:text-white transition">
            <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
            <span>14-Day Easy Returns</span>
          </span>
        </div>

        {/* Carousel Ticker for mobile & middle display */}
        <div className="flex-1 flex items-center justify-center gap-2 text-center font-medium">
          <button
            onClick={handlePrev}
            className="p-1 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
            aria-label="Previous Announcement"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          
          <div className="h-5 overflow-hidden flex items-center justify-center min-w-[280px]">
            <span key={currentIndex} className="animate-fadeIn tracking-wide text-amber-200">
              {STORE_INFO.announcements[currentIndex]}
            </span>
          </div>

          <button
            onClick={handleNext}
            className="p-1 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
            aria-label="Next Announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-4 text-slate-300 text-[11px]">
          <span>Helpline: <strong className="text-white">{STORE_INFO.phone}</strong></span>
          <span className="bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-semibold border border-emerald-800">
            PKR (Rs.)
          </span>
        </div>
      </div>
    </div>
  );
};
