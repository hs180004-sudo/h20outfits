import React, { useState } from 'react';
import { SIZE_GUIDE_DATA } from '../data/content';
import { X, Ruler, Sparkles } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [genderTab, setGenderTab] = useState<'women' | 'men'>('women');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto border border-slate-200">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-lg font-serif">Pakistani Clothing Size Chart</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg transition"
            aria-label="Close size guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Gender Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setGenderTab('women')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
                genderTab === 'women' ? 'bg-slate-900 text-amber-300 shadow-md' : 'text-slate-600'
              }`}
            >
              Women's Lawn & Pret
            </button>
            <button
              onClick={() => setGenderTab('men')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
                genderTab === 'men' ? 'bg-slate-900 text-amber-300 shadow-md' : 'text-slate-600'
              }`}
            >
              Men's Kurta & Waistcoat
            </button>
          </div>

          {/* Measurement Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-amber-300 font-serif font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3">Size</th>
                  <th className="p-3">Chest / Bust</th>
                  <th className="p-3">{genderTab === 'women' ? 'Waist' : 'Shoulder'}</th>
                  <th className="p-3">{genderTab === 'women' ? 'Hips' : 'Collar'}</th>
                  <th className="p-3">Shirt Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-slate-800">
                {genderTab === 'women'
                  ? SIZE_GUIDE_DATA.women.map((row) => (
                      <tr key={row.size} className="hover:bg-amber-50/50">
                        <td className="p-3 font-bold font-sans text-slate-900">{row.size}</td>
                        <td className="p-3">{row.chest}</td>
                        <td className="p-3">{row.waist}</td>
                        <td className="p-3">{row.hips}</td>
                        <td className="p-3">{row.length}</td>
                      </tr>
                    ))
                  : SIZE_GUIDE_DATA.men.map((row) => (
                      <tr key={row.size} className="hover:bg-amber-50/50">
                        <td className="p-3 font-bold font-sans text-slate-900">{row.size}</td>
                        <td className="p-3">{row.chest}</td>
                        <td className="p-3">{row.shoulder}</td>
                        <td className="p-3">{row.collar}</td>
                        <td className="p-3">{row.length}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Need a Custom Size or Size Exchange?</p>
              <p className="text-[11px] text-amber-800 mt-0.5">
                We offer a hassle-free 14-Day size exchange policy across Pakistan. If you are between sizes, we recommend sizing up for comfortable everyday wear.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
