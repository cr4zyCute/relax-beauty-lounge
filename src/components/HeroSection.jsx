import { useState, useEffect, useRef, useCallback } from 'react';
import { HERO_SLIDES, HERO_FEATURE_CARDS } from '../data/heroData';
import { Reveal } from './Reveal';

export function HeroSection({ onSelectFeature, externalSlideIndex, onSlideChange }) {
  const totalSlides = HERO_SLIDES.length;
  const renderedSlides =
    totalSlides > 1
      ? [HERO_SLIDES[totalSlides - 1], ...HERO_SLIDES, HERO_SLIDES[0]]
      : HERO_SLIDES;

  const [trackIndex, setTrackIndex] = useState(totalSlides > 1 ? 1 : 0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef(null);

  const currentSlideIndex =
    totalSlides > 1 ? (trackIndex - 1 + totalSlides) % totalSlides : 0;

  useEffect(() => {
    if (
      typeof externalSlideIndex === 'number' &&
      externalSlideIndex >= 0 &&
      externalSlideIndex < totalSlides
    ) {
      setTransitionEnabled(true);
      setTrackIndex(totalSlides > 1 ? externalSlideIndex + 1 : 0);
    }
  }, [externalSlideIndex, totalSlides]);

  const handleNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setTransitionEnabled(true);
    setTrackIndex((prev) => prev + 1);
  }, [totalSlides]);

  const handlePrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setTransitionEnabled(true);
    setTrackIndex((prev) => prev - 1);
  }, [totalSlides]);

  const handleGoToSlide = useCallback(
    (idx) => {
      setTransitionEnabled(true);
      setTrackIndex(totalSlides > 1 ? idx + 1 : 0);
      if (onSlideChange) onSlideChange(idx);
    },
    [totalSlides, onSlideChange]
  );

  const handleTrackTransitionEnd = () => {
    if (totalSlides <= 1) return;
    if (trackIndex === 0) {
      setTransitionEnabled(false);
      setTrackIndex(totalSlides);
    } else if (trackIndex === totalSlides + 1) {
      setTransitionEnabled(false);
      setTrackIndex(1);
    }
  };

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(handleNextSlide, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides, handleNextSlide]);

  useEffect(() => {
    if (!transitionEnabled) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitionEnabled(true));
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [transitionEnabled]);

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNextSlide();
      else handlePrevSlide();
    }
  };

  return (
    <>
      {/* FULL-WIDTH PROMO BANNER SLIDER */}
      <section
        id="hero-slider"
        aria-roledescription="carousel"
        aria-label="Current promotions"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full aspect-[1440/470] min-h-[205px] overflow-hidden bg-[#181A18] text-white select-none cursor-grab active:cursor-grabbing"
      >
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous promotion"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-[4px] bg-[#181A18]/55 hover:bg-[#1F4B3E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next promotion"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-[4px] bg-[#181A18]/55 hover:bg-[#1F4B3E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </>
        )}

        <div className="hero-slider-viewport !absolute inset-0 z-20">
          <div
            className="hero-slider-track"
            onTransitionEnd={handleTrackTransitionEnd}
            style={{
              transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
              transition: transitionEnabled ? undefined : 'none',
            }}
          >
            {renderedSlides.map((slide, idx) => {
              const isSlideActive = idx === trackIndex;
              return (
                <div
                  key={`${slide.id}-track-${idx}`}
                  aria-hidden={!isSlideActive}
                  className="hero-slider-slide flex items-center"
                >
                  <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#181A18]">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      loading={idx <= 1 || isSlideActive ? 'eager' : 'lazy'}
                      decoding="async"
                      style={{ objectPosition: slide.imagePosition || 'center center' }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/35 to-transparent" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Slide Dots */}
        {totalSlides > 1 && (
          <div
            className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
            role="tablist"
            aria-label="Promotion slides"
          >
            {HERO_SLIDES.map((s, idx) => {
              const isCurrent = idx === currentSlideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Slide ${idx + 1}: ${s.title}`}
                  onClick={() => handleGoToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-6 bg-white'
                      : 'w-2 bg-white/50 hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* 3-COLUMN EDGE-TO-EDGE FEATURE STRIP */}
      <section
        aria-label="Mabolo branch services"
        className="w-full bg-white border-b border-[#E2E5E1]"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-0">
          {HERO_FEATURE_CARDS.map((card, idx) => {
            const borderClasses =
              idx < 2 ? 'border-b md:border-b-0 md:border-r border-white' : '';

            return (
              <Reveal key={card.id} variant="up" delay={idx * 90} className="h-full">
                <a
                  id={card.id}
                  href={`#${card.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectFeature(card);
                  }}
                  className={`relative group h-[210px] sm:h-[240px] lg:h-[260px] overflow-hidden ${borderClasses} block focus:outline-none cursor-pointer`}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 feature-photo-scrim" />
                  <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between z-10">
                    <span className="self-start px-2.5 py-1 rounded-[3px] bg-white/95 text-[#181A18] text-[12px] font-medium">
                      {card.label}
                    </span>

                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-[23px] sm:text-[26px] tracking-[-0.02em] text-white leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-[13.5px] text-white/90 leading-snug max-w-sm">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
