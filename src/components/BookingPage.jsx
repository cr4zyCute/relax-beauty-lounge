import { useState, useMemo, useEffect } from 'react';
import { BRANCH_INFO, TREATMENT_MENU } from '../data/heroData';
import { Reveal } from './Reveal';

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
];

function getDefaultDateString() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Skip Tuesday (day === 2) since Mabolo branch is closed on Tuesdays
  if (d.getDay() === 2) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export function BookingPage({
  initialTreatment,
  initialPackage,
  onBackHome,
  onBackMenu,
  onViewTreatment,
}) {
  const defaultTreatment = initialTreatment || TREATMENT_MENU[0];
  const [selectedTreatmentId, setSelectedTreatmentId] = useState(defaultTreatment.id);

  const selectedTreatment = useMemo(
    () => TREATMENT_MENU.find((t) => t.id === selectedTreatmentId) || TREATMENT_MENU[0],
    [selectedTreatmentId]
  );

  const packageOptions = useMemo(
    () =>
      selectedTreatment.packages && selectedTreatment.packages.length > 0
        ? selectedTreatment.packages
        : [{ label: selectedTreatment.title, price: selectedTreatment.price }],
    [selectedTreatment]
  );

  const [selectedPackageLabel, setSelectedPackageLabel] = useState(
    initialPackage?.label || packageOptions[0].label
  );

  useEffect(() => {
    if (initialTreatment) {
      setSelectedTreatmentId(initialTreatment.id);
      const pkgs = initialTreatment.packages || [];
      if (initialPackage && pkgs.some((p) => p.label === initialPackage.label)) {
        setSelectedPackageLabel(initialPackage.label);
      } else if (pkgs.length > 0) {
        setSelectedPackageLabel(pkgs[0].label);
      }
    }
  }, [initialTreatment, initialPackage]);

  useEffect(() => {
    if (!packageOptions.some((p) => p.label === selectedPackageLabel)) {
      setSelectedPackageLabel(packageOptions[0].label);
    }
  }, [packageOptions, selectedPackageLabel]);

  const activePackage =
    packageOptions.find((p) => p.label === selectedPackageLabel) || packageOptions[0];

  const [visitDate, setVisitDate] = useState(getDefaultDateString);
  const [visitTime, setVisitTime] = useState('2:00 PM');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const isTuesdaySelected = useMemo(() => {
    if (!visitDate) return false;
    const [y, m, d] = visitDate.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 2;
  }, [visitDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isTuesdaySelected) {
      setFormError('The Mabolo branch is closed on Tuesdays. Choose another day.');
      return;
    }
    if (!fullName.trim()) {
      setFormError('Enter your full name to reserve a slot.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setFormError('Enter a valid mobile number so the Mabolo desk can confirm your slot.');
      return;
    }
    setFormError('');
    const refCode = `LRM-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedBooking({
      refCode,
      treatment: selectedTreatment,
      pkg: activePackage,
      visitDate,
      visitTime,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="booking-page"
      aria-label="Book an appointment"
      className="w-full bg-[#F5F6F4] text-[#181A18] min-h-[80vh]"
    >
      {/* Top Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackMenu}
            aria-label="Back to treatment menu"
            className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>

          <div className="flex items-center gap-2 text-[13px] min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="text-[#5A605B] hover:text-[#181A18] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-[#B8BEB9]">/</span>
            <button
              type="button"
              onClick={onBackMenu}
              className="text-[#5A605B] hover:text-[#181A18] transition-colors cursor-pointer"
            >
              Treatment menu
            </button>
            <span className="text-[#B8BEB9]">/</span>
            <span className="text-[#181A18] font-medium truncate">Book appointment</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 py-8 sm:py-12">
        {confirmedBooking ? (
          /* CONFIRMED RESERVATION VIEW */
          <Reveal variant="scale" className="max-w-2xl mx-auto bg-white border border-[#E2E5E1] rounded-[4px] p-6 sm:p-9 space-y-6">
            <div className="space-y-2 border-b border-[#E2E5E1] pb-5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[#E7EFEA] text-[#1F4B3E] text-[12.5px] font-semibold">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                Reservation request saved
              </span>
              <h1 className="font-display font-bold text-[30px] tracking-[-0.025em] text-[#181A18]">
                Booking reference {confirmedBooking.refCode}
              </h1>
              <p className="text-[14px] text-[#5A605B]">
                Your selected treatment and preferred schedule for Let&apos;s Relax Beauty Lounge Mabolo are ready below.
              </p>
            </div>

            <div className="flex items-center gap-4 bg-[#F5F6F4] p-4 rounded-[4px] border border-[#E2E5E1]">
              <img
                src={confirmedBooking.treatment.image}
                alt={confirmedBooking.treatment.title}
                className="w-20 h-20 object-cover rounded-[4px] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#181A18]">
                  {confirmedBooking.treatment.title}
                </p>
                <p className="text-[13.5px] text-[#5A605B]">{confirmedBooking.pkg.label}</p>
                <p className="text-[15px] font-bold text-[#1F4B3E] mt-1 tabular-nums">
                  {confirmedBooking.pkg.price}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
              <div className="border border-[#E2E5E1] rounded-[4px] p-3.5">
                <dt className="text-[12px] text-[#5A605B]">Date and time</dt>
                <dd className="font-semibold text-[#181A18] mt-0.5">
                  {confirmedBooking.visitDate} at {confirmedBooking.visitTime}
                </dd>
              </div>
              <div className="border border-[#E2E5E1] rounded-[4px] p-3.5">
                <dt className="text-[12px] text-[#5A605B]">Client details</dt>
                <dd className="font-semibold text-[#181A18] mt-0.5">
                  {confirmedBooking.fullName}, {confirmedBooking.phone}
                </dd>
              </div>
              <div className="sm:col-span-2 border border-[#E2E5E1] rounded-[4px] p-3.5">
                <dt className="text-[12px] text-[#5A605B]">Branch address</dt>
                <dd className="font-medium text-[#181A18] mt-0.5">{BRANCH_INFO.address}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={confirmedBooking.treatment.bookUrl || BRANCH_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-3 px-5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[14px] font-semibold transition-colors"
              >
                Confirm via Facebook Page
              </a>
              <a
                href={BRANCH_INFO.phoneHref}
                className="py-3 px-5 rounded-[4px] border border-[#181A18] hover:bg-[#F5F6F4] text-[#181A18] text-[14px] font-medium text-center transition-colors"
              >
                Call {BRANCH_INFO.phone}
              </a>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="py-3 px-4 rounded-[4px] text-[13.5px] font-medium text-[#5A605B] hover:text-[#181A18] cursor-pointer"
              >
                Book another treatment
              </button>
            </div>
          </Reveal>
        ) : (
          /* BOOKING FORM + LIVE SUMMARY */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Form */}
            <Reveal variant="left" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E2E5E1] rounded-[4px] p-6 sm:p-8 space-y-7"
            >
              <div>
                <h1 className="font-display font-bold text-[30px] sm:text-[34px] tracking-[-0.025em] text-[#181A18]">
                  Book an appointment
                </h1>
                <p className="text-[14px] text-[#5A605B] mt-1">
                  Reserve your treatment slot at Let&apos;s Relax Beauty Lounge, Mabolo Cebu.
                </p>
              </div>

              {/* Step 1: Treatment and Package */}
              <div className="space-y-4 border-t border-[#E2E5E1] pt-6">
                <h2 className="font-display font-semibold text-[18px] text-[#181A18]">
                  1. Treatment selection
                </h2>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-treatment-select"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Chosen treatment
                  </label>
                  <select
                    id="booking-treatment-select"
                    value={selectedTreatmentId}
                    onChange={(e) => setSelectedTreatmentId(e.target.value)}
                    className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] bg-white text-[14px] text-[#181A18] focus:outline-none focus:border-[#1F4B3E]"
                  >
                    {TREATMENT_MENU.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[13px] font-medium text-[#181A18]">
                    Package option
                  </span>
                  <div className="space-y-2">
                    {packageOptions.map((pkg) => {
                      const isSelected = pkg.label === activePackage.label;
                      return (
                        <button
                          key={pkg.label}
                          type="button"
                          onClick={() => setSelectedPackageLabel(pkg.label)}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[4px] border text-left text-[13.5px] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#E7EFEA] border-[#1F4B3E] font-semibold text-[#181A18]'
                              : 'bg-white border-[#E2E5E1] hover:border-[#181A18] text-[#474D48]'
                          }`}
                        >
                          <span>{pkg.label}</span>
                          <span className="font-bold text-[#1F4B3E] tabular-nums shrink-0">
                            {pkg.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 2: Date & Time */}
              <div className="space-y-4 border-t border-[#E2E5E1] pt-6">
                <h2 className="font-display font-semibold text-[18px] text-[#181A18]">
                  2. Preferred date and time
                </h2>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Date (Open Monday and Wednesday to Sunday)
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={visitDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => {
                      setVisitDate(e.target.value);
                      setFormError('');
                    }}
                    className="w-full sm:w-64 h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] bg-white text-[14px] text-[#181A18] focus:outline-none focus:border-[#1F4B3E]"
                  />
                  {isTuesdaySelected && (
                    <p className="text-[13px] text-[#B91C1C] font-medium pt-1">
                      Mabolo branch is closed on Tuesdays. Pick Monday or Wednesday to Sunday.
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="block text-[13px] font-medium text-[#181A18]">
                    Time slot (10:00 AM to 8:00 PM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = visitTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setVisitTime(slot)}
                          className={`py-2 px-2 rounded-[4px] border text-[13px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1F4B3E] border-[#1F4B3E] text-white'
                              : 'bg-white border-[#E2E5E1] hover:border-[#181A18] text-[#181A18]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="space-y-4 border-t border-[#E2E5E1] pt-6">
                <h2 className="font-display font-semibold text-[18px] text-[#181A18]">
                  3. Your contact details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-name"
                      className="block text-[13px] font-medium text-[#181A18]"
                    >
                      Full name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Maria Santos"
                      className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-phone"
                      className="block text-[13px] font-medium text-[#181A18]"
                    >
                      Mobile number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0917 123 4567"
                      className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-email"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Email address (optional)
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-notes"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Notes or skin concerns (optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention preferred aesthetician, 2-person promo companion, or any questions."
                    className="w-full p-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-[13.5px] font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 rounded-[4px]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[14.5px] font-semibold transition-colors cursor-pointer"
              >
                Confirm appointment request
              </button>
            </form>
            </Reveal>

            {/* Right: Live Appointment Summary */}
            <Reveal variant="right" delay={120} className="lg:col-span-5 bg-white border border-[#E2E5E1] rounded-[4px] overflow-hidden lg:sticky lg:top-20" as="aside">
              <div className="aspect-[16/10] bg-[#F5F6F4] overflow-hidden border-b border-[#E2E5E1]">
                <img
                  src={selectedTreatment.image}
                  alt={selectedTreatment.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-1">
                  <p className="text-[12.5px] font-medium text-[#1F4B3E]">
                    {selectedTreatment.category}
                  </p>
                  <h2 className="font-display font-semibold text-[22px] text-[#181A18] leading-snug">
                    {selectedTreatment.title}
                  </h2>
                  <p className="text-[13.5px] text-[#5A605B]">{activePackage.label}</p>
                </div>

                <div className="border-t border-b border-[#E2E5E1] py-4 space-y-2.5 text-[14px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A605B]">Rate</span>
                    <span className="font-bold text-[#181A18] tabular-nums">
                      {activePackage.price}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A605B]">Date</span>
                    <span className="font-medium text-[#181A18]">{visitDate}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A605B]">Time</span>
                    <span className="font-medium text-[#181A18]">{visitTime}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5A605B]">Duration</span>
                    <span className="font-medium text-[#181A18]">
                      {selectedTreatment.duration}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[13px] text-[#5A605B]">
                  <p className="font-semibold text-[#181A18]">Mabolo Branch, Cebu City</p>
                  <p>{BRANCH_INFO.address}</p>
                  <p>Phone: {BRANCH_INFO.phone}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onViewTreatment(selectedTreatment)}
                  className="w-full py-2.5 px-4 rounded-[4px] border border-[#E2E5E1] hover:border-[#181A18] text-[13px] font-medium text-[#181A18] transition-colors cursor-pointer"
                >
                  View treatment details
                </button>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
