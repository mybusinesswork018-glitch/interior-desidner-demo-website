import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_DISCIPLINES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { StudioMap } from './StudioMap';

interface ContactSectionProps {
  lang: Language;
  preselectedService: string;
  quotaExceeded: boolean;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  preselectedService,
  quotaExceeded,
}) => {
  const defaultServiceId = SERVICE_DISCIPLINES[0]?.id ?? 'residential';

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || defaultServiceId,
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const digitsOnlyPhone = form.phone.replace(/\D/g, '');
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = UI_COPY.contact.form.validationName[lang];
    }

    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 13) {
      nextErrors.phone = UI_COPY.contact.form.validationPhone[lang];
    }

    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      nextErrors.email = UI_COPY.contact.form.validationEmail[lang];
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message = UI_COPY.contact.form.validationMessage[lang];
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const selectedServiceObj =
    SERVICE_DISCIPLINES.find((s) => s.id === form.service) ?? SERVICE_DISCIPLINES[0];

  const buildWhatsAppInquiryUrl = () => {
    const lines = [
      `Hello KP Interior,`,
      `Name: ${form.name.trim() || '-'}`,
      `Phone: ${form.phone.trim() || '-'}`,
      `Service: ${selectedServiceObj ? selectedServiceObj.title[lang] : form.service}`,
      `Location: ${form.location.trim() || 'Ahmedabad'}`,
      `Details: ${form.message.trim() || 'Requesting an interior design consultation.'}`,
    ];
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      phone: '',
      email: '',
      service: defaultServiceId,
      location: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-[#FAF7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
            {UI_COPY.contact.kicker[lang]}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4C4740] sm:text-base">
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Validated Inquiry Form */}
          <div className="rounded-2xl border border-[#1E1D1B]/12 bg-[#EFE8DC]/35 p-6 sm:p-8 lg:col-span-6">
            {submitted ? (
              <div className="py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8965A]/45 bg-[#FAF7F2] text-[#93743F]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-[#1E1D1B]">
                  {UI_COPY.contact.form.successTitle[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C4740]">
                  {UI_COPY.contact.form.successDesc[lang]}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E1D1B] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#93743F]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4B883]" />
                    <span>{UI_COPY.contact.form.whatsappBtn[lang]}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#1E1D1B]/20 bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#1E1D1B] cursor-pointer transition-colors hover:bg-[#EFE8DC]"
                  >
                    {UI_COPY.contact.form.newInquiryBtn[lang]}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kp-name"
                      className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                    >
                      {UI_COPY.contact.form.nameLabel[lang]} *
                    </label>
                    <input
                      id="kp-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                      className="mt-2 h-11 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 text-sm text-[#1E1D1B] placeholder:text-[#6B645B]/60 focus:border-[#B8965A] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="kp-phone"
                      className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                    >
                      {UI_COPY.contact.form.phoneLabel[lang]} *
                    </label>
                    <input
                      id="kp-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={UI_COPY.contact.form.phonePlaceholder[lang]}
                      className="mt-2 h-11 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 text-sm text-[#1E1D1B] placeholder:text-[#6B645B]/60 focus:border-[#B8965A] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kp-email"
                      className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                    >
                      {UI_COPY.contact.form.emailLabel[lang]}
                    </label>
                    <input
                      id="kp-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={UI_COPY.contact.form.emailPlaceholder[lang]}
                      className="mt-2 h-11 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 text-sm text-[#1E1D1B] placeholder:text-[#6B645B]/60 focus:border-[#B8965A] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="kp-service"
                      className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                    >
                      {UI_COPY.contact.form.serviceLabel[lang]}
                    </label>
                    <select
                      id="kp-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-2 h-11 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 text-sm text-[#1E1D1B] focus:border-[#B8965A] focus:outline-none"
                    >
                      {SERVICE_DISCIPLINES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kp-location"
                    className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                  >
                    {UI_COPY.contact.form.locationLabel[lang]}
                  </label>
                  <input
                    id="kp-location"
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder={UI_COPY.contact.form.locationPlaceholder[lang]}
                    className="mt-2 h-11 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 text-sm text-[#1E1D1B] placeholder:text-[#6B645B]/60 focus:border-[#B8965A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="kp-message"
                    className="block text-xs font-semibold tracking-wide text-[#2D2B28]"
                  >
                    {UI_COPY.contact.form.messageLabel[lang]} *
                  </label>
                  <textarea
                    id="kp-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={UI_COPY.contact.form.messagePlaceholder[lang]}
                    className="mt-2 w-full rounded-lg border border-[#1E1D1B]/18 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1D1B] placeholder:text-[#6B645B]/60 focus:border-[#B8965A] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1E1D1B] px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF7F2] cursor-pointer transition-all duration-150 hover:bg-[#93743F] active:scale-[0.98] sm:flex-initial"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.form.submitBtn[lang]}</span>
                  </button>

                  <a
                    href={buildWhatsAppInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#1E1D1B]/20 bg-[#FAF7F2] px-5 py-3 text-xs font-semibold text-[#1E1D1B] transition-colors hover:border-[#B8965A] hover:bg-[#EFE8DC] sm:flex-initial"
                  >
                    <MessageCircle className="h-4 w-4 text-[#93743F]" />
                    <span>{UI_COPY.contact.form.whatsappBtn[lang]}</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Google Maps Location & Business Hours */}
          <div className="space-y-6 lg:col-span-6">
            <StudioMap lang={lang} quotaExceeded={quotaExceeded} />

            <div className="rounded-2xl border border-[#1E1D1B]/12 bg-[#FAF7F2] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1D1B]/10 pb-4">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#93743F]">
                    {UI_COPY.contact.mapCard.visitHeading[lang]}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#1E1D1B]">
                    {BUSINESS_INFO.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1E1D1B] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#93743F]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.mapCard.callNowBtn[lang]}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1E1D1B]/20 px-3.5 py-2 text-xs font-semibold text-[#1E1D1B] transition-colors hover:border-[#B8965A] hover:bg-[#EFE8DC]"
                  >
                    <span>{UI_COPY.contact.mapCard.directionsBtn[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm text-[#4C4740]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                  <p className="leading-relaxed text-[#1E1D1B]">
                    {BUSINESS_INFO.address[lang]}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-medium text-[#1E1D1B] hover:text-[#93743F] tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-medium text-[#1E1D1B]">
                      {UI_COPY.contact.mapCard.hoursDays[lang]}
                    </span>
                    <span aria-hidden="true" className="text-[#B8965A]">
                      ·
                    </span>
                    <span className="tabular-nums">
                      {UI_COPY.contact.mapCard.hoursTime[lang]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
