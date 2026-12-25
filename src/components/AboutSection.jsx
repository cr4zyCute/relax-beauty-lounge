import { BRANCH_INFO } from '../data/heroData';
import { FloatingProductsParallax } from './FloatingProductsParallax';
import { Reveal } from './Reveal';

export function AboutSection({ onNavigateAbout, onNavigateBooking }) {
  return (
    <section
      id="about-us"
      aria-label="About Let's Relax Beauty Lounge"
      className="relative overflow-visible w-full bg-[#F5F6F4] border-t border-b border-[#E2E5E1] py-16 sm:py-20"
    >
      <FloatingProductsParallax variant="about" />
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy & Verified Clinic Facts */}
        <Reveal variant="left" className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h2 className="font-display font-semibold text-[30px] sm:text-[38px] tracking-[-0.025em] leading-[1.1] text-[#181A18]">
              Korean skincare and aesthetic care in Mabolo since 2016
            </h2>
            <p className="text-[15px] text-[#474D48] leading-relaxed">
              Let&apos;s Relax Beauty Lounge is a women-owned skin care clinic in Cebu City. At our
              Mabolo branch on F. Cabahug Street, clients book facials, diode laser hair removal,
              HIFU and Exilis lifting, gel nails, lash extensions, and IV Gluta or NAD+ drips in one
              location.
            </p>
            <p className="text-[15px] text-[#474D48] leading-relaxed">
              Every IV drip is administered by licensed professionals, and our facial and laser
              packages are built for steady, long-term skin maintenance rather than one-off visits.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#E2E5E1] pt-6">
            <div>
              <dt className="text-[12.5px] text-[#5A605B]">Established</dt>
              <dd className="font-display font-bold text-[22px] text-[#181A18] mt-0.5 tabular-nums">
                2016
              </dd>
            </div>
            <div>
              <dt className="text-[12.5px] text-[#5A605B]">Google rating</dt>
              <dd className="font-display font-bold text-[22px] text-[#181A18] mt-0.5 tabular-nums">
                4.4 / 5
              </dd>
              <dd className="text-[12px] text-[#5A605B]">165 reviews</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[12.5px] text-[#5A605B]">Cebu locations</dt>
              <dd className="font-display font-bold text-[22px] text-[#181A18] mt-0.5 tabular-nums">
                4 branches
              </dd>
              <dd className="text-[12px] text-[#5A605B]">Mabolo flagship</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onNavigateAbout}
              className="px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Read our story
            </button>
            <button
              type="button"
              onClick={onNavigateBooking}
              className="px-5 py-2.5 rounded-[4px] border border-[#181A18] hover:bg-white text-[#181A18] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Book a visit
            </button>
          </div>
        </Reveal>

        {/* Right: Official Branch Logo & Clinic Photo Pairing */}
        <Reveal variant="right" delay={120} className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
          <div className="bg-white border border-[#E2E5E1] rounded-[4px] overflow-hidden flex items-center justify-center p-6 sm:p-8 min-h-[240px] sm:min-h-[320px]">
            <img
              src="/images/logo.png"
              alt="Let's Relax Beauty Lounge Mabolo Branch Official Logo"
              loading="lazy"
              decoding="async"
              className="w-full max-w-[230px] sm:max-w-[260px] aspect-square object-contain drop-shadow-[0_12px_22px_rgba(24,26,24,0.12)]"
            />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex-1 bg-white border border-[#E2E5E1] rounded-[4px] overflow-hidden">
              <img
                src="/images/feature-laser.jpg"
                alt="Diode laser and IV lounge at Let's Relax Beauty Lounge Mabolo"
                loading="lazy"
                decoding="async"
                className="w-full h-full min-h-[150px] object-cover"
              />
            </div>
            <div className="bg-white border border-[#E2E5E1] rounded-[4px] p-4 space-y-1">
              <p className="text-[13px] font-semibold text-[#181A18]">
                Mabolo Branch landmarks
              </p>
              <p className="text-[13px] text-[#5A605B] leading-snug">
                {BRANCH_INFO.landmarks.join(', ')}.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
