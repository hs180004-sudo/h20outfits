import React, { useState } from 'react';
import { Review } from '../types';
import { REVIEWS } from '../data/content';
import { Star, CheckCircle2, MessageSquarePlus, Sparkles } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newCity, setNewCity] = useState('Lahore');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const created: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      city: newCity,
      rating: newRating,
      comment: newComment,
      date: 'Just now',
      verified: true
    };

    setReviewsList([created, ...reviewsList]);
    setNewAuthor('');
    setNewComment('');
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowAddReview(false);
    }, 2000);
  };

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Buyers across Pakistan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
              Customer Reviews
            </h2>
          </div>

          <button
            onClick={() => setShowAddReview(!showAddReview)}
            className="bg-slate-900 hover:bg-slate-800 text-amber-300 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 self-start md:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write A Review</span>
          </button>
        </div>

        {/* Add Review Form Overlay */}
        {showAddReview && (
          <form
            onSubmit={handleAddReview}
            className="mb-10 bg-white p-6 rounded-2xl border border-slate-300 shadow-xl space-y-4 max-w-xl mx-auto animate-fadeIn"
          >
            <h3 className="font-bold text-slate-900 text-lg font-serif">Write Your Verified Feedback</h3>
            
            {submitSuccess && (
              <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2 border border-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Thank you! Your review has been published.</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fatima Z."
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-hidden focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">City</label>
                <input
                  type="text"
                  placeholder="e.g. Islamabad"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-hidden focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-xs mb-1">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 text-amber-400 hover:scale-125 transition"
                  >
                    <Star className={`w-6 h-6 ${star <= newRating ? 'fill-amber-400' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-xs mb-1">Your Review *</label>
              <textarea
                required
                rows={3}
                placeholder="Share your experience with fabric quality, sizing, and delivery speed..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs outline-hidden focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-amber-400 hover:bg-amber-300 text-slate-950 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowAddReview(false)}
                className="px-4 bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 text-sm italic font-serif leading-relaxed mb-4">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 text-sm font-sans flex items-center gap-1.5">
                    <span>— {rev.author}</span>
                    {rev.city && <span className="text-slate-400 font-normal text-xs">({rev.city})</span>}
                  </p>
                </div>

                {rev.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Verified Buyer</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
