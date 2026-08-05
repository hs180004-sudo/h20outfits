import React from 'react';
import {
  Sparkles,
  Banknote,
  RotateCcw,
  ShieldCheck,
  Truck,
  Headphones
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: 'Premium Quality Fabric',
      desc: '100% inspected Swiss Lawn, Velvet, Micro Cotton, & Pashmina fabrics designed for durability and supreme comfort.',
      color: 'text-amber-500 bg-amber-50'
    },
    {
      icon: Banknote,
      title: 'Cash on Delivery',
      desc: 'Shop with complete peace of mind. Pay cash right at your doorstep upon receiving your parcel anywhere in Pakistan.',
      color: 'text-emerald-600 bg-emerald-50'
    },
    {
      icon: RotateCcw,
      title: '14-Day Easy Returns',
      desc: 'Size doesn’t fit? Request an effortless 14-day exchange or return with dedicated support staff.',
      color: 'text-sky-600 bg-sky-50'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payments',
      desc: '100% encrypted online payments via Visa, Mastercard, Bank Transfer, JazzCash, and Easypaisa.',
      color: 'text-purple-600 bg-purple-50'
    },
    {
      icon: Truck,
      title: 'Fast Delivery Across Pakistan',
      desc: '2–4 working days in major cities (Lahore, Karachi, Islamabad, Rawalpindi, etc.) and 3–6 days in remote areas.',
      color: 'text-rose-600 bg-rose-50'
    },
    {
      icon: Headphones,
      title: 'Customer Support 24/7',
      desc: 'Our friendly Pakistani customer care team is available via WhatsApp, Phone, and Email to assist your order.',
      color: 'text-indigo-600 bg-indigo-50'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-widest block mb-1">
            The H2O Outfits Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
            Why Choose Us
          </h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        {/* 6 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-300 hover:bg-amber-50/20 transition-all duration-300 group hover:shadow-lg"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${item.color}`}>
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif mb-2 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
