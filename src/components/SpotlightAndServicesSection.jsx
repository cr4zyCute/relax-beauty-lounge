import { useRef } from 'react';
import { SPOTLIGHT_BANNER, TREATMENT_MENU } from '../data/heroData';
import { Reveal } from './Reveal';

export function SpotlightAndServicesSection({
  onNavigateCuratedMenu,
  onSelectService,
  onBookService,
}) {
  const scrollTrackRef = useRef(null);
  const featuredServices = TREATMENT_MENU.slice(0, 5);

  const scrollCarousel = (direction) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-white text-[#181A18]">
      {/* PART 1: FULL-WIDTH BOTANICAL PINE SPOTLIGHT RIBBON WITH OVERSIZED PRODUCT CUTOUT */}
      <section
        aria-label="In-lounge skincare and beauty products"
        className="w-full max-w-full overflow-x-clip bg-white pt-12 sm:pt-14 lg:pt-16 pb-10 sm:pb-12 lg:pb-14"
      >
        <div className="relative w-full studio-spotlight-ribbon overflow-visible select-none z-20">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[84px] sm:h-[104px] lg:h-[116px] xl:h-[126px] flex items-center justify-center lg:justify-between gap-4 lg:gap-6 overflow-visible">
            {/* Left: Clean Studio Lockup */}
            <Reveal variant="left" className="hidden lg:flex flex-col items-start justify-center shrink-0 z-30">
              <span className="text-[12.5px] font-medium text-[#C5DDD4]">
                {SPOTLIGHT_BANNER.location}
              </span>
              <p className="font-display font-bold text-[26px] xl:text-[30px] tracking-[-0.03em] text-white leading-tight whitespace-nowrap">
                {SPOTLIGHT_BANNER.title} {SPOTLIGHT_BANNER.subtitle}
              </p>
            </Reveal>

            {/* Center: High-Res Beauty Products Cutout overlapping cleanly above & below without touching side labels */}
            <Reveal variant="scale" delay={100} className="relative flex items-center justify-center w-full lg:w-auto lg:flex-1 min-w-0 max-w-[460px] sm:max-w-[560px] lg:max-w-[560px] xl:max-w-[660px] h-[132px] sm:h-[164px] lg:h-[176px] xl:h-[194px] -my-6 sm:-my-7 lg:-my-8 xl:-my-9 z-30 pointer-events-auto">
              <img
                src={SPOTLIGHT_BANNER.cutoutImage}
                alt={SPOTLIGHT_BANNER.cutoutAlt}
                loading="lazy"
                decoding="async"
                onClick={() => onNavigateCuratedMenu('all')}
                className="w-full h-full object-contain floating-beauty-cutout cursor-pointer select-none"
              />
            </Reveal>

            {/* Right: Crisp Rectangular CTA */}
            <Reveal variant="right" delay={180} className="hidden lg:flex items-center shrink-0 z-30">
              <button
                type="button"
                onClick={() => onNavigateCuratedMenu('all')}
                className="px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#E7EFEA] text-[#181A18] text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {SPOTLIGHT_BANNER.ctaLabel}
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PART 2: 3.5-CARD HORIZONTAL TREATMENT CAROUSEL (NO FILTER PILLS HERE) */}
      <section
        id="signature-services"
        aria-label="Popular treatments"
        className="w-full bg-white pt-4 sm:pt-6 pb-16 sm:pb-20"
      >
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 space-y-6">
          {/* Header Row: Clean Title Left + See All & Scroll Arrows Right */}
          <Reveal variant="up" className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E5E1] pb-4">
            <h2 className="font-display font-semibold text-[28px] sm:text-[34px] tracking-[-0.025em] leading-tight text-[#181A18]">
              Popular treatments
            </h2>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateCuratedMenu('all')}
                className="px-4 py-2 rounded-[4px] border border-[#181A18] hover:bg-[#181A18] text-[#181A18] hover:text-white text-[13px] font-medium transition-colors cursor-pointer"
              >
                View all menu
              </button>

              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Previous treatments"
                  className="w-9 h-9 rounded-[4px] border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[19px]">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Next treatments"
                  className="w-9 h-9 rounded-[4px] border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[19px]">chevron_right</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Horizontal Track: 3 full cards + 4th peeking on desktop */}
          <Reveal variant="up" delay={120}>
          <div
            ref={scrollTrackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0"
          >
            {featuredServices.map((svc) => (
              <article
                key={svc.id}
                onClick={() => onSelectService(svc)}
                className="snap-start shrink-0 w-[82vw] sm:w-[46%] lg:w-[29.5%] bg-white border border-[#E2E5E1] hover:border-[#1F4B3E] rounded-[4px] overflow-hidden flex flex-col cursor-pointer transition-colors group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F6F4]">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-[#5A605B] font-medium">{svc.category}</span>
                      <span className="text-[#1F4B3E] font-medium">{svc.promoTag}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] tracking-[-0.015em] leading-snug text-[#181A18] group-hover:text-[#1F4B3E] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-[13.5px] text-[#5A605B] leading-relaxed line-clamp-2">
                      {svc.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E2E5E1] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[19px] font-bold tracking-tight text-[#181A18] tabular-nums leading-none">
                        {svc.price}
                      </p>
                      <p className="text-[11.5px] text-[#5A605B] truncate mt-1">{svc.priceNote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookService(svc);
                      }}
                      className="shrink-0 px-3.5 py-2 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[12.5px] font-medium transition-colors cursor-pointer"
                    >
                      Book now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
