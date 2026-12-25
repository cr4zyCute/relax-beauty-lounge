import { useState, useMemo, useRef, useEffect } from 'react';
import { TREATMENT_MENU } from '../data/heroData';
import { Reveal } from './Reveal';

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'All treatments' },
  { id: 'on-promo', label: 'Current promos' },
  { id: 'skincare', label: 'Skincare and facials' },
  { id: 'laser', label: 'Diode laser' },
  { id: 'hifu', label: 'HIFU, V-Lift, and body' },
  { id: 'lash-nail', label: 'Lash and nail' },
  { id: 'gluta-drip', label: 'Gluta and NAD+ drip' },
];

const BENEFIT_OPTIONS = [
  'ALL',
  'Brightening and pore care',
  'Hair reduction',
  'Firming and contouring',
  'Nail and lash care',
  'IV drip wellness',
];

const SESSION_TYPE_OPTIONS = [
  'ALL',
  'Single session',
  'Single or package',
  'Multi-session package',
  'Lifetime access',
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'duration-asc', label: 'Shortest session first' },
];

export function CuratedMenuPage({
  initialCategory = 'all',
  onBackHome,
  onSelectService,
  onBookService,
  onOpenBooking,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedBenefit, setSelectedBenefit] = useState('ALL');
  const [selectedSessionType, setSelectedSessionType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const sortMenuRef = useRef(null);

  useEffect(() => {
    setActiveCategory(initialCategory || 'all');
  }, [initialCategory]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target)) {
        setIsSortMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const categoryCounts = useMemo(() => {
    return {
      all: TREATMENT_MENU.length,
      'on-promo': TREATMENT_MENU.filter((s) => s.isPromo).length,
      skincare: TREATMENT_MENU.filter((s) => s.categoryKey === 'skincare').length,
      laser: TREATMENT_MENU.filter((s) => s.categoryKey === 'laser').length,
      hifu: TREATMENT_MENU.filter((s) => s.categoryKey === 'hifu').length,
      'lash-nail': TREATMENT_MENU.filter((s) => s.categoryKey === 'lash-nail').length,
      'gluta-drip': TREATMENT_MENU.filter((s) => s.categoryKey === 'gluta-drip').length,
    };
  }, []);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = TREATMENT_MENU.filter((svc) => {
      if (activeCategory === 'on-promo' && !svc.isPromo) return false;
      if (
        activeCategory !== 'all' &&
        activeCategory !== 'on-promo' &&
        svc.categoryKey !== activeCategory
      ) {
        return false;
      }
      if (selectedBenefit !== 'ALL' && svc.benefit !== selectedBenefit) return false;
      if (selectedSessionType !== 'ALL' && svc.sessionType !== selectedSessionType) {
        return false;
      }
      if (q) {
        const haystack =
          `${svc.title} ${svc.category} ${svc.benefit} ${svc.promoTag} ${svc.shortDescription} ${svc.fullDescription} ${svc.priceNote}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === 'duration-asc') {
      sorted.sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return sorted;
  }, [activeCategory, selectedBenefit, selectedSessionType, searchQuery, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedBenefit !== 'ALL' ||
    selectedSessionType !== 'ALL' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setActiveCategory('all');
    setSelectedBenefit('ALL');
    setSelectedSessionType('ALL');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section
      id="curated-menu-page"
      aria-label="Treatment menu catalog"
      className="w-full bg-[#F5F6F4] text-[#181A18] min-h-[75vh]"
    >
      {/* TOP BREADCRUMB BAR */}
      <div className="w-full bg-white border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to home"
              className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            </button>

            <div className="flex items-center gap-2 text-[13px] min-w-0">
              <button
                type="button"
                onClick={onBackHome}
                className="text-[#5A605B] hover:text-[#181A18] transition-colors shrink-0 cursor-pointer"
              >
                Home
              </button>
              <span className="text-[#B8BEB9]">/</span>
              <span className="text-[#181A18] font-medium truncate">Treatment menu</span>
            </div>
          </div>

          <span className="hidden sm:inline-block text-[13px] text-[#5A605B] tabular-nums">
            Showing {filteredServices.length} of {TREATMENT_MENU.length} treatments
          </span>
        </div>
      </div>

      {/* MAIN 12-COLUMN CATALOG: LEFT FILTER SIDEBAR (3 COLS) + RIGHT GRID (9 COLS) */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {isMobileFilterOpen && (
          <div
            aria-hidden="true"
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 z-[85] bg-black/50 lg:hidden"
          />
        )}

        {/* LEFT FILTER SIDEBAR */}
        <aside
          aria-label="Menu filters"
          className={`${
            isMobileFilterOpen
              ? 'fixed inset-y-0 left-0 z-[90] w-[86vw] max-w-[330px] overflow-y-auto shadow-2xl border-r border-[#E2E5E1] block'
              : 'hidden'
          } lg:static lg:inset-auto lg:z-auto lg:w-auto lg:max-w-none lg:overflow-visible lg:shadow-none lg:border lg:border-[#E2E5E1] lg:rounded-[4px] lg:block lg:col-span-3 bg-white p-5 space-y-6`}
        >
          <div className="flex items-center justify-between border-b border-[#E2E5E1] pb-3.5">
            <h2 className="font-display font-semibold text-[16px] text-[#181A18]">Filters</h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[12.5px] font-medium text-[#1F4B3E] hover:underline cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filters"
                className="lg:hidden w-8 h-8 rounded-[4px] border border-[#E2E5E1] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          </div>

          {/* Group 1: Service Category */}
          <div>
            <p className="text-[12.5px] font-semibold text-[#5A605B] mb-2.5">Category</p>
            <div className="space-y-1">
              {CATEGORY_OPTIONS.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-[4px] text-left text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1F4B3E] text-white'
                        : 'text-[#181A18] hover:bg-[#F5F6F4]'
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    <span
                      className={`text-[12px] tabular-nums ${
                        isActive ? 'text-[#C5DDD4]' : 'text-[#5A605B]'
                      }`}
                    >
                      {categoryCounts[cat.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: Focus Area */}
          <div className="border-t border-[#E2E5E1] pt-5">
            <p className="text-[12.5px] font-semibold text-[#5A605B] mb-2.5">Focus area</p>
            <div className="space-y-1">
              {BENEFIT_OPTIONS.map((benefit) => {
                const isChecked = selectedBenefit === benefit;
                return (
                  <button
                    key={benefit}
                    type="button"
                    onClick={() => setSelectedBenefit(benefit)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-[4px] text-left text-[13px] font-medium transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#E7EFEA] text-[#1F4B3E]'
                        : 'text-[#181A18] hover:bg-[#F5F6F4]'
                    }`}
                  >
                    <span className="truncate">
                      {benefit === 'ALL' ? 'All focus areas' : benefit}
                    </span>
                    {isChecked && (
                      <span className="material-symbols-outlined text-[16px] text-[#1F4B3E]">
                        check
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 3: Session Plan */}
          <div className="border-t border-[#E2E5E1] pt-5">
            <p className="text-[12.5px] font-semibold text-[#5A605B] mb-2.5">Session plan</p>
            <div className="space-y-1">
              {SESSION_TYPE_OPTIONS.map((option) => {
                const isChecked = selectedSessionType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedSessionType(option)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-[4px] text-left text-[13px] font-medium transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#E7EFEA] text-[#1F4B3E]'
                        : 'text-[#181A18] hover:bg-[#F5F6F4]'
                    }`}
                  >
                    <span>{option === 'ALL' ? 'All plans' : option}</span>
                    {isChecked && (
                      <span className="material-symbols-outlined text-[16px] text-[#1F4B3E]">
                        check
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Apply */}
          <div className="lg:hidden sticky bottom-0 pt-3 pb-1 bg-white border-t border-[#E2E5E1]">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-2.5 rounded-[4px] bg-[#1F4B3E] text-white text-[13.5px] font-medium cursor-pointer"
            >
              Show {filteredServices.length} treatments
            </button>
          </div>
        </aside>

        {/* RIGHT 9-COLUMN TREATMENT GRID */}
        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display font-semibold text-[30px] sm:text-[36px] tracking-[-0.025em] leading-tight text-[#181A18]">
                Treatment menu
              </h1>
              <p className="text-[14px] text-[#5A605B] mt-1">
                Active treatments and branch promos from Let&apos;s Relax Beauty Lounge Mabolo.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13px] font-medium transition-colors cursor-pointer"
            >
              Book an appointment
            </button>
          </div>

          {/* Search Bar + Mobile Filter Trigger + Sort Dropdown */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              aria-label="Open filters"
              className={`lg:hidden h-[44px] w-[44px] rounded-[4px] shrink-0 flex items-center justify-center border transition-colors cursor-pointer ${
                hasActiveFilters
                  ? 'bg-[#1F4B3E] text-white border-[#1F4B3E]'
                  : 'bg-white text-[#181A18] border-[#E2E5E1]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </button>

            <div className="relative flex-1 min-w-0">
              <label htmlFor="treatment-menu-search" className="sr-only">
                Search treatments
              </label>
              <input
                id="treatment-menu-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 40-session laser, NAD+ drip, HIFU, Exilis V-Lift, Cat Eye nails..."
                className="w-full h-[44px] bg-white text-[#181A18] placeholder-[#7B827C] text-[14px] pl-4 pr-16 rounded-[4px] border border-[#E2E5E1] focus:outline-none focus:border-[#1F4B3E] transition-colors"
              />
              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-10 top-0 h-[44px] w-8 text-[#5A605B] hover:text-[#181A18] flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              )}
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A605B] pointer-events-none">
                <span className="material-symbols-outlined text-[19px]">search</span>
              </span>
            </div>

            <div ref={sortMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsSortMenuOpen((prev) => !prev)}
                aria-label="Sort treatments"
                aria-expanded={isSortMenuOpen}
                className={`h-[44px] px-3.5 rounded-[4px] flex items-center gap-1.5 border text-[13px] font-medium transition-colors cursor-pointer ${
                  isSortMenuOpen || sortBy !== 'featured'
                    ? 'bg-[#181A18] text-white border-[#181A18]'
                    : 'bg-white text-[#181A18] border-[#E2E5E1] hover:border-[#181A18]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">swap_vert</span>
                <span className="hidden sm:inline">Sort</span>
              </button>

              {isSortMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-[4px] border border-[#E2E5E1] shadow-lg z-40 py-1">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSortBy(opt.value);
                        setIsSortMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                        sortBy === opt.value
                          ? 'bg-[#E7EFEA] text-[#1F4B3E] font-medium'
                          : 'text-[#181A18] hover:bg-[#F5F6F4]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sortBy === opt.value && (
                        <span className="material-symbols-outlined text-[16px]">check</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3-Column Treatment Catalog Grid */}
          {filteredServices.length === 0 ? (
            <div className="bg-white rounded-[4px] border border-[#E2E5E1] p-12 text-center space-y-3">
              <h3 className="font-display font-semibold text-[22px] text-[#181A18]">
                No treatments match those filters
              </h3>
              <p className="text-[14px] text-[#5A605B] max-w-md mx-auto">
                Clear the search box or reset the sidebar filters to view all 17 Mabolo treatments.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-2 px-5 py-2.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredServices.map((svc, idx) => (
              <Reveal key={svc.id} variant="up" delay={(idx % 3) * 70} className="h-full">
                <article
                  onClick={() => onSelectService(svc)}
                  className="h-full bg-white rounded-[4px] border border-[#E2E5E1] hover:border-[#1F4B3E] overflow-hidden flex flex-col cursor-pointer transition-colors group"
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
                      <h3 className="font-display font-semibold text-[19px] tracking-[-0.015em] leading-snug text-[#181A18] group-hover:text-[#1F4B3E] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-[13px] text-[#5A605B] leading-relaxed line-clamp-2 pt-0.5">
                        {svc.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#E2E5E1] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[18px] font-bold tracking-tight text-[#181A18] tabular-nums leading-none">
                          {svc.price}
                        </p>
                        <p className="text-[11.5px] text-[#5A605B] truncate mt-1">
                          {svc.priceNote}
                        </p>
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
              </Reveal>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
