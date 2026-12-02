import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  CATEGORIES,
  PHARMACY_PRODUCTS,
  type CategoryId,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';

interface AllCategoriesPageViewProps {
  categoryImages: Record<CategoryId, string>;
  onGoHome: () => void;
  onSelectCategory: (catId: CategoryId) => void;
}

export function AllCategoriesPageView({
  categoryImages,
  onGoHome,
  onSelectCategory,
}: AllCategoriesPageViewProps) {
  const [expandedIds, setExpandedIds] = useState<CategoryId[]>([
    'medications',
    'cosmetics',
    'skincare',
  ]);

  const toggleExpand = (id: CategoryId) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const displayCategories = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <main className="min-h-[75vh] bg-[#F7F8FA] py-6 sm:py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header & Breadcrumb matching Screenshot */}
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#292933]">
            جميع الفئات
          </h1>

          <nav
            aria-label="مسار التنقل"
            className="mt-2 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#667085]"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="transition-colors hover:text-[#6CBE45]"
            >
              الصفحة الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#292933]">"جميع الفئات"</span>
          </nav>
        </div>

        {/* Category Accordion Cards matching Screenshot */}
        <div className="mt-6 space-y-3">
          {displayCategories.map((cat) => {
            const isExpanded = expandedIds.includes(cat.id);
            const catProducts = PHARMACY_PRODUCTS.filter((p) =>
              cat.id === 'offers' ? p.isSpecialOffer : p.category === cat.id
            );

            return (
              <section
                key={cat.id}
                className="overflow-hidden rounded-lg border border-[#EAECF0] bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(cat.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-center justify-between px-4 py-3.5 sm:px-5 text-right transition-colors hover:bg-[#F9FAFB]"
                >
                  <span className="text-sm sm:text-base font-extrabold text-[#292933]">
                    {cat.label}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-[#667085]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#667085]" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-[#F2F4F7] p-4 sm:p-5">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
                      {cat.subcategories.map((sub, idx) => {
                        const matchedProd = catProducts[idx] ?? catProducts[0];
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => onSelectCategory(cat.id)}
                            className="group flex flex-col items-center text-center"
                          >
                            <div className="flex aspect-square w-full max-w-[140px] items-center justify-center overflow-hidden rounded-lg border border-[#F2F4F7] bg-[#F9FAFB] p-2 transition-all duration-200 group-hover:border-[#6CBE45] group-hover:shadow-sm">
                              {matchedProd && idx > 0 ? (
                                <ProductVisual
                                  product={matchedProd}
                                  className="h-full w-full rounded-md"
                                />
                              ) : (
                                <img
                                  src={categoryImages[cat.id]}
                                  alt={sub}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full rounded-md object-cover transition-transform duration-200 group-hover:scale-105"
                                />
                              )}
                            </div>
                            <span className="mt-2.5 text-xs sm:text-sm font-bold leading-snug text-[#292933] transition-colors group-hover:text-[#6CBE45]">
                              {sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex justify-end border-t border-[#F2F4F7] pt-3">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className="text-xs font-extrabold text-[#6CBE45] hover:text-[#039D55] hover:underline"
                      >
                        عرض جميع منتجات {cat.label} ←
                      </button>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
