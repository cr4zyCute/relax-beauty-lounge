import { useState } from 'react';
import { BRANCH_INFO } from '../data/heroData';
import { Reveal } from './Reveal';
import { StoreRouteMap } from './StoreRouteMap';

const WEEKLY_HOURS = [
  { day: 'Monday', time: '10:00 AM to 8:00 PM' },
  { day: 'Tuesday', time: 'Closed', closed: true },
  { day: 'Wednesday', time: '10:00 AM to 8:00 PM' },
  { day: 'Thursday', time: '10:00 AM to 8:00 PM' },
  { day: 'Friday', time: '10:00 AM to 8:00 PM' },
  { day: 'Saturday', time: '10:00 AM to 8:00 PM' },
  { day: 'Sunday', time: '10:00 AM to 8:00 PM' },
];

const TOPICS = [
  'Treatment pricing and packages',
  'Diode laser or HIFU consultation',
  'Gluta or NAD+ IV drip slot',
  'Gel manicure or lash appointment',
  'Branch directions and parking',
];

export function ContactPage({ onBackHome, onNavigateBooking }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact-page"
      aria-label="Contact us"
      className="w-full bg-[#F5F6F4] text-[#181A18] min-h-[80vh]"
    >
      {/* Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#E2E5E1]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-3.5 flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to home"
            className="w-8 h-8 rounded-[4px] shrink-0 inline-flex items-center justify-center border border-[#E2E5E1] hover:border-[#181A18] text-[#181A18] transition-colors cursor-pointer"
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
            <span className="text-[#181A18] font-medium">Contact us</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Inquiry Form */}
          <Reveal variant="left" className="lg:col-span-6 bg-white border border-[#E2E5E1] rounded-[4px] p-6 sm:p-8 space-y-6">
            <div>
              <h1 className="font-display font-bold text-[30px] sm:text-[36px] tracking-[-0.025em] text-[#181A18]">
                Contact Mabolo branch
              </h1>
              <p className="text-[14px] text-[#5A605B] mt-1">
                Ask about promo availability, package pricing, or group visits. Ready to pick a date
                and time?{' '}
                <button
                  type="button"
                  onClick={onNavigateBooking}
                  className="text-[#1F4B3E] font-medium hover:underline cursor-pointer"
                >
                  Go to the booking page.
                </button>
              </p>
            </div>

            {submitted ? (
              <div className="bg-[#E7EFEA] border border-[#1F4B3E]/30 rounded-[4px] p-6 space-y-3">
                <p className="font-display font-semibold text-[20px] text-[#181A18]">
                  Message ready for our Mabolo desk
                </p>
                <p className="text-[14px] text-[#474D48]">
                  Thank you, {name}. For the fastest reply during branch hours, call us at{' '}
                  <a href={BRANCH_INFO.phoneHref} className="font-semibold text-[#1F4B3E] underline">
                    {BRANCH_INFO.phone}
                  </a>{' '}
                  or message our official Facebook page.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BRANCH_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[13.5px] font-medium"
                  >
                    Message on Facebook
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 rounded-[4px] border border-[#181A18] text-[13.5px] font-medium cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-info"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Mobile number or email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="0917 123 4567 or you@example.com"
                    className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#E2E5E1] bg-white text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#181A18]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which treatment or package you are asking about."
                    className="w-full p-3.5 rounded-[4px] border border-[#E2E5E1] text-[14px] focus:outline-none focus:border-[#1F4B3E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Send message
                </button>
              </form>
            )}
          </Reveal>

          {/* Right: Full Branch Details & Hours */}
          <Reveal variant="right" delay={120} className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E2E5E1] rounded-[4px] p-6 space-y-4">
              <h2 className="font-display font-semibold text-[20px] text-[#181A18]">
                Direct contact
              </h2>
              <div className="space-y-3 text-[14px] text-[#474D48]">
                <p>
                  <span className="font-semibold text-[#181A18]">Address: </span>
                  {BRANCH_INFO.address}
                </p>
                <p>
                  <span className="font-semibold text-[#181A18]">Landmarks: </span>
                  {BRANCH_INFO.landmarks.join(', ')}.
                </p>
                <p>
                  <span className="font-semibold text-[#181A18]">Phone: </span>
                  <a
                    href={BRANCH_INFO.phoneHref}
                    className="text-[#1F4B3E] font-semibold hover:underline tabular-nums"
                  >
                    {BRANCH_INFO.phone}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#181A18]">Facebook: </span>
                  <a
                    href={BRANCH_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1F4B3E] font-medium hover:underline"
                  >
                    Let&apos;s Relax Beauty Lounge Mabolo Page
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E2E5E1] rounded-[4px] p-6 space-y-3">
              <h2 className="font-display font-semibold text-[20px] text-[#181A18]">
                Weekly hours
              </h2>
              <dl className="divide-y divide-[#E2E5E1] text-[14px]">
                {WEEKLY_HOURS.map((row) => (
                  <div key={row.day} className="py-2 flex items-center justify-between gap-4">
                    <dt className="font-medium text-[#181A18]">{row.day}</dt>
                    <dd
                      className={
                        row.closed ? 'text-[#B91C1C] font-medium' : 'text-[#474D48] tabular-nums'
                      }
                    >
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Interactive Map with User Location Route & Distance */}
        <Reveal variant="scale" delay={100} className="h-[420px]">
          <StoreRouteMap
            title="Let's Relax Beauty Lounge Mabolo Location Map"
            mapHeightClass="min-h-[360px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
