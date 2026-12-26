'use client';

import { useState } from 'react';
import { SITE, whatsappUrl } from '@/data/siteConfig';

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    projectType: 'Complete Musical Fountain',
    basinSize: '',
    message: '',
  });

  const buildSummary = () =>
    [
      `New Fludio Fountain Enquiry`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Location: ${form.location}`,
      `Project Type: ${form.projectType}`,
      form.basinSize ? `Basin Size: ${form.basinSize}` : '',
      form.message ? `Details: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl(buildSummary()), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rfq-name" className="block text-xs font-bold text-slate-700 mb-1">
            Full Name *
          </label>
          <input
            id="rfq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Ar. Rajesh Sharma"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600"
          />
        </div>
        <div>
          <label htmlFor="rfq-phone" className="block text-xs font-bold text-slate-700 mb-1">
            Phone / WhatsApp Number *
          </label>
          <input
            id="rfq-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="e.g. +91 98765 43210"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rfq-email" className="block text-xs font-bold text-slate-700 mb-1">
            Email Address *
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="e.g. rajesh@architecture.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600"
          />
        </div>
        <div>
          <label htmlFor="rfq-loc" className="block text-xs font-bold text-slate-700 mb-1">
            Project City &amp; State *
          </label>
          <input
            id="rfq-loc"
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Pune, Maharashtra"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rfq-type" className="block text-xs font-bold text-slate-700 mb-1">
            Project Type *
          </label>
          <select
            id="rfq-type"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600 bg-white"
          >
            <option value="Complete Musical Fountain">Complete Musical Fountain</option>
            <option value="Garden / Building Fountain">Garden / Building Fountain</option>
            <option value="Walk-In Dry Deck Fountain">Walk-In Dry Deck Fountain</option>
            <option value="Waterwall / Water Curtain">Waterwall / Water Curtain</option>
            <option value="Lake Aerator / Pond Fountain">Lake Aerator / Pond Fountain</option>
            <option value="Fountain Nozzles & Lights Only">Fountain Nozzles &amp; Lights Only</option>
          </select>
        </div>
        <div>
          <label htmlFor="rfq-basin" className="block text-xs font-bold text-slate-700 mb-1">
            Approximate Pool / Space Size
          </label>
          <input
            id="rfq-basin"
            type="text"
            value={form.basinSize}
            onChange={(e) => setForm({ ...form, basinSize: e.target.value })}
            placeholder="e.g. 20 ft x 12 ft (or 10m x 6m)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base sm:text-sm focus:outline-none focus:border-cyan-600"
          />
        </div>
      </div>

      <div>
        <label htmlFor="rfq-msg" className="block text-xs font-bold text-slate-700 mb-1">
          Your Requirements &amp; Timeline
        </label>
        <textarea
          id="rfq-msg"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us what kind of fountain you want, your city, approximate budget, or any design ideas..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-cyan-600"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex-1 bg-slate-900 hover:bg-cyan-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all cursor-pointer text-sm"
        >
          Enquire on WhatsApp &rarr;
        </button>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Engineering Enquiry: ${form.projectType}`)}&body=${encodeURIComponent(buildSummary())}`}
          className="sm:w-auto text-center border border-slate-300 hover:border-slate-500 text-slate-800 font-bold py-3.5 px-5 rounded-xl transition-all text-sm"
        >
          Email Instead
        </a>
      </div>
    </form>
  );
}
