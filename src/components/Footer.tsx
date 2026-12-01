import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/vehicles';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Browse Cars', href: '#browse' },
  { label: 'Categories', href: '#categories' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102B46] text-white border-t border-[#AEBBC7]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#AEBBC7]/20">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white mb-4"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="64" height="64" rx="12" fill="#FFFFFF" />
                <path
                  d="M17 44V20H23.2L38.4 35.8V20H44.6V44H38.4L23.2 28.2V44H17Z"
                  fill="#102B46"
                />
                <rect x="17" y="48" width="27.6" height="2.4" rx="1.2" fill="#AEBBC7" />
              </svg>
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.06em]">
                NOTA MOTORS
              </span>
            </a>

            <p className="text-sm text-[#DCE5ED]/85 leading-relaxed max-w-sm">
              Discover quality vehicles and experience attentive automotive service with NOTA MOTORS in Ethiopia.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#AEBBC7] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#DCE5ED] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#AEBBC7] mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-[#DCE5ED] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#AEBBC7]" />
                <span className="font-[family-name:var(--font-mono)] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-[#DCE5ED] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#AEBBC7]" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AEBBC7]">
          <p className="tabular-nums">
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.market}</p>
        </div>
      </div>
    </footer>
  );
}
