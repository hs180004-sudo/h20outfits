import React, { useState } from 'react';
import { PolicyType } from '../types';
import { STORE_INFO } from '../data/content';
import {
  Droplets,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Truck,
  MapPin,
  Send,
  CheckCircle2,
  Heart
} from 'lucide-react';

interface FooterProps {
  onOpenPolicy: (policy: PolicyType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Card */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-[11px]">
              Join H2O Outfits VIP Club
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-serif text-white">
              Get <span className="text-amber-400">Rs. 500 OFF</span> Your First Order
            </h3>
            <p className="text-slate-300 text-xs">
              Subscribe for exclusive lawn drops, festive sales, and VIP Pakistani fashion alerts.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full sm:w-72 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs placeholder-slate-500 focus:ring-2 focus:ring-amber-400 outline-hidden font-mono"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute right-3 top-3.5" />
            </div>

            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition shadow-lg shrink-0 flex items-center justify-center gap-2"
            >
              {subscribed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                  <span>Subscribed!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Subscribe Now</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* 4 Column Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-slate-950">
                <Droplets className="w-5 h-5 fill-slate-950" />
              </div>
              <span className="text-xl font-black font-serif text-white tracking-wider">H2O OUTFITS</span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              {STORE_INFO.aboutUs.slice(0, 180)}...
            </p>

            <div className="pt-2 space-y-2 text-xs font-mono text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{STORE_INFO.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{STORE_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>{STORE_INFO.workingHours}</span>
              </p>
            </div>
          </div>

          {/* Col 2: Customer Care */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs font-serif border-l-2 border-amber-400 pl-2">
              Customer Support
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => onOpenPolicy('about')}
                  className="hover:text-amber-300 transition"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('contact')}
                  className="hover:text-amber-300 transition"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-amber-300 transition">
                  Frequently Asked Questions (FAQs)
                </a>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('trackOrder')}
                  className="hover:text-amber-300 transition text-amber-400 font-bold flex items-center gap-1"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Track Your Order</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('sizeGuide')}
                  className="hover:text-amber-300 transition"
                >
                  Pakistani Size Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Policies */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs font-serif border-l-2 border-amber-400 pl-2">
              Store Policies
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-amber-300 transition"
                >
                  Shipping & Delivery Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('returns')}
                  className="hover:text-amber-300 transition"
                >
                  14-Day Return Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('exchanges')}
                  className="hover:text-amber-300 transition"
                >
                  Size Exchange Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-amber-300 transition"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-amber-300 transition"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Shipping & Payment Badges */}
          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs font-serif border-l-2 border-amber-400 pl-2">
              Payment & Dispatch
            </h4>
            
            <p className="text-slate-400 text-xs">
              We deliver to over 100+ cities in Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, & Peshawar.
            </p>

            <div className="space-y-2 pt-1">
              <p className="text-[10px] font-bold uppercase text-slate-500">Accepted Payment Methods</p>
              <div className="flex flex-wrap gap-2 text-[11px] font-bold text-slate-300">
                <span className="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded text-emerald-400">Cash on Delivery</span>
                <span className="bg-slate-900 border border-slate-700 px-2 py-1 rounded">Easypaisa</span>
                <span className="bg-slate-900 border border-slate-700 px-2 py-1 rounded">JazzCash</span>
                <span className="bg-slate-900 border border-slate-700 px-2 py-1 rounded">Visa / Master</span>
                <span className="bg-slate-900 border border-slate-700 px-2 py-1 rounded">Bank Transfer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
          <p>© 2026 {STORE_INFO.brandName}. All Rights Reserved. Premium Pakistani Fashion.</p>

          <p className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for fashion lovers across Pakistan</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
