import { BRANCH_INFO } from '../data/heroData';
import { Reveal } from './Reveal';
import { StoreRouteMap } from './StoreRouteMap';

export function ContactSection({ onNavigateContact, onNavigateBooking }) {
  return (
    <section
      id="contact-us"
      aria-label="Contact Let's Relax Beauty Lounge Mabolo"
      className="w-full bg-white py-16 sm:py-20"
    >
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left: Direct Mabolo Contact & Hours */}
        <Reveal variant="left" className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h2 className="font-display font-semibold text-[30px] sm:text-[36px] tracking-[-0.025em] leading-tight text-[#181A18]">
              Visit our Mabolo branch
            </h2>
            <p className="text-[15px] text-[#5A605B] leading-relaxed">
              Walk-ins are welcome on open days. For weekend appointments, HIFU, or IV drip slots,
              book ahead or call our Mabolo front desk.
            </p>
          </div>

          <div className="space-y-4 border-t border-b border-[#E2E5E1] py-6 text-[14px]">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[20px] text-[#1F4B3E] mt-0.5 shrink-0">
                location_on
              </span>
              <div>
                <p className="font-semibold text-[#181A18]">Address</p>
                <p className="text-[#474D48] mt-0.5">{BRANCH_INFO.address}</p>
                <p className="text-[13px] text-[#5A605B] mt-0.5">
                  {BRANCH_INFO.landmarks.join(', ')}.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[20px] text-[#1F4B3E] mt-0.5 shrink-0">
                schedule
              </span>
              <div>
                <p className="font-semibold text-[#181A18]">Opening hours</p>
                <p className="text-[#474D48] mt-0.5">{BRANCH_INFO.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[20px] text-[#1F4B3E] mt-0.5 shrink-0">
                call
              </span>
              <div>
                <p className="font-semibold text-[#181A18]">Phone</p>
                <a
                  href={BRANCH_INFO.phoneHref}
                  className="text-[#1F4B3E] font-semibold hover:underline mt-0.5 inline-block tabular-nums"
                >
                  {BRANCH_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNavigateContact}
              className="px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Send a message
            </button>
            <button
              type="button"
              onClick={onNavigateBooking}
              className="px-5 py-2.5 rounded-[4px] border border-[#181A18] hover:bg-[#F5F6F4] text-[#181A18] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Book a visit
            </button>
            <a
              href={BRANCH_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-[4px] text-[13.5px] font-medium text-[#1F4B3E] hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
        </Reveal>

        {/* Right: Interactive Map with User Location Route & Distance */}
        <Reveal variant="scale" delay={120} className="lg:col-span-7 min-h-[360px] lg:min-h-[440px] flex">
          <StoreRouteMap
            title="Let's Relax Beauty Lounge Mabolo Map"
            mapHeightClass="min-h-[310px] lg:min-h-[385px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
