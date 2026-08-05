import React, { useState } from 'react';
import { STORE_INFO } from '../data/content';
import { Mail, Phone, Clock, Send, MapPin, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 3000);
  };

  return (
    <section id="contact-section" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Info */}
          <div className="space-y-6">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-widest bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
              Get In Touch
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-black font-serif tracking-tight text-white">
              Contact Us
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
              Have questions regarding your order status, size exchange, or fabric details? Our dedicated support team is ready to assist you.
            </p>

            <div className="space-y-4 pt-2 text-xs sm:text-sm">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs font-semibold">Email Support</p>
                  <a href={`mailto:${STORE_INFO.email}`} className="font-mono font-bold text-white hover:text-amber-300">
                    {STORE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs font-semibold">Helpline & WhatsApp</p>
                  <a href={`tel:${STORE_INFO.phone}`} className="font-mono font-bold text-white hover:text-amber-300">
                    {STORE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                <Clock className="w-5 h-5 text-sky-400 shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs font-semibold">Working Hours</p>
                  <p className="font-bold text-white">{STORE_INFO.workingHours}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                <MapPin className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <p className="text-slate-400 text-xs font-semibold">Nationwide Operations</p>
                  <p className="font-bold text-white">Fulfillment Hubs in Lahore & Karachi, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="bg-white text-slate-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200">
            <h3 className="text-2xl font-black font-serif text-slate-900 mb-2">Send Message</h3>
            <p className="text-slate-600 text-xs mb-6">
              Fill out the form below and our team will get back to you within 2 hours.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-bold text-sm font-serif">Message Received!</p>
                <p className="text-xs text-emerald-800">
                  Thank you for reaching out. A representative will contact your phone or email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ayesha Khan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="0300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Message / Query *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your inquiry or order details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
