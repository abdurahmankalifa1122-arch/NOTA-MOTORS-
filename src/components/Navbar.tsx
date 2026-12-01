import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO } from '../data/vehicles';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Browse Cars', href: '#browse' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#AEBBC7]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#102B46] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B46] rounded-sm"
          aria-label="NOTA MOTORS Home"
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
            <rect width="64" height="64" rx="12" fill="#102B46" />
            <path
              d="M17 44V20H23.2L38.4 35.8V20H44.6V44H38.4L23.2 28.2V44H17Z"
              fill="#FFFFFF"
            />
            <rect x="17" y="48" width="27.6" height="2.4" rx="1.2" fill="#AEBBC7" />
          </svg>
          <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.06em]">
            NOTA MOTORS
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3E5266]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#102B46] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#102B46] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102B46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#AEBBC7]/50 text-[#102B46] hover:bg-[#DCE5ED]/50 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#AEBBC7]/40 px-4 sm:px-6 pb-5 pt-2">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DCE5ED]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#102B46] hover:text-[#193E62] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#102B46] rounded-lg"
            >
              Get in Touch
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#102B46] bg-[#DCE5ED]/70 rounded-lg"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
