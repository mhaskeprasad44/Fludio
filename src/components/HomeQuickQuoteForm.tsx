'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { whatsappUrl } from '@/data/siteConfig';

/**
 * Matches Clearflow framer-1y3j1jg:
 * Soft #f3f6f7 rounded-[34px] card with hairline border and bottom-border underline inputs.
 */
export function HomeQuickQuoteForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      'Hi Fludio, I would like a free fountain design and price estimate:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : '',
      `City: ${city}`,
      message ? `Project Details: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const labelClass = 'text-[10px] font-bold uppercase tracking-[0.06em] text-[#101713]';
  const inputClass =
    'w-full bg-transparent border-0 border-b border-[#ccd3cd] focus:border-[#006876] focus:outline-none py-3 text-[16px] sm:text-[14px] font-bold text-[#101713] placeholder:text-[#757575] placeholder:font-normal transition-colors';

  return (
    <div className="w-full bg-[#f3f6f7] border border-[#dde3e6] rounded-[22px] sm:rounded-[34px] p-7 sm:p-11 flex flex-col justify-between gap-6">
      <div className="border-b border-[#dde3e6] pb-5 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#006876]">
          24-Hour Free Estimate
        </p>
        <h3 className="text-[28px] sm:text-[34px] font-semibold text-[#101713] tracking-[-0.035em] leading-[1.08]">
          Get a free fountain quote &amp; design plan.
        </h3>
        <p className="text-[14px] text-[#5a676c] leading-[1.55]">
          Share your space size or fountain idea, and our Pune team will send you a clear price estimate within 24 hours.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="cf-name" className={labelClass}>
              Full Name *
            </label>
            <input
              id="cf-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ar. Rajesh Sharma"
              className={inputClass}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="cf-phone" className={labelClass}>
              Phone / WhatsApp *
            </label>
            <input
              id="cf-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="cf-email" className={labelClass}>
              Email Address
            </label>
            <input
              id="cf-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rajesh@studio.com"
              className={inputClass}
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="cf-city" className={labelClass}>
              Project City *
            </label>
            <input
              id="cf-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Pune, Mumbai, Bengaluru..."
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="cf-msg" className={labelClass}>
            Pool Size &amp; Requirements
          </label>
          <textarea
            id="cf-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us the fountain type (Musical, Dry Deck, Waterwall, Garden, Lake Aerator), approximate size, and when you need it..."
            className={`${inputClass} resize-y min-h-[84px]`}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-3.5 pl-5 pr-1.5 py-1.5 rounded-[10px] bg-[#101713] hover:bg-[#082633] text-white text-[14px] font-semibold transition-colors cursor-pointer"
          >
            <span>Enquire on WhatsApp</span>
            <span className="w-9 h-9 rounded-[7px] bg-[#d9f0f4] text-[#082633] flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
