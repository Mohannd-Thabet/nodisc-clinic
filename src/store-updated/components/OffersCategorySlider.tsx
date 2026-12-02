import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Percent, Tag } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_IMAGES,
  type CategoryId,
  type PharmacyProduct,
} from '../data/pharmacyData';

type ProductCategoryId = Exclude<CategoryId, 'all' | 'offers'>;

interface OffersCategorySliderProps {
  products: PharmacyProduct[];
  selectedOfferCategory: ProductCategoryId | null;
  onSelectOfferCategory: (cat: ProductCategoryId | null) => void;
}

const SLIDE_STEP_PX = 248;
const SLOW_SPEED_PX_PER_FRAME = 0.4;

export function OffersCategorySlider({
  products,
  selectedOfferCategory,
  onSelectOfferCategory,
}: OffersCategorySliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pendingDeltaRef = useRef(0);
  const isPausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchMovedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const offerCategories = useMemo(() => {
    return CATEGORIES.filter(
      (c): c is { id: ProductCategoryId; label: string; subcategories: string[] } =>
        c.id !== 'all' && c.id !== 'offers'
    ).map((cat) => {
      const catOffers = products.filter(
        (p) => p.category === cat.id && p.isSpecialOffer
      );
      const maxDiscount = catOffers.reduce(
        (max, p) => Math.max(max, p.discountPercent ?? 10),
        10
      );
      return {
        ...cat,
        image: CATEGORY_IMAGES[cat.id],
        offerCount: catOffers.length,
        maxDiscount,
      };
    });
  }, [products]);

  const repeatedItems = useMemo(
    () => [
      ...offerCategories.map((item) => ({ ...item, copyKey: 'a' })),
      ...offerCategories.map((item) => ({ ...item, copyKey: 'b' })),
      ...offerCategories.map((item) => ({ ...item, copyKey: 'c' })),
    ],
    [offerCategories]
  );

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const tick = () => {
      const track = trackRef.current;
      if (track) {
        const singleLoopWidth = track.scrollWidth / 3;
        if (singleLoopWidth > 0) {
          if (!isPausedRef.current && !mediaQuery.matches) {
            offsetRef.current += SLOW_SPEED_PX_PER_FRAME;
          }

          if (Math.abs(pendingDeltaRef.current) > 0.4) {
            const step = pendingDeltaRef.current * 0.16;
            offsetRef.current += step;
            pendingDeltaRef.current -= step;
          } else {
            pendingDeltaRef.current = 0;
          }

          if (offsetRef.current >= singleLoopWidth) {
            offsetRef.current -= singleLoopWidth;
          } else if (offsetRef.current < 0) {
            offsetRef.current += singleLoopWidth;
          }

          track.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const nudgeSlide = (direction: 'right' | 'left') => {
    pendingDeltaRef.current +=
      direction === 'left' ? SLIDE_STEP_PX : -SLIDE_STEP_PX;
  };

  return (
    <section
      aria-label="أقسام العروض والتخفيضات"
      className="mt-6 rounded-2xl border border-[#EAECF0] bg-white p-4 sm:p-6 shadow-sm"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="aura-section-title inline-block pb-2 text-base sm:text-lg font-extrabold text-[#292933]">
            عروض الأقسام المخفضة
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#667085]">
            تصفح جميع أقسام الصيدلية المشمولة بالتخفيضات، واضغط على أي قسم لعرض عروضه فوراً.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedOfferCategory && (
            <button
              type="button"
              onClick={() => onSelectOfferCategory(null)}
              className="rounded-lg border border-[#6CBE45] bg-[#E9F5E3] px-3 py-1.5 text-xs font-extrabold text-[#006464] transition-colors hover:bg-[#6CBE45] hover:text-white whitespace-nowrap"
            >
              عرض كل العروض
            </button>
          )}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => nudgeSlide('right')}
              aria-label="تحريك الشريط لليمين"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAECF0] bg-[#F9FAFB] text-[#006464] transition-colors hover:border-[#6CBE45] hover:bg-[#6CBE45] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeSlide('left')}
              aria-label="تحريك الشريط لليسار"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAECF0] bg-[#F9FAFB] text-[#006464] transition-colors hover:border-[#6CBE45] hover:bg-[#6CBE45] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Slow-Scrolling Category Slider */}
      <div
        className="relative flex items-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={() => nudgeSlide('right')}
          aria-label="السابق في شريط الأقسام"
          className="absolute right-1 sm:right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#EAECF0] bg-white/95 text-[#006464] shadow-md backdrop-blur-sm transition-all hover:border-[#6CBE45] hover:bg-[#6CBE45] hover:text-white"
        >
          <ArrowRight className="h-5 w-5" />
        </button>

        <div
          dir="ltr"
          className="w-full overflow-hidden py-2 px-1"
          onTouchStart={(e) => {
            setIsPaused(true);
            touchStartXRef.current = e.touches[0].clientX;
            touchMovedRef.current = false;
          }}
          onTouchMove={(e) => {
            if (touchStartXRef.current === null) return;
            const currentX = e.touches[0].clientX;
            const diff = touchStartXRef.current - currentX;
            if (Math.abs(diff) > 4) {
              touchMovedRef.current = true;
            }
            offsetRef.current += diff;
            touchStartXRef.current = currentX;
          }}
          onTouchEnd={() => {
            touchStartXRef.current = null;
            setIsPaused(false);
          }}
        >
          <div ref={trackRef} className="flex w-max items-stretch gap-4 will-change-transform">
            {repeatedItems.map((item) => {
              const isSelected = selectedOfferCategory === item.id;
              const imgFailed = failedImages[item.id];
              return (
                <button
                  key={`${item.copyKey}-${item.id}`}
                  type="button"
                  dir="rtl"
                  onClick={() => {
                    if (touchMovedRef.current) return;
                    onSelectOfferCategory(isSelected ? null : item.id);
                  }}
                  aria-pressed={isSelected}
                  className={`group relative flex w-[224px] sm:w-[236px] shrink-0 flex-col overflow-hidden rounded-xl border text-right transition-all duration-200 ${
                    isSelected
                      ? 'border-[#6CBE45] bg-[#E9F5E3]/55 ring-2 ring-[#6CBE45]/30 shadow-md'
                      : 'border-[#EAECF0] bg-[#FAFAFB] hover:-translate-y-0.5 hover:border-[#6CBE45] hover:bg-white hover:shadow-md'
                  }`}
                >
                  {/* Category Image Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F4F7]">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.label}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E9F5E3] to-[#D1FADF] p-4 text-[#006464]">
                        <Percent className="h-8 w-8 opacity-80" />
                        <span className="mt-2 text-xs font-bold">{item.label}</span>
                      </div>
                    )}

                    {/* Contrast Scrim for Crisp Discount Label */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent"
                    />

                    {/* Discount Offer Indicator Tag */}
                    <span className="font-tabular absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#E5484D] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
                      <Tag className="h-3 w-3 shrink-0" />
                      <span>عرض تخفيض · حتى {item.maxDiscount}%</span>
                    </span>
                  </div>

                  {/* Category Name & Clean Unboxed Offer Count */}
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <h3
                      className={`text-sm font-extrabold leading-snug line-clamp-1 transition-colors ${
                        isSelected
                          ? 'text-[#006464]'
                          : 'text-[#292933] group-hover:text-[#039D55]'
                      }`}
                    >
                      {item.label}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#667085]">
                      <span className="font-tabular">
                        {item.offerCount} {item.offerCount === 1 ? 'منتج مخفض' : 'منتجات مخفضة'}
                      </span>
                      <span className="font-bold text-[#039D55] group-hover:underline">
                        {isSelected ? 'محدد حالياً' : 'عرض القسم'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => nudgeSlide('left')}
          aria-label="التالي في شريط الأقسام"
          className="absolute left-1 sm:left-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#EAECF0] bg-white/95 text-[#006464] shadow-md backdrop-blur-sm transition-all hover:border-[#6CBE45] hover:bg-[#6CBE45] hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
