import { useState, useEffect } from 'react';
import { BRANCH_INFO } from '../data/heroData';

const NAV_ITEMS = [
  { label: 'Home', action: 'home' },
  { label: 'Treatment menu', action: 'menu', category: 'all' },
  { label: 'About us', action: 'about' },
  { label: 'Reviews', action: 'reviews' },
  { label: 'Contact', action: 'contact' },
];

export function Navbar({ activeNav, onSelectNav, onOpenBooking }) {
  const [isStickyNav, setIsStickyNav] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsStickyNav(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* TOP BRANCH INFO STRIP */}
      <header className="relative w-full bg-[#181A18] text-[#E6EAE7] h-[36px] flex items-center select-none z-50">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 flex justify-between items-center text-[12px] gap-4">
          <p className="truncate text-[#D6DDD8]">{BRANCH_INFO.topAnnouncement}</p>

          <div className="hidden md:flex items-center gap-5 text-[12px] text-[#D6DDD8] shrink-0">
            <a
              className="hover:text-white transition-colors"
              href={BRANCH_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Directions
            </a>
            <a
              className="hover:text-white transition-colors tabular-nums"
              href={BRANCH_INFO.phoneHref}
            >
              {BRANCH_INFO.phone}
            </a>
          </div>
        </div>
      </header>

      {/* STICKY MAIN NAVIGATION */}
      <div
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
          isStickyNav ? 'shadow-[0_6px_20px_-12px_rgba(24,26,24,0.16)]' : ''
        }`}
      >
        <div className="w-full border-b border-[#E2E5E1]">
          <div
            className={`w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4 transition-all duration-200 ${
              isStickyNav ? 'h-[58px]' : 'h-[72px]'
            }`}
          >
            {/* Brand Logo & Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectNav({ label: 'Home', action: 'home' });
              }}
              className="flex items-center gap-2.5 group focus:outline-none min-w-0 shrink-0"
            >
              <img
                src="/images/logo.png"
                alt="Let's Relax Beauty Lounge Mabolo Branch Logo"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-contain shrink-0"
              />
              <div className="flex items-baseline gap-2 min-w-0">
                <span className="font-display font-bold text-[20px] sm:text-[23px] tracking-[-0.03em] text-[#181A18]">
                  {BRANCH_INFO.siteName}
                </span>
                <span className="hidden sm:inline text-[13px] font-medium text-[#5A605B]">
                  {BRANCH_INFO.subName}
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onSelectNav(item)}
                    className={`text-[14px] font-medium py-1.5 border-b-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1F4B3E] border-[#1F4B3E]'
                        : 'text-[#474D48] border-transparent hover:text-[#181A18]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-4 sm:px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
              >
                Book a visit
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#E2E5E1] text-[#181A18] hover:border-[#181A18] transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isMobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E2E5E1] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onSelectNav(item);
                }}
                className={`w-full text-left block py-2.5 px-3 text-[14px] font-medium rounded-[4px] cursor-pointer ${
                  activeNav === item.label
                    ? 'text-[#1F4B3E] bg-[#E7EFEA]'
                    : 'text-[#181A18] hover:bg-[#F5F6F4]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
