import { BRANCH_INFO } from '../data/heroData';
import { Reveal } from './Reveal';

export function Footer({
  onNavigateHome,
  onNavigateMenu,
  onNavigateAbout,
  onNavigateReviews,
  onNavigateContact,
  onNavigateBooking,
}) {
  return (
    <footer className="relative z-10 w-full bg-[#181A18] text-[#D6DDD8] border-t border-[#2A2E2B]">
      <Reveal variant="up" className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Let's Relax Beauty Lounge Mabolo Branch Logo"
              loading="lazy"
              decoding="async"
              className="w-11 h-11 rounded-full object-contain shrink-0"
            />
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-display font-bold text-[22px] tracking-[-0.03em] text-white">
                {BRANCH_INFO.siteName}
              </span>
              <span className="text-[13px] text-[#9EA7A1]">{BRANCH_INFO.subName}</span>
            </div>
          </div>
          <p className="text-[13.5px] text-[#B4BEB7] leading-relaxed max-w-sm">
            Women-owned skin care clinic in Mabolo, Cebu City offering Korean facials, diode laser
            hair removal, HIFU lifting, lash and nail services, and IV drips since 2016.
          </p>
          <p className="text-[13px] text-[#9EA7A1]">{BRANCH_INFO.ratingText}</p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-display font-semibold text-[14px] text-white">Pages</h3>
          <ul className="space-y-2 text-[13.5px]">
            <li>
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('all')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Treatment menu
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateAbout}
                className="hover:text-white transition-colors cursor-pointer"
              >
                About us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateReviews}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Reviews
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateContact}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Contact us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateBooking}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Book a visit
              </button>
            </li>
          </ul>
        </div>

        {/* Treatments Shortcuts */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="font-display font-semibold text-[14px] text-white">Treatments</h3>
          <ul className="space-y-2 text-[13.5px]">
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('skincare')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Skincare and facials
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('laser')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Diode laser hair removal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('hifu')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                HIFU, V-Lift, and body contour
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('lash-nail')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Lash and nail lounge
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateMenu('gluta-drip')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Gluta and NAD+ IV drips
              </button>
            </li>
          </ul>
        </div>

        {/* Mabolo Branch Details */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="font-display font-semibold text-[14px] text-white">Mabolo Branch</h3>
          <p className="text-[13.5px] text-[#B4BEB7] leading-relaxed">{BRANCH_INFO.address}</p>
          <p className="text-[13px] text-[#9EA7A1]">{BRANCH_INFO.hours}</p>
          <div className="pt-1 flex flex-col gap-1.5 text-[13.5px]">
            <a
              href={BRANCH_INFO.phoneHref}
              className="text-white font-medium hover:underline tabular-nums"
            >
              {BRANCH_INFO.phone}
            </a>
            <div className="flex items-center gap-4 text-[13px] pt-1">
              <a
                href={BRANCH_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#C5DDD4] hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={BRANCH_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#C5DDD4] hover:text-white transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom Legal Line */}
      <div className="w-full border-t border-[#2A2E2B]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#8E9891]">
          <p>© {new Date().getFullYear()} Let&apos;s Relax Beauty Lounge Mabolo, Cebu City.</p>
          <p>Walk-ins welcome on open days. Closed Tuesdays.</p>
        </div>
      </div>
    </footer>
  );
}
