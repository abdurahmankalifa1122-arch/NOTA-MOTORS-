import { CheckCircle2, Globe, MessageCircle, Phone, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { BUSINESS_INFO, VEHICLE_CATEGORIES } from '../data/vehicles';

interface ContactSectionProps {
  preselectedVehicle: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ preselectedVehicle }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    interest: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedVehicle) {
      setForm((prev) => ({
        ...prev,
        interest: preselectedVehicle,
        message:
          prev.message.trim().length === 0
            ? `Hello NOTA MOTORS, I would like to inquire about availability and pricing for the ${preselectedVehicle}.`
            : prev.message,
      }));
      setSubmitted(false);
    }
  }, [preselectedVehicle]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanedPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (e.g. 0948493030).';
    }
    if (
      form.email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      interest: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const whatsappInquiryUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello NOTA MOTORS,\nName: ${form.fullName}\nPhone: ${form.phone}\nInterest: ${form.interest}\nMessage: ${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#DCE5ED]/55 py-16 lg:py-24 border-t border-[#AEBBC7]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4B6278] mb-2">
            Direct Consultation
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#102B46] [text-wrap:balance]">
            Get in Touch With NOTA MOTORS
          </h2>
          <p className="text-sm sm:text-base text-[#3E5266] mt-2">
            Call us directly, start a WhatsApp conversation, or send your vehicle inquiry using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Direct Contact Card */}
          <div className="lg:col-span-5 bg-[#102B46] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_-18px_rgba(16,43,70,0.35)]">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white mb-2">
                Direct Contact Channels
              </h3>
              <p className="text-sm text-[#DCE5ED] leading-relaxed mb-8">
                Speak directly with NOTA MOTORS regarding vehicle availability, specifications, or viewing arrangements.
              </p>

              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-[#153555] border border-[#AEBBC7]/20">
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#AEBBC7] mb-1">
                    Phone Number
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-[family-name:var(--font-mono)] text-xl font-semibold text-white hover:text-[#DCE5ED] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-[#153555] border border-[#AEBBC7]/20 flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[#AEBBC7] shrink-0" />
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[#AEBBC7]">
                      Market Served
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {BUSINESS_INFO.market}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#AEBBC7]/20 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#102B46] bg-white hover:bg-[#DCE5ED] rounded-xl transition-colors duration-150"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#193E62] hover:bg-[#214D78] border border-[#AEBBC7]/35 rounded-xl transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#AEBBC7]/50 p-7 sm:p-9 shadow-[0_12px_36px_-14px_rgba(16,43,70,0.1)]">
            {submitted ? (
              <div className="h-full flex flex-col items-start justify-center py-6">
                <div className="w-12 h-12 rounded-2xl bg-[#DCE5ED] text-[#102B46] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#102B46] mb-2">
                  Inquiry Prepared
                </h3>
                <p className="text-sm sm:text-base text-[#3E5266] leading-relaxed max-w-lg mb-6">
                  Thank you, <span className="font-semibold text-[#102B46]">{form.fullName}</span>. Your inquiry regarding{' '}
                  <span className="font-semibold text-[#102B46]">{form.interest}</span> is ready. For the fastest response, you can send it directly to our team on WhatsApp or call us at{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-[#102B46] underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Inquiry on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#102B46] bg-[#DCE5ED]/75 hover:bg-[#DCE5ED] rounded-xl transition-colors cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full h-11 px-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-[#F8FAFC] border rounded-xl focus:outline-none focus:bg-white transition-colors ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#AEBBC7]/65 focus:border-[#102B46]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 0948493030"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full h-11 px-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-[#F8FAFC] border rounded-xl focus:outline-none focus:bg-white transition-colors tabular-nums ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#AEBBC7]/65 focus:border-[#102B46]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full h-11 px-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-[#F8FAFC] border rounded-xl focus:outline-none focus:bg-white transition-colors ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#AEBBC7]/65 focus:border-[#102B46]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-semibold text-[#102B46] mb-1.5"
                    >
                      Vehicle Interest
                    </label>
                    <select
                      id="contact-interest"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, interest: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 text-sm font-medium text-[#102B46] bg-[#F8FAFC] border border-[#AEBBC7]/65 rounded-xl focus:outline-none focus:border-[#102B46] focus:bg-white transition-colors"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      {VEHICLE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      {preselectedVehicle &&
                        !VEHICLE_CATEGORIES.some((c) => c.name === preselectedVehicle) && (
                          <option value={preselectedVehicle}>{preselectedVehicle}</option>
                        )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#102B46] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell us the vehicle type, model, or service question you have in mind..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full p-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-[#F8FAFC] border rounded-xl focus:outline-none focus:bg-white transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#AEBBC7]/65 focus:border-[#102B46]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#4B6278]">
                    Prefer immediate assistance? Call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#102B46] hover:underline tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
