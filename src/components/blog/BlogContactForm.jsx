import React, { useState } from 'react';
import { COMPANY_INFO } from '../../data/hitechData';

const SERVICE_OPTIONS = [
  'Domestic LPG Pipeline',
  'Commercial LPG Gas Pipeline',
  'Industrial LPG Pipeline',
  'LPG Pipeline for Hotels & Restaurants',
  'LPG Pipeline for Institutions',
  'Centralized LPG Gas Pipeline',
  'LOT / VOT Pipeline System',
  'Gas Leak Detection & Safety System'
];

export default function BlogContactForm({ blogTitle = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    isd: '+91',
    phone: '',
    service: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const rawCompanyPhone = COMPANY_INFO.phone.replace(/[^0-9]/g, '');
  const telHref = `tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`;

  const inquirySummary = [
    'Hello Hi Tech Energy,',
    `Name: ${formData.name}`,
    `Email: ${formData.email}`,
    `Phone: ${formData.isd} ${formData.phone}`,
    `Service Required: ${formData.service}`,
    blogTitle ? `From Blog: ${blogTitle}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  const waHref = `https://wa.me/${rawCompanyPhone}?text=${encodeURIComponent(inquirySummary)}`;
  const mailHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Callback Request: ${formData.service || 'LPG Pipeline Service'}`
  )}&body=${encodeURIComponent(inquirySummary)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      isd: '+91',
      phone: '',
      service: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="blog-contact-form" className="scroll-mt-28 pt-8 border-t border-gray-100">
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
        {/* Context & Direct Contact Column */}
        <div className="md:col-span-5 space-y-4 text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-container/10 text-secondary text-[11px] font-bold uppercase tracking-wider border border-secondary-container/25">
            Quick Callback
          </span>
          <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-primary leading-tight">
            Planning an LPG Pipeline Project?
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Share your requirements and our team in Coimbatore will get back to you to discuss site assessment, pipeline layout, and installation.
          </p>
          <div className="pt-2 space-y-2 text-xs font-semibold text-primary">
            <p>
              <a href={telHref} className="inline-flex items-center gap-2 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-base text-secondary-container">call</span>
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </p>
            <p>
              <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-2 hover:text-secondary transition-colors">
                <span className="material-symbols-outlined text-base text-secondary-container">mail</span>
                <span>{COMPANY_INFO.email}</span>
              </a>
            </p>
          </div>
        </div>

        {/* Theme-Adapted Callback Card */}
        <div className="md:col-span-7">
          <div className="w-full max-w-md md:ml-auto rounded-2xl bg-gradient-to-br from-surface-container-highest/65 via-surface to-orange-50/85 border border-primary/15 p-5 sm:p-7 shadow-sm text-left">
            <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-primary mb-1.5">
              Get in touch
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-5">
              We&apos;ll start with some questions and get you to the right place.
            </p>

            {submitted ? (
              <div className="bg-white rounded-xl border border-secondary-container/25 p-5 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/15 text-secondary-container flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-xl">check_circle</span>
                </div>
                <h4 className="font-headline-md text-base font-bold text-primary">
                  Callback Request Ready
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Thank you, <span className="font-semibold text-primary">{formData.name}</span>. Send your request directly via WhatsApp or Email for an immediate response on{' '}
                  <span className="font-semibold text-primary">{formData.service}</span>.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-secondary-container hover:bg-[#e5650e] text-white font-semibold text-xs py-2.5 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailHref}
                    className="flex-1 bg-primary hover:bg-primary-container text-white font-semibold text-xs py-2.5 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Send via Email</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[11px] font-semibold text-on-surface-variant hover:text-primary underline cursor-pointer pt-1"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <input
                    type="text"
                    required
                    aria-label="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Name"
                    className="w-full bg-white text-on-surface placeholder:text-outline text-sm px-4 py-3 rounded-xl border border-primary/15 shadow-xs focus:outline-none focus:ring-2 focus:ring-secondary-container/35 focus:border-secondary-container"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    aria-label="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full bg-white text-on-surface placeholder:text-outline text-sm px-4 py-3 rounded-xl border border-primary/15 shadow-xs focus:outline-none focus:ring-2 focus:ring-secondary-container/35 focus:border-secondary-container"
                  />
                </div>

                <div className="flex items-stretch gap-2.5">
                  <div className="w-20 shrink-0 bg-white rounded-xl border border-primary/15 shadow-xs px-3 py-1.5 flex flex-col justify-center">
                    <span className="text-[10px] font-medium text-on-surface-variant leading-tight">ISD</span>
                    <input
                      type="text"
                      aria-label="ISD code"
                      value={formData.isd}
                      onChange={(e) => setFormData({ ...formData, isd: e.target.value })}
                      className="w-full text-sm font-medium text-on-surface bg-transparent focus:outline-none"
                    />
                  </div>
                  <input
                    type="tel"
                    required
                    aria-label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="flex-1 min-w-0 bg-white text-on-surface placeholder:text-outline text-sm px-4 py-3 rounded-xl border border-primary/15 shadow-xs focus:outline-none focus:ring-2 focus:ring-secondary-container/35 focus:border-secondary-container"
                  />
                </div>

                <div>
                  <select
                    required
                    aria-label="Service Required"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className={`w-full bg-white text-sm px-4 py-3 rounded-xl border border-primary/15 shadow-xs focus:outline-none focus:ring-2 focus:ring-secondary-container/35 focus:border-secondary-container ${
                      formData.service ? 'text-on-surface' : 'text-outline'
                    }`}
                  >
                    <option value="" disabled>
                      Service Required
                    </option>
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service} className="text-on-surface">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary-container hover:bg-[#e5650e] text-white font-semibold text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-lg">phone_callback</span>
                  <span>Request Callback</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
