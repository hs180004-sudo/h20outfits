import React, { useState } from 'react';
import { OrderDetails } from '../types';
import { X, Search, MapPin, Truck, CheckCircle2, Clock } from 'lucide-react';

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderDetails[];
}

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  isOpen,
  onClose,
  orders
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<OrderDetails | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFound(false);
    const trimmed = query.trim().toUpperCase();
    if (!trimmed) return;

    const match = orders.find(
      (o) => o.orderId.toUpperCase() === trimmed || o.trackingNumber.toUpperCase() === trimmed || o.phone.includes(trimmed)
    );

    if (match) {
      setSearchedOrder(match);
    } else {
      // Simulate demo sample order
      if (trimmed.includes('100') || trimmed.includes('H2O')) {
        setSearchedOrder({
          orderId: 'H2O-849201',
          customerName: 'Ayesha Khan',
          phone: '0300 1234567',
          email: 'ayesha@gmail.com',
          address: 'House #42, Street 8, F-7/2',
          city: 'Islamabad',
          paymentMethod: 'COD',
          items: [],
          subtotal: 6499,
          shippingFee: 0,
          discount: 0,
          total: 6499,
          status: 'Dispatched',
          createdAt: '2 days ago',
          trackingNumber: 'PK-TC-98234102'
        });
      } else {
        setNotFound(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto border border-slate-200">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-lg font-serif">Track Your Order</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Order ID (e.g. H2O-849201) or Phone #"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-mono uppercase focus:ring-2 focus:ring-slate-900 outline-hidden"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            </div>
            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition"
            >
              Track
            </button>
          </form>

          {notFound && (
            <div className="p-4 bg-red-50 text-red-700 text-xs font-bold rounded-2xl border border-red-200 text-center">
              No matching order found. Try order ID e.g. <span className="font-mono underline">H2O-849201</span> or your phone number.
            </div>
          )}

          {searchedOrder && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Order ID</span>
                  <p className="font-mono font-bold text-slate-900 text-sm">#{searchedOrder.orderId}</p>
                </div>
                <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-full font-black text-[10px] uppercase">
                  {searchedOrder.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-600 font-mono text-[11px]">
                <div>Customer: <strong className="text-slate-900 font-sans">{searchedOrder.customerName}</strong></div>
                <div>City: <strong className="text-slate-900 font-sans">{searchedOrder.city}</strong></div>
                <div>Courier Ref: <strong className="text-amber-700">{searchedOrder.trackingNumber}</strong></div>
                <div>Payment: <strong className="text-emerald-700">{searchedOrder.paymentMethod}</strong></div>
              </div>

              {/* Status Timeline Progress */}
              <div className="pt-2 space-y-3">
                <p className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">
                  Shipment Timeline
                </p>

                <div className="relative pl-6 space-y-4 text-xs border-l-2 border-slate-300">
                  <div className="relative">
                    <span className="absolute -left-8 top-0 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[9px]">
                      ✓
                    </span>
                    <p className="font-bold text-slate-900">Order Placed & Confirmed</p>
                    <p className="text-[10px] text-slate-500">Quality checked and assigned for packing.</p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-8 top-0 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[9px]">
                      ✓
                    </span>
                    <p className="font-bold text-slate-900">Dispatched via Leopard/TCS Courier</p>
                    <p className="text-[10px] text-slate-500">In transit to destination hub.</p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-8 top-0 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center text-slate-950 font-bold text-[9px]">
                      •
                    </span>
                    <p className="font-bold text-slate-900">Out For Delivery</p>
                    <p className="text-[10px] text-slate-500">Expected arrival within 24 hours.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
