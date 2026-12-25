import { BRANCH_INFO } from '../data/heroData';
import { Reveal } from './Reveal';

const CEBU_BRANCHES = [
  {
    name: 'Mabolo Branch (Featured)',
    address: 'Unit #2, Nicrek Center, F. Cabahug St., Kasambagan, Mabolo, Cebu City',
    landmarks: 'In front of Castle Peak Hotel, under Cheeva Spa, near Sarrosa Hotel',
    phone: '0962 940 3152',
    phoneHref: 'tel:+639629403152',
    hours: 'Mon and Wed to Sun, 10:00 AM to 8:00 PM (Closed Tuesdays)',
  },
  {
    name: '88th Avenue Branch',
    address: '2nd Floor, Unit C205, Gov. M. Cuenco Ave., Kasambagan, Cebu City',
    landmarks: '88th Avenue lifestyle complex',
    phone: '0969 353 9863',
    phoneHref: 'tel:+639693539863',
    hours: '10:00 AM to 8:00 PM (confirm schedule by phone)',
  },
  {
    name: 'Streetscape Banilad Branch',
    address: '2nd Floor, Streetscape Mall, Paseo Saturnino, Banilad, Cebu City',
    landmarks: 'Maria Luisa / Streetscape Mall',
    phone: '0995 504 2092',
    phoneHref: 'tel:+639955042092',
    hours: '10:00 AM to 8:00 PM (confirm schedule by phone)',
  },
  {
    name: 'Jones Avenue Branch',
    address: 'Jones Ave., Santa Cruz, Cebu City',
    landmarks: 'Uptown Cebu City',
    phone: '0915 942 3898',
    phoneHref: 'tel:+639159423898',
    hours: '10:00 AM to 8:00 PM (confirm schedule by phone)',
  },
];

export function AboutPage({ onBackHome, onNavigateMenu, onNavigateBooking, onNavigateContact }) {
  return (
    <section
      id="about-page"
      aria-label="About Let's Relax Beauty Lounge"
      className="w-full bg-white text-[#181A18] min-h-[80vh]"
    >
      {/* Breadcrumb Bar */}
      <div className="w-full bg-[#F5F6F4] border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to home"
            className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center bg-white border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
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
            <span className="text-[#181A18] font-medium">About us</span>
          </div>
        </div>
      </div>

      {/* Intro Block */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="left" className="lg:col-span-7 space-y-5">
            <h1 className="font-display font-bold text-[34px] sm:text-[44px] tracking-[-0.03em] leading-[1.08] text-[#181A18]">
              A Cebu skin care and beauty lounge built for regular care
            </h1>
            <p className="text-[15.5px] text-[#474D48] leading-relaxed">
              Founded in 2016, Let&apos;s Relax Beauty Lounge brings Korean-style facials, diode
              laser hair removal, HIFU and Exilis skin tightening, gel manicures, lash extensions,
              and IV drips into calm neighborhood clinics across Cebu City.
            </p>
            <p className="text-[15.5px] text-[#474D48] leading-relaxed">
              Our Mabolo branch at Nicrek Center on F. Cabahug Street is a women-owned skin care
              clinic rated 4.4 stars across 165 Google reviews. Clients visit us for single-session
              maintenance as well as long-term bundles like our 40-session no-expiration diode laser
              package and 12-session 10-in-1 facial promo.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onNavigateMenu}
                className="px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                Browse treatment menu
              </button>
              <button
                type="button"
                onClick={onNavigateBooking}
                className="px-5 py-2.5 rounded-[4px] border border-[#181A18] hover:bg-[#F5F6F4] text-[#181A18] text-[14px] font-medium transition-colors cursor-pointer"
              >
                Book an appointment
              </button>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="lg:col-span-5 bg-[#F5F6F4] border border-[#E2E5E1] rounded-[4px] p-6 space-y-4">
            <h2 className="font-display font-semibold text-[20px] text-[#181A18]">
              What you can expect at Mabolo
            </h2>
            <ul className="space-y-3 text-[14px] text-[#474D48]">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-[#1F4B3E] mt-0.5 shrink-0">
                  check
                </span>
                <span>Licensed professionals administering every Gluta and NAD+ IV drip.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-[#1F4B3E] mt-0.5 shrink-0">
                  check
                </span>
                <span>
                  Non-surgical facial and body lifting equipment including 9D, 22D MAX, and 28D HIFU,
                  ThermaliLift RF, and Exilis V-Lift.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-[#1F4B3E] mt-0.5 shrink-0">
                  check
                </span>
                <span>
                  Multi-session packages with clear pricing and walk-in availability on open days.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-[#1F4B3E] mt-0.5 shrink-0">
                  check
                </span>
                <span>
                  Central Kasambagan, Mabolo location right across Castle Peak Hotel and minutes from
                  Ayala Center Cebu.
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Visual Strip */}
        <Reveal variant="up" delay={80} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border border-[#E2E5E1] rounded-[4px] overflow-hidden bg-[#F5F6F4]">
            <img
              src="/images/feature-skincare.jpg"
              alt="Facial and HIFU skin care"
              className="w-full h-60 object-cover"
            />
            <div className="p-4 bg-white">
              <p className="font-display font-semibold text-[17px] text-[#181A18]">
                Skincare and lifting
              </p>
              <p className="text-[13.5px] text-[#5A605B] mt-1">
                10-in-1 facials, Carbon Laser, BB Glow, Korean V-Lift, and multi-depth HIFU.
              </p>
            </div>
          </div>

          <div className="border border-[#E2E5E1] rounded-[4px] overflow-hidden bg-[#F5F6F4]">
            <img
              src="/images/feature-laser.jpg"
              alt="Diode laser hair removal and IV drips"
              className="w-full h-60 object-cover"
            />
            <div className="p-4 bg-white">
              <p className="font-display font-semibold text-[17px] text-[#181A18]">
                Diode laser and IV drips
              </p>
              <p className="text-[13.5px] text-[#5A605B] mt-1">
                Lifetime and 40-session laser bundles alongside Korean Cindella Gluta and NAD+ drips.
              </p>
            </div>
          </div>

          <div className="border border-[#E2E5E1] rounded-[4px] overflow-hidden bg-[#F5F6F4]">
            <img
              src="/images/feature-lash-nail.jpg"
              alt="Gel manicure and lash artistry"
              className="w-full h-60 object-cover"
            />
            <div className="p-4 bg-white">
              <p className="font-display font-semibold text-[17px] text-[#181A18]">
                Lash and nail lounge
              </p>
              <p className="text-[13.5px] text-[#5A605B] mt-1">
                Plain color gel manicures, Cat Eye nail art, and custom eyelash extensions.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Cebu Branches Directory */}
        <Reveal variant="up" delay={100} className="border-t border-[#E2E5E1] pt-12 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#181A18]">
                Our Cebu branches
              </h2>
              <p className="text-[14px] text-[#5A605B] mt-1">
                Visit our Mabolo branch or contact any of our three other Cebu City clinics.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateContact}
              className="text-[13.5px] font-medium text-[#1F4B3E] hover:underline cursor-pointer"
            >
              Go to contact page
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CEBU_BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="bg-[#F5F6F4] border border-[#E2E5E1] rounded-[4px] p-5 space-y-2"
              >
                <h3 className="font-display font-semibold text-[18px] text-[#181A18]">
                  {branch.name}
                </h3>
                <p className="text-[13.5px] text-[#474D48]">{branch.address}</p>
                <p className="text-[13px] text-[#5A605B]">{branch.landmarks}</p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[13px] border-t border-[#E2E5E1]">
                  <span className="text-[#5A605B]">{branch.hours}</span>
                  <a
                    href={branch.phoneHref}
                    className="font-semibold text-[#1F4B3E] hover:underline tabular-nums"
                  >
                    {branch.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
