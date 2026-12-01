import { ArrowRight, Phone, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  BUSINESS_INFO,
  HERO_MEDIA,
  VEHICLE_CATEGORIES,
  type VehicleCategoryId,
} from '../data/vehicles';

interface HeroProps {
  selectedCategory: VehicleCategoryId;
  searchQuery: string;
  onQuickFilter: (category: VehicleCategoryId, query: string) => void;
}

export function Hero({ selectedCategory, searchQuery, onQuickFilter }: HeroProps) {
  const [localCategory, setLocalCategory] = useState<VehicleCategoryId>(selectedCategory);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onQuickFilter(localCategory, localSearch);
    const browseEl = document.getElementById('browse');
    browseEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-white via-[#F6F9FC] to-[#DCE5ED]/55 border-b border-[#AEBBC7]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Asymmetric Hero Grid: Headline & CTAs + Dominant Automotive Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4B6278] mb-4">
              NOTA MOTORS · Ethiopia
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold tracking-[-0.025em] leading-[1.06] text-[#102B46] [text-wrap:balance] mb-5">
              FIND YOUR NEXT DRIVE.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#3E5266] max-w-lg mb-8">
              Discover quality vehicles and experience a better way to find your next car with NOTA MOTORS.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#browse"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl shadow-[0_10px_24px_-8px_rgba(16,43,70,0.4)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
              >
                <span>Explore Vehicles</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#102B46] bg-white hover:bg-[#DCE5ED]/60 border border-[#AEBBC7] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden bg-[#DCE5ED] border border-[#AEBBC7]/40 shadow-[0_24px_60px_-18px_rgba(16,43,70,0.22)] aspect-[16/9]">
              {!imgError ? (
                <img
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#DCE5ED] to-[#AEBBC7]/50 text-[#102B46] p-8 text-center">
                  <span className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    NOTA MOTORS Showroom
                  </span>
                  <span className="text-sm text-[#3E5266] mt-1">
                    Curated Automotive Collection
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B46]/15 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Integrated Discovery Toolbar Below the Hero Split */}
        <form
          onSubmit={handleSubmit}
          aria-label="Quick vehicle search"
          className="mt-10 lg:mt-12 bg-white rounded-2xl border border-[#AEBBC7]/50 shadow-[0_12px_32px_-12px_rgba(16,43,70,0.1)] p-4 sm:p-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="hero-category"
                className="block text-xs font-semibold text-[#4B6278] mb-1.5"
              >
                Vehicle Category
              </label>
              <select
                id="hero-category"
                value={localCategory}
                onChange={(e) => setLocalCategory(e.target.value as VehicleCategoryId)}
                className="w-full h-11 px-3.5 text-sm font-medium text-[#102B46] bg-[#F7FAFC] border border-[#AEBBC7]/60 rounded-lg focus:outline-none focus:border-[#102B46] focus:bg-white transition-colors"
              >
                <option value="all">All Body Styles</option>
                {VEHICLE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="hero-search"
                className="block text-xs font-semibold text-[#4B6278] mb-1.5"
              >
                Search Model or Feature
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#4B6278] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="hero-search"
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="e.g. SUV, Sedan, 4x4, Pickup..."
                  className="w-full h-11 pl-10 pr-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-[#F7FAFC] border border-[#AEBBC7]/60 rounded-lg focus:outline-none focus:border-[#102B46] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-2.5">
              <button
                type="submit"
                className="flex-1 h-11 px-5 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
              >
                Search Cars
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label={`Call NOTA MOTORS at ${BUSINESS_INFO.phoneDisplay}`}
                className="h-11 px-3.5 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#102B46] bg-[#DCE5ED]/75 hover:bg-[#DCE5ED] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
