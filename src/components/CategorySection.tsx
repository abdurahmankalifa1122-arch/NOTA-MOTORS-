import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { VEHICLE_CATEGORIES, type VehicleCategoryId } from '../data/vehicles';

interface CategorySectionProps {
  selectedCategory: VehicleCategoryId;
  onSelectCategory: (category: VehicleCategoryId) => void;
}

export function CategorySection({
  selectedCategory,
  onSelectCategory,
}: CategorySectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleCategoryClick = (categoryId: Exclude<VehicleCategoryId, 'all'>) => {
    onSelectCategory(categoryId);
    const browseEl = document.getElementById('browse');
    browseEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="categories" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4B6278] mb-2">
              Browse by Body Style
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#102B46] [text-wrap:balance]">
              Vehicle Categories
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#3E5266] max-w-md">
            Select a category to explore sample models suited for city travel, executive commutes, and demanding terrain.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {VEHICLE_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            const hasFailed = failedImages[category.id];

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className={`group text-left rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46] ${
                  isSelected
                    ? 'bg-[#102B46] border-[#102B46] text-white shadow-[0_14px_30px_-10px_rgba(16,43,70,0.3)]'
                    : 'bg-[#F8FAFC] border-[#AEBBC7]/45 text-[#102B46] hover:bg-[#DCE5ED]/55 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(16,43,70,0.14)]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#DCE5ED]">
                  {!hasFailed ? (
                    <img
                      src={category.image}
                      alt={category.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#DCE5ED] text-[#102B46] text-sm font-medium p-4 text-center">
                      {category.name}
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight">
                      {category.name}
                    </h3>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isSelected ? 'text-[#AEBBC7]' : 'text-[#4B6278]'
                      }`}
                    />
                  </div>
                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-[#DCE5ED]' : 'text-[#4B6278]'
                    }`}
                  >
                    {category.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
