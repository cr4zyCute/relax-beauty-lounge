import { BRANCH_INFO } from '../data/heroData';
import { Reveal } from './Reveal';

export function BookingRibbonSection({ onNavigateBooking }) {
  return (
    <section
      id="book-now-banner"
      aria-label="Book your appointment at Let's Relax Beauty Lounge Mabolo"
      className="w-full max-w-full overflow-x-clip bg-white pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="relative w-full bg-[#181A18] border-y-2 border-[#1F4B3E] overflow-visible select-none z-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-0 lg:h-[144px] xl:h-[156px] flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6 overflow-visible">
          {/* Left: Clear, Human Booking Headline */}
          <Reveal variant="left" className="flex flex-col items-center lg:items-start text-center lg:text-left justify-center shrink-0 z-30 space-y-1">
            <span className="text-[12.5px] font-medium text-[#9FD0BE]">
              Mabolo Branch, Cebu City
            </span>
            <h2 className="font-display font-bold text-[26px] sm:text-[30px] xl:text-[34px] tracking-[-0.03em] text-white leading-tight">
              Reserve your next visit
            </h2>
            <p className="text-[13px] text-[#B4BEB7]">
              Mon and Wed to Sun, 10:00 AM to 8:00 PM. Walk-ins welcome.
            </p>
          </Reveal>

          {/* Center: Sculpted Multi-Layer Product Still-Life Fan Popping Above & Below the Ribbon */}
          <Reveal variant="scale" delay={100} className="z-30">
          <div
            onClick={onNavigateBooking}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigateBooking();
              }
            }}
            aria-label="Open booking page"
            className="relative flex items-end justify-center w-[300px] sm:w-[400px] lg:w-[430px] xl:w-[480px] h-[165px] sm:h-[195px] lg:h-[218px] xl:h-[234px] -my-6 sm:-my-8 lg:-my-10 xl:-my-12 z-30 cursor-pointer group"
          >
            {/* Subtle warm-pine halo behind the bottles */}
            <div
              aria-hidden="true"
              className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-24 rounded-full bg-[#1F4B3E]/45 blur-2xl pointer-events-none"
            />

            {/* Far Left: Vitamin C Serum tilted slightly outward */}
            <img
              src="/images/floating/vitamin-c-serum.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[126px] sm:h-[152px] lg:h-[168px] xl:h-[180px] w-auto object-contain -mr-5 sm:-mr-6 -rotate-[11deg] translate-y-1 group-hover:-rotate-[14deg] group-hover:-translate-y-1.5 transition-transform duration-500 floating-beauty-cutout"
            />

            {/* Inner Left: Whitening Serum taller hero anchor */}
            <img
              src="/images/floating/whitening-serum.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-20 h-[142px] sm:h-[172px] lg:h-[190px] xl:h-[206px] w-auto object-contain -mr-7 sm:-mr-8 -rotate-[4deg] group-hover:-translate-y-2 transition-transform duration-500 floating-beauty-cutout"
            />

            {/* Front Center-Left: Facial Cream jar */}
            <img
              src="/images/floating/facial-cream.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-30 h-[86px] sm:h-[104px] lg:h-[116px] xl:h-[126px] w-auto object-contain -mr-5 sm:-mr-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 floating-beauty-cutout"
            />

            {/* Front Center-Right: Hydrating Cream jar */}
            <img
              src="/images/floating/hydrating-cream.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-30 h-[82px] sm:h-[100px] lg:h-[112px] xl:h-[122px] w-auto object-contain -mr-6 sm:-mr-7 translate-y-2.5 group-hover:translate-y-0.5 transition-transform duration-500 floating-beauty-cutout"
            />

            {/* Inner Right: Skin Rejuvenation gold bottle */}
            <img
              src="/images/floating/skin-rejuvenation.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-20 h-[138px] sm:h-[166px] lg:h-[184px] xl:h-[198px] w-auto object-contain -mr-4 sm:-mr-5 rotate-[5deg] group-hover:-translate-y-2 transition-transform duration-500 floating-beauty-cutout"
            />

            {/* Far Right: Eyelash Serum slim gold wand */}
            <img
              src="/images/floating/eyelash-serum.png"
              alt=""
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[132px] sm:h-[160px] lg:h-[176px] xl:h-[190px] w-auto object-contain rotate-[12deg] translate-y-1 group-hover:rotate-[15deg] group-hover:-translate-y-1.5 transition-transform duration-500 floating-beauty-cutout"
            />
          </div>
          </Reveal>

          {/* Right: Book Now & Direct Call Actions */}
          <Reveal variant="right" delay={180} className="flex flex-wrap items-center justify-center lg:justify-end gap-3 shrink-0 z-30">
            <button
              type="button"
              onClick={onNavigateBooking}
              className="px-6 py-3 rounded-[4px] bg-[#1F4B3E] hover:bg-[#286150] text-white text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Book now
            </button>
            <a
              href={BRANCH_INFO.phoneHref}
              className="px-4 py-3 rounded-[4px] border border-[#3B423D] hover:border-white text-[#E6EAE7] hover:text-white text-[13.5px] font-medium transition-colors whitespace-nowrap tabular-nums"
            >
              Call {BRANCH_INFO.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
