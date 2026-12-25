import { REVIEWS_SUMMARY, GOOGLE_REVIEWS } from '../data/reviewsData';
import { FloatingProductsParallax } from './FloatingProductsParallax';
import { Reveal } from './Reveal';

function GoogleLogo({ className = 'w-6 h-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-0.5 text-[#1F4B3E]" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="material-symbols-outlined text-[16px]"
          style={{
            fontVariationSettings: `'FILL' ${star <= Math.round(rating) ? 1 : 0}, 'wght' 400`,
          }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export function ReviewSection({ onNavigateReviews }) {
  // Duplicate array once for a seamless infinite horizontal loop
  const loopedReviews = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

  return (
    <section
      id="client-reviews"
      aria-label="Client reviews from Google"
      className="relative overflow-visible w-full bg-[#F5F6F4] border-t border-[#E2E5E1] py-16 sm:py-20"
    >
      <FloatingProductsParallax variant="reviews" />
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 space-y-8">
        {/* Top Summary Header with Google Logo */}
        <Reveal variant="up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2E5E1] pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <GoogleLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <h2 className="font-display font-semibold text-[28px] sm:text-[36px] tracking-[-0.025em] leading-tight text-[#181A18]">
                Client reviews from Google
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[14px] text-[#474D48]">
              <span className="font-display font-bold text-[22px] text-[#181A18] tabular-nums">
                {REVIEWS_SUMMARY.overallRating.toFixed(1)}
              </span>
              <StarRow rating={REVIEWS_SUMMARY.overallRating} />
              <span className="text-[#5A605B]">
                Based on {REVIEWS_SUMMARY.totalReviewCount} Google reviews for Mabolo Branch
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateReviews}
              className="px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Read all reviews
            </button>
            <a
              href={REVIEWS_SUMMARY.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] border border-[#181A18] hover:bg-white text-[#181A18] text-[13.5px] font-medium transition-colors"
            >
              <GoogleLogo className="w-4 h-4 shrink-0" />
              <span>Write a Google review</span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Continuous Infinite Loop Carousel of All Reviews (Pauses on Hover) */}
      <Reveal variant="up" delay={120} className="relative z-20 reviews-marquee-viewport mt-8">
        <div className="reviews-marquee-track">
          {loopedReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="shrink-0 w-[320px] sm:w-[370px] pr-5"
            >
              <article
                onClick={onNavigateReviews}
                className="h-full bg-white border border-[#E2E5E1] hover:border-[#1F4B3E] rounded-[4px] p-6 flex flex-col justify-between gap-5 transition-colors cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={review.rating} />
                    <span className="text-[12px] text-[#5A605B]">{review.date}</span>
                  </div>

                  <p className="text-[12.5px] font-medium text-[#1F4B3E]">
                    {review.treatmentNote}
                  </p>

                  <p className="text-[14px] text-[#474D48] leading-relaxed line-clamp-5">
                    {review.text}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E5E1] flex items-center justify-between gap-2">
                  <p className="font-display font-semibold text-[15px] text-[#181A18] truncate">
                    {review.author}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[#5A605B] shrink-0">
                    <GoogleLogo className="w-3.5 h-3.5" />
                    Google
                  </span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
