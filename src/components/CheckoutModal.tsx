import React, { useState } from 'react';
import { CartItem, OrderDetails } from '../types';
import { PAKISTAN_CITIES, STORE_INFO } from '../data/content';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Banknote,
  Smartphone,
  Building2,
  Truck,
  MapPin,
  Sparkles
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderPlaced: (order: OrderDetails) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  discountAmount,
  promoCode,
  onOrderPlaced
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(PAKISTAN_CITIES[0]);
  const [paymentMethod, setPaymentMethod] = useState<OrderDetails['paymentMethod']>('COD');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= STORE_INFO.freeShippingThreshold || cart.length === 0 ? 0 : 250;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `H2O-${Math.floor(100000 + Math.random() * 900000)}`;
      const trackingNum = `PK-TC-${Math.floor(10000000 + Math.random() * 90000000)}`;

      const newOrder: OrderDetails = {
        orderId,
        customerName,
        phone,
        email: email || 'customer@h2o.pk',
        address,
        city,
        paymentMethod,
        items: [...cart],
        subtotal,
        shippingFee,
        discount: discountAmount,
        total: grandTotal,
        status: 'Order Placed',
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        trackingNumber: trackingNum
      };

      setCompletedOrder(newOrder);
      setIsSubmitting(false);
      onOrderPlaced(newOrder);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={() => !completedOrder && onClose()}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto border border-slate-200">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-amber-400 font-serif font-black text-xl tracking-wider">H2O OUTFITS</span>
            <p className="text-xs text-slate-300">Fast & Secure Checkout — Pakistan Delivery</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Completed Receipt */}
        {completedOrder ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="bg-amber-100 text-amber-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest border border-amber-300">
                Order Confirmed!
              </span>
              <h3 className="text-2xl font-black text-slate-900 font-serif mt-2">
                Thank You, {completedOrder.customerName}!
              </h3>
              <p className="text-slate-600 text-xs mt-1">
                Your order <strong className="text-slate-900 font-mono">#{completedOrder.orderId}</strong> has been successfully placed.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left text-xs space-y-3 font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Tracking Code:</span>
                <span className="font-bold text-amber-600">{completedOrder.trackingNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Address:</span>
                <span className="font-bold text-slate-800 text-right max-w-[200px] line-clamp-2">
                  {completedOrder.address}, {completedOrder.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method:</span>
                <span className="font-bold text-emerald-700">{completedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 font-sans text-sm font-black">
                <span>Total Amount:</span>
                <span className="text-amber-600">Rs. {completedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 text-left flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Dispatch Notification Sent via SMS & Email</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Your parcel will be quality checked and dispatched within 24 hours. Estimated delivery: 2–4 working days.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-slate-900 text-amber-300 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-slate-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh] space-y-6">
            
            {/* Delivery Details */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>1. Shipping Information (Pakistan)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Ahmed"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Phone Number (SMS Updates) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-600 font-semibold mb-1">Complete House Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="House / Flat #, Street, Area / Sector"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Select City *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden font-medium cursor-pointer"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-600" />
                <span>2. Choose Payment Method</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {/* COD */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                    paymentMethod === 'COD'
                      ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-300 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    {paymentMethod === 'COD' && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Cash on Delivery</span>
                    <span className="text-[10px] text-slate-500 font-normal">Pay at your doorstep</span>
                  </div>
                </button>

                {/* Easypaisa */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Easypaisa')}
                  className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                    paymentMethod === 'Easypaisa'
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Smartphone className="w-5 h-5 text-emerald-600" />
                    {paymentMethod === 'Easypaisa' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Easypaisa</span>
                    <span className="text-[10px] text-slate-500 font-normal">Mobile Wallet</span>
                  </div>
                </button>

                {/* JazzCash */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('JazzCash')}
                  className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                    paymentMethod === 'JazzCash'
                      ? 'bg-red-50 border-red-500 ring-2 ring-red-300 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Smartphone className="w-5 h-5 text-red-600" />
                    {paymentMethod === 'JazzCash' && <CheckCircle2 className="w-4 h-4 text-red-600" />}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">JazzCash</span>
                    <span className="text-[10px] text-slate-500 font-normal">Mobile Wallet</span>
                  </div>
                </button>

                {/* Debit/Credit Card */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Debit Card')}
                  className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                    paymentMethod === 'Debit Card'
                      ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-300 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <CreditCard className="w-5 h-5 text-sky-600" />
                    {paymentMethod === 'Debit Card' && <CheckCircle2 className="w-4 h-4 text-sky-600" />}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Debit / Credit Card</span>
                    <span className="text-[10px] text-slate-500 font-normal">Visa / Mastercard</span>
                  </div>
                </button>

                {/* Bank Transfer */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Bank Transfer')}
                  className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between ${
                    paymentMethod === 'Bank Transfer'
                      ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-300 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Building2 className="w-5 h-5 text-purple-600" />
                    {paymentMethod === 'Bank Transfer' && <CheckCircle2 className="w-4 h-4 text-purple-600" />}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Bank Transfer</span>
                    <span className="text-[10px] text-slate-500 font-normal">Direct IBAN</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Order Total Summary */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2 font-mono">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal:</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount ({promoCode}):</span>
                  <span>- Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charges:</span>
                <span>{shippingFee === 0 ? 'FREE' : `Rs. ${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 font-sans pt-2 border-t border-slate-200">
                <span>Payable Amount:</span>
                <span className="text-amber-600">Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 py-4 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <Truck className="w-4 h-4" />
                  <span>Confirm & Place Order (Rs. {grandTotal.toLocaleString()})</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Quality Inspected. 14-Day Easy Return & Size Exchange.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
