import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  SAMPLE_VEHICLES,
  VEHICLE_CATEGORIES,
  type SampleVehicle,
  type VehicleCategoryId,
} from '../data/vehicles';

interface VehicleDiscoveryProps {
  selectedCategory: VehicleCategoryId;
  searchQuery: string;
  onSelectCategory: (category: VehicleCategoryId) => void;
  onSearchChange: (query: string) => void;
  onViewDetails: (vehicle: SampleVehicle) => void;
}

export function VehicleDiscovery({
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onViewDetails,
}: VehicleDiscoveryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredVehicles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return SAMPLE_VEHICLES.filter((vehicle) => {
      const matchesCategory =
        selectedCategory === 'all' || vehicle.category === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        vehicle.name.toLowerCase().includes(normalizedQuery) ||
        vehicle.model.toLowerCase().includes(normalizedQuery) ||
        vehicle.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        vehicle.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    onSelectCategory('all');
    onSearchChange('');
  };

  return (
    <section
      id="browse"
      className="bg-[#DCE5ED]/50 py-16 lg:py-24 border-y border-[#AEBBC7]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4B6278] mb-2">
              Vehicle Discovery · Sample Showcase
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#102B46] [text-wrap:balance]">
              Featured Showcase Vehicles
            </h2>
            <p className="text-sm sm:text-base text-[#3E5266] mt-2 max-w-2xl">
              Representative sample vehicles illustrating the categories we source and support. Contact NOTA MOTORS directly to confirm live availability and verified pricing.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#4B6278] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Filter showcase vehicles"
              placeholder="Filter showcase models..."
              className="w-full h-11 pl-10 pr-3.5 text-sm text-[#102B46] placeholder:text-[#6B8094] bg-white border border-[#AEBBC7]/60 rounded-xl focus:outline-none focus:border-[#102B46] transition-colors"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46] ${
              selectedCategory === 'all'
                ? 'bg-[#102B46] text-white shadow-sm'
                : 'bg-white text-[#3E5266] border border-[#AEBBC7]/45 hover:text-[#102B46] hover:border-[#102B46]/40'
            }`}
          >
            All Vehicles
          </button>
          {VEHICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46] ${
                  active
                    ? 'bg-[#102B46] text-white shadow-sm'
                    : 'bg-white text-[#3E5266] border border-[#AEBBC7]/45 hover:text-[#102B46] hover:border-[#102B46]/40'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Vehicle Cards Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredVehicles.map((vehicle) => {
              const hasFailed = failedImages[vehicle.id];

              return (
                <article
                  key={vehicle.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#AEBBC7]/45 shadow-[0_6px_20px_-8px_rgba(16,43,70,0.08)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(16,43,70,0.16)] transition-all duration-200 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#DCE5ED]">
                    {!hasFailed ? (
                      <img
                        src={vehicle.image}
                        alt={vehicle.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [vehicle.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#DCE5ED] text-[#102B46] p-6 text-center">
                        <span className="font-[family-name:var(--font-display)] font-semibold">
                          {vehicle.name}
                        </span>
                        <span className="text-xs text-[#4B6278] mt-1">
                          {vehicle.categoryLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center gap-2 text-xs font-medium text-[#4B6278] mb-2">
                      <span>Sample Showcase</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums">
                        {vehicle.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.categoryLabel}</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#102B46]">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs font-medium text-[#4B6278] mt-0.5 mb-3">
                      {vehicle.model}
                    </p>

                    <p className="text-sm text-[#3E5266] leading-relaxed line-clamp-2 mb-5">
                      {vehicle.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#DCE5ED] flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-[11px] font-medium uppercase tracking-wider text-[#6B8094]">
                          Pricing
                        </span>
                        <span className="text-sm font-semibold text-[#102B46]">
                          {vehicle.priceDisplay}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onViewDetails(vehicle)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#102B46] bg-[#DCE5ED]/70 hover:bg-[#102B46] hover:text-white rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#AEBBC7]/50 p-10 text-center max-w-lg mx-auto">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#102B46]">
              No matching showcase vehicles
            </h3>
            <p className="text-sm text-[#3E5266] mt-1.5 mb-5">
              Try clearing your filter or contacting NOTA MOTORS directly to inquire about specific models.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
