import { useState, useMemo } from 'react';
import { REVIEWS_SUMMARY, GOOGLE_REVIEWS } from '../data/reviewsData';
import { Reveal } from './Reveal';

const TOPIC_FILTERS = ['All', 'HIFU', 'Diode laser', 'Facial', 'Nails', 'Staff'];

function StarRow({ rating, size = 16 }) {
  return (
    <div className="flex items-center gap-0.5 text-[#1F4B3E]" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="material-symbols-outlined"
          style={{
            fontSize: `${size}px`,
            fontVariationSettings: `'FILL' ${star <= Math.round(rating) ? 1 : 0}, 'wght' 400`,
          }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export function ReviewsPage({ onBackHome, onNavigateBooking }) {
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [userReviews, setUserReviews] = useState([]);
  const [authorName, setAuthorName] = useState('');
  const [treatmentName, setTreatmentName] = useState('');
  const [ratingValue, setRatingValue] = useState(5);
  const [reviewBody, setReviewBody] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const allReviews = useMemo(() => [...userReviews, ...GOOGLE_REVIEWS], [userReviews]);

  const filteredReviews = useMemo(() => {
    if (selectedTopic === 'All') return allReviews;
    return allReviews.filter((r) => r.topic === selectedTopic);
  }, [allReviews, selectedTopic]);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewBody.trim()) return;
    const newEntry = {
      id: `local-${Date.now()}`,
      author: authorName.trim(),
      rating: ratingValue,
      date: 'Just now',
      topic: 'Facial',
      treatmentNote: treatmentName.trim() || 'Mabolo Branch Visit',
      text: reviewBody.trim(),
      ownerReply: null,
      isLocalSubmission: true,
    };
    setUserReviews((prev) => [newEntry, ...prev]);
    setAuthorName('');
    setTreatmentName('');
    setRatingValue(5);
    setReviewBody('');
    setSelectedTopic('All');
    setSubmittedNotice(true);
  };

  return (
    <section
      id="reviews-page"
      aria-label="Client reviews"
      className="w-full bg-[#F5F6F4] text-[#181A18] min-h-[80vh]"
    >
      {/* Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to home"
            className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>

          <div className="flex items-center gap-2 text-[13px]">
            <button
              type="button"
              onClick={onBackHome}
              className="text-[#5A605B] hover:text-[#181A18] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-[#B8BEB9]">/</span>
            <span className="text-[#181A18] font-medium">Reviews</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14 space-y-10">
        {/* Rating Breakdown & Summary */}
        <Reveal variant="up" className="bg-white border border-[#E2E5E1] rounded-[4px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <h1 className="font-display font-bold text-[32px] sm:text-[38px] tracking-[-0.025em] leading-tight text-[#181A18]">
              Client reviews
            </h1>
            <div className="flex items-center gap-3">
              <span className="font-display font-bold text-[44px] leading-none text-[#181A18] tabular-nums">
                {REVIEWS_SUMMARY.overallRating.toFixed(1)}
              </span>
              <div className="space-y-1">
                <StarRow rating={REVIEWS_SUMMARY.overallRating} size={18} />
                <p className="text-[13px] text-[#5A605B]">
                  {REVIEWS_SUMMARY.totalReviewCount} Google reviews
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={REVIEWS_SUMMARY.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13px] font-medium transition-colors"
              >
                Write a review on Google
              </a>
              <button
                type="button"
                onClick={onNavigateBooking}
                className="px-4 py-2 rounded-[4px] border border-[#181A18] hover:bg-[#F5F6F4] text-[#181A18] text-[13px] font-medium transition-colors cursor-pointer"
              >
                Book a visit
              </button>
            </div>
          </div>

          {/* Star Distribution Bars */}
          <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 lg:border-l lg:border-r border-[#E2E5E1] pt-5 lg:pt-0 lg:px-8">
            {REVIEWS_SUMMARY.distribution.map((row) => {
              const pct = Math.round((row.count / REVIEWS_SUMMARY.totalReviewCount) * 100);
              return (
                <div key={row.stars} className="flex items-center gap-3 text-[13px]">
                  <span className="w-10 font-medium text-[#181A18] tabular-nums">
                    {row.stars} star
                  </span>
                  <div className="flex-1 h-2 bg-[#F5F6F4] rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-[#1F4B3E]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[#5A605B] tabular-nums">{row.count}</span>
                </div>
              );
            })}
          </div>

          {/* Most Mentioned Topics on Google */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[13px] font-semibold text-[#181A18]">
              Frequently mentioned on Google
            </p>
            <div className="flex flex-wrap gap-2">
              {REVIEWS_SUMMARY.topMentions.map((item) => (
                <span
                  key={item.label}
                  className="px-3 py-1.5 rounded-[4px] bg-[#F5F6F4] border border-[#E2E5E1] text-[12.5px] text-[#181A18]"
                >
                  {item.label} ({item.count})
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Filter Bar + Reviews Feed & Feedback Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Filtered Reviews List */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {TOPIC_FILTERS.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`px-3.5 py-1.5 rounded-[4px] text-[13px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F4B3E] text-white border-[#1F4B3E]'
                          : 'bg-white text-[#181A18] border-[#E2E5E1] hover:border-[#181A18]'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
              <span className="text-[13px] text-[#5A605B] tabular-nums">
                Showing {filteredReviews.length} reviews
              </span>
            </div>

            <div className="space-y-4">
              {filteredReviews.map((review, idx) => (
                <Reveal key={review.id} variant="up" delay={Math.min(idx, 4) * 60}>
                  <article className="bg-white border border-[#E2E5E1] rounded-[4px] p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display font-semibold text-[17px] text-[#181A18]">
                        {review.author}
                      </h2>
                      <p className="text-[12.5px] text-[#1F4B3E] font-medium mt-0.5">
                        {review.treatmentNote}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <StarRow rating={review.rating} />
                      <span className="text-[12.5px] text-[#5A605B]">{review.date}</span>
                    </div>
                  </div>

                  <p className="text-[14.5px] text-[#474D48] leading-relaxed">{review.text}</p>

                  {review.ownerReply && (
                    <div className="bg-[#F5F6F4] border-l-2 border-[#1F4B3E] px-4 py-3 text-[13px] text-[#474D48] space-y-1">
                      <p className="font-semibold text-[#181A18]">
                        Response from Let&apos;s Relax Beauty Lounge
                      </p>
                      <p>{review.ownerReply}</p>
                    </div>
                  )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right 4 Cols: Share Your Experience Form */}
          <Reveal variant="right" delay={120} as="aside" className="lg:col-span-4 bg-white border border-[#E2E5E1] rounded-[4px] p-6 space-y-5 lg:sticky lg:top-20">
            <div>
              <h2 className="font-display font-semibold text-[20px] text-[#181A18]">
                Share your visit
              </h2>
              <p className="text-[13.5px] text-[#5A605B] mt-1">
                Leave feedback from your Mabolo visit or post directly on our Google Maps listing.
              </p>
            </div>

            {submittedNotice && (
              <div className="bg-[#E7EFEA] border border-[#1F4B3E]/30 rounded-[4px] p-3.5 text-[13px] text-[#181A18]">
                Your review has been added to the top of the list.
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="review-author"
                  className="block text-[13px] font-medium text-[#181A18]"
                >
                  Your name
                </label>
                <input
                  id="review-author"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Maria Santos"
                  className="w-full h-[42px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="review-treatment"
                  className="block text-[13px] font-medium text-[#181A18]"
                >
                  Treatment availed
                </label>
                <input
                  id="review-treatment"
                  type="text"
                  value={treatmentName}
                  onChange={(e) => setTreatmentName(e.target.value)}
                  placeholder="HIFU, Diode Laser, Gel Manicure..."
                  className="w-full h-[42px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[13px] font-medium text-[#181A18]">Rating</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingValue(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 text-[#1F4B3E] cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-[24px]"
                        style={{
                          fontVariationSettings: `'FILL' ${star <= ratingValue ? 1 : 0}, 'wght' 400`,
                        }}
                      >
                        star
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="review-text"
                  className="block text-[13px] font-medium text-[#181A18]"
                >
                  Your review
                </label>
                <textarea
                  id="review-text"
                  rows={4}
                  required
                  value={reviewBody}
                  onChange={(e) => setReviewBody(e.target.value)}
                  placeholder="Share how your session went."
                  className="w-full p-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Post review
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
