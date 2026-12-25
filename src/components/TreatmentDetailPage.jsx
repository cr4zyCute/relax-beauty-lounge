import { useState, useEffect } from 'react';
import { BRANCH_INFO, TREATMENT_MENU } from '../data/heroData';
import { Reveal } from './Reveal';

export function TreatmentDetailPage({
  treatment,
  onBackMenu,
  onBackHome,
  onSelectTreatment,
  onBookTreatment,
}) {
  const [selectedPackageIdx, setSelectedPackageIdx] = useState(0);

  useEffect(() => {
    setSelectedPackageIdx(0);
  }, [treatment?.id]);

  if (!treatment) return null;

  const packages = treatment.packages && treatment.packages.length > 0
    ? treatment.packages
    : [{ label: treatment.title, price: treatment.price }];
  const activePackage = packages[selectedPackageIdx] || packages[0];

  const relatedTreatments = TREATMENT_MENU.filter(
    (item) => item.id !== treatment.id && item.categoryKey === treatment.categoryKey
  ).slice(0, 3);

  return (
    <section
      id="treatment-detail-page"
      aria-label={treatment.title}
      className="w-full bg-white text-[#181A18] min-h-[80vh]"
    >
      {/* Top Breadcrumb Bar */}
      <div className="w-full bg-[#F5F6F4] border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackMenu}
            aria-label="Back to treatment menu"
            className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center bg-white border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>

          <div className="flex items-center gap-2 text-[13px] min-w-0 overflow-hidden">
            <button
              type="button"
              onClick={onBackHome}
              className="text-[#5A605B] hover:text-[#181A18] transition-colors shrink-0 cursor-pointer"
            >
              Home
            </button>
            <span className="text-[#B8BEB9]">/</span>
            <button
              type="button"
              onClick={onBackMenu}
              className="text-[#5A605B] hover:text-[#181A18] transition-colors shrink-0 cursor-pointer"
            >
              Treatment menu
            </button>
            <span className="text-[#B8BEB9]">/</span>
            <span className="text-[#181A18] font-medium truncate">{treatment.title}</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Treatment Page Body */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Full Treatment Visual + Branch Info */}
          <Reveal variant="scale" className="lg:col-span-6 space-y-5">
            <div className="w-full bg-[#F5F6F4] border border-[#E2E5E1] rounded-[4px] overflow-hidden flex items-center justify-center">
              <img
                src={treatment.image}
                alt={treatment.title}
                className="w-full max-h-[560px] object-contain"
              />
            </div>

            {/* Mabolo Branch Info Strip */}
            <div className="bg-[#F5F6F4] border border-[#E2E5E1] rounded-[4px] p-5 space-y-2.5 text-[13.5px] text-[#474D48]">
              <p className="font-display font-semibold text-[16px] text-[#181A18]">
                Mabolo Branch location
              </p>
              <p>{BRANCH_INFO.address}</p>
              <p className="text-[#5A605B]">{BRANCH_INFO.landmarks.join(', ')}.</p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-[13px]">
                <span className="font-medium text-[#181A18]">{BRANCH_INFO.hours}</span>
                <a
                  href={BRANCH_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1F4B3E] font-medium hover:underline"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Title, Package Selector, Full Description, Book CTA */}
          <Reveal variant="up" delay={100} className="lg:col-span-6 space-y-6">
            <div className="space-y-2 border-b border-[#E2E5E1] pb-5">
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="px-2.5 py-0.5 rounded-[3px] bg-[#E7EFEA] text-[#1F4B3E] font-medium">
                  {treatment.category}
                </span>
                {treatment.promoDates && (
                  <span className="text-[#5A605B]">Valid: {treatment.promoDates}</span>
                )}
              </div>

              <h1 className="font-display font-bold text-[30px] sm:text-[38px] tracking-[-0.025em] leading-[1.1] text-[#181A18]">
                {treatment.title}
              </h1>

              <div className="pt-1 flex flex-wrap items-baseline gap-3">
                <p className="text-[28px] font-bold tracking-tight text-[#181A18] tabular-nums">
                  {activePackage.price}
                </p>
                <p className="text-[14px] text-[#5A605B]">{treatment.duration}</p>
              </div>
            </div>

            {/* Package / Option Picker */}
            <div className="space-y-2.5">
              <p className="text-[13px] font-semibold text-[#181A18]">
                Select package or option
              </p>
              <div className="space-y-2">
                {packages.map((pkg, idx) => {
                  const isSelected = idx === selectedPackageIdx;
                  return (
                    <button
                      key={pkg.label}
                      type="button"
                      onClick={() => setSelectedPackageIdx(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-[4px] border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#E7EFEA] border-[#1F4B3E] text-[#181A18]'
                          : 'bg-white border-[#E2E5E1] hover:border-[#181A18] text-[#181A18]'
                      }`}
                    >
                      <span className="text-[14px] font-medium">{pkg.label}</span>
                      <span className="text-[14.5px] font-bold tabular-nums shrink-0 text-[#1F4B3E]">
                        {pkg.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Booking Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onBookTreatment(treatment, activePackage)}
                className="flex-1 py-3.5 px-6 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[14.5px] font-semibold transition-colors cursor-pointer"
              >
                Book this treatment
              </button>
              <a
                href={BRANCH_INFO.phoneHref}
                className="py-3.5 px-5 rounded-[4px] border border-[#181A18] hover:bg-[#F5F6F4] text-[#181A18] text-[14px] font-medium text-center transition-colors"
              >
                Call {BRANCH_INFO.phone}
              </a>
            </div>

            {/* Full Description */}
            <div className="space-y-3 border-t border-[#E2E5E1] pt-6">
              <h2 className="font-display font-semibold text-[18px] text-[#181A18]">
                About this treatment
              </h2>
              <p className="text-[14.5px] text-[#474D48] leading-relaxed">
                {treatment.fullDescription}
              </p>
            </div>

            {/* What's Included */}
            <div className="space-y-3 border-t border-[#E2E5E1] pt-6">
              <h2 className="font-display font-semibold text-[18px] text-[#181A18]">
                What is included
              </h2>
              <ul className="space-y-2.5">
                {treatment.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#474D48]">
                    <span className="material-symbols-outlined text-[18px] text-[#1F4B3E] mt-0.5 shrink-0">
                      check
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Related Treatments in Same Category */}
        {relatedTreatments.length > 0 && (
          <Reveal variant="up" delay={140} className="mt-14 pt-10 border-t border-[#E2E5E1] space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display font-semibold text-[24px] tracking-[-0.02em] text-[#181A18]">
                More in {treatment.category.toLowerCase()}
              </h2>
              <button
                type="button"
                onClick={onBackMenu}
                className="text-[13.5px] font-medium text-[#1F4B3E] hover:underline cursor-pointer"
              >
                View all treatments
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedTreatments.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onSelectTreatment(item)}
                  className="bg-white rounded-[4px] border border-[#E2E5E1] hover:border-[#1F4B3E] overflow-hidden flex flex-col cursor-pointer transition-colors group"
                >
                  <div className="aspect-[4/3] bg-[#F5F6F4] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-[12px] text-[#1F4B3E] font-medium">{item.promoTag}</p>
                      <h3 className="font-display font-semibold text-[18px] text-[#181A18] group-hover:text-[#1F4B3E] mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <div className="pt-2.5 border-t border-[#E2E5E1] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[17px] font-bold tabular-nums block leading-none">
                          {item.price}
                        </span>
                        <span className="text-[11.5px] text-[#5A605B] truncate block mt-1">
                          {item.priceNote}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookTreatment(item, item.packages?.[0]);
                        }}
                        className="shrink-0 px-3 py-1.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[12px] font-medium transition-colors cursor-pointer"
                      >
                        Book now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
