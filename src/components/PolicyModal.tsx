import React from 'react';
import { PolicyType } from '../types';
import { POLICIES, STORE_INFO } from '../data/content';
import { X, FileText, CheckCircle2 } from 'lucide-react';

interface PolicyModalProps {
  policyType: PolicyType | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType || policyType === 'trackOrder' || policyType === 'sizeGuide') return null;

  let title = '';
  let paragraphs: string[] = [];

  if (policyType === 'shipping') {
    title = POLICIES.shipping.title;
    paragraphs = POLICIES.shipping.content;
  } else if (policyType === 'returns') {
    title = POLICIES.returns.title;
    paragraphs = POLICIES.returns.content;
  } else if (policyType === 'exchanges') {
    title = POLICIES.exchanges.title;
    paragraphs = POLICIES.exchanges.content;
  } else if (policyType === 'privacy') {
    title = POLICIES.privacy.title;
    paragraphs = POLICIES.privacy.content;
  } else if (policyType === 'terms') {
    title = POLICIES.terms.title;
    paragraphs = POLICIES.terms.content;
  } else if (policyType === 'about') {
    title = 'About H2O OUTFITS';
    paragraphs = STORE_INFO.aboutUs.split('\n\n');
  }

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
            <FileText className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-lg font-serif">{title}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-4 max-h-[70vh] overflow-y-auto text-slate-700 text-xs sm:text-sm leading-relaxed">
          {paragraphs.map((p, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="font-medium text-slate-800">{p}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 font-mono">
            <p>For additional inquiries or support, reach out to us at:</p>
            <p className="font-bold text-slate-900 mt-1">Email: {STORE_INFO.email}</p>
            <p className="font-bold text-slate-900">Phone/WhatsApp: {STORE_INFO.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
