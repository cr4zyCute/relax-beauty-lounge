import { useEffect, useRef } from 'react';

// Layered, crisp skincare, nail, and lash products rendered with overflow-visible at z-10
// (above section backgrounds, behind z-20 content) so products are NEVER sliced at section borders.
const ABOUT_PRODUCTS = [
  {
    src: '/images/floating/vitamin-c-serum.png',
    left: '2%',
    top: '8%',
    width: '92px',
    rotate: '-11deg',
    opacity: 0.5,
    speed: 0.34,
  },
  {
    src: '/images/floating/whitening-cream.png',
    left: '2.5%',
    top: '64%',
    width: '104px',
    rotate: '10deg',
    opacity: 0.44,
    speed: -0.32,
  },
  {
    src: '/images/floating/korean-sheet-mask.png',
    left: '17%',
    top: '72%',
    width: '122px',
    rotate: '-8deg',
    opacity: 0.34,
    speed: -0.26,
  },
  {
    src: '/images/floating/ampoule-serum.png',
    left: '35%',
    top: '6%',
    width: '60px',
    rotate: '14deg',
    opacity: 0.42,
    speed: 0.4,
  },
  {
    src: '/images/floating/facial-cream.png',
    left: '45%',
    top: '66%',
    width: '120px',
    rotate: '7deg',
    opacity: 0.44,
    speed: -0.24,
  },
  {
    src: '/images/floating/anti-age-kit.png',
    left: '61%',
    top: '4%',
    width: '146px',
    rotate: '-6deg',
    opacity: 0.32,
    speed: 0.22,
  },
  {
    src: '/images/floating/bb-glow-kit.png',
    right: '8%',
    top: '68%',
    width: '138px',
    rotate: '9deg',
    opacity: 0.38,
    speed: -0.3,
  },
  {
    src: '/images/floating/skin-rejuvenation.png',
    right: '2.5%',
    top: '12%',
    width: '84px',
    rotate: '12deg',
    opacity: 0.5,
    speed: 0.38,
  },
];

const REVIEWS_PRODUCTS = [
  {
    src: '/images/floating/whitening-serum.png',
    left: '2%',
    top: '10%',
    width: '94px',
    rotate: '10deg',
    opacity: 0.48,
    speed: 0.34,
  },
  {
    src: '/images/floating/nail-care-box.png',
    left: '14%',
    top: '66%',
    width: '110px',
    rotate: '-9deg',
    opacity: 0.36,
    speed: -0.28,
  },
  {
    src: '/images/floating/vitamin-c-frosted.png',
    left: '33%',
    top: '6%',
    width: '84px',
    rotate: '-13deg',
    opacity: 0.42,
    speed: 0.38,
  },
  {
    src: '/images/floating/hydrating-cream.png',
    left: '50%',
    top: '8%',
    width: '122px',
    rotate: '-7deg',
    opacity: 0.42,
    speed: -0.24,
  },
  {
    src: '/images/floating/nail-polish-set.png',
    right: '16%',
    top: '68%',
    width: '150px',
    rotate: '7deg',
    opacity: 0.38,
    speed: -0.3,
  },
  {
    src: '/images/floating/serum-trio.png',
    right: '14%',
    top: '10%',
    width: '120px',
    rotate: '6deg',
    opacity: 0.38,
    speed: 0.28,
  },
  {
    src: '/images/floating/eyelash-serum.png',
    right: '2.5%',
    top: '20%',
    width: '76px',
    rotate: '-12deg',
    opacity: 0.5,
    speed: 0.36,
  },
];

export function FloatingProductsParallax({ variant = 'about' }) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const items = variant === 'reviews' ? REVIEWS_PRODUCTS : ABOUT_PRODUCTS;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.5;
      const sectionMid = rect.top + rect.height * 0.5;
      const deltaFromCenter = sectionMid - viewportMid;

      items.forEach((item, idx) => {
        const node = itemRefs.current[idx];
        if (!node) return;
        const offsetY = Math.max(-72, Math.min(72, deltaFromCenter * item.speed * -0.4));
        node.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) rotate(${item.rotate})`;
      });
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [items]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-visible pointer-events-none select-none z-10"
    >
      {items.map((item, idx) => (
        <div
          key={`${variant}-${item.src}-${idx}`}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          style={{
            left: item.left,
            right: item.right,
            top: item.top,
            opacity: item.opacity,
            transform: `translate3d(0, 0, 0) rotate(${item.rotate})`,
          }}
          className="absolute will-change-transform"
        >
          <img
            src={item.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              width: item.width,
              filter: 'drop-shadow(0 16px 20px rgba(24, 26, 24, 0.16))',
            }}
            className="h-auto object-contain"
          />
        </div>
      ))}
    </div>
  );
}
