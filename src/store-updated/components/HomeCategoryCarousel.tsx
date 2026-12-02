import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_IMAGES,
  type CategoryId,
} from '../data/pharmacyData';
import { AnimatedSectionHeading } from './AnimatedSectionHeading';

interface HomeCategoryCarouselProps {
  selectedCategory: CategoryId;
  onSelectCategory: (catId: CategoryId) => void;
  onViewAll: () => void;
}

const SLIDE_STEP_PX = 168;
const SLOW_SPEED_PX_PER_FRAME = 0.35;

export function HomeCategoryCarousel({
  selectedCategory,
  onSelectCategory,
  onViewAll,
}: HomeCategoryCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pendingDeltaRef = useRef(0);
  const isPausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchMovedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const items = useMemo(() => {
    return CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
      ...cat,
      image: CATEGORY_IMAGES[cat.id],
    }));
  }, []);

  const repeatedItems = useMemo(
    () => [
      ...items.map((item) => ({ ...item, copyKey: 'a' })),
      ...items.map((item) => ({ ...item, copyKey: 'b' })),
      ...items.map((item) => ({ ...item, copyKey: 'c' })),
    ],
    [items]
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
    <section className="bg-[#F7F8FA] py-9 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <AnimatedSectionHeading title="تسوق حسب الطلب" />
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={onViewAll}
              className="nodsec-btn-primary group inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>
          </div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <button
            type="button"
            onClick={() => nudgeSlide('right')}
            aria-label="السابق"
            className="absolute right-1 sm:-right-2 top-[66px] sm:top-[84px] -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#6CBE45]/35 bg-white/95 text-[#006464] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#6CBE45] hover:text-white active:scale-95"
          >
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div
            dir="ltr"
            className="w-full overflow-hidden py-3 px-1"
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
            <div
              ref={trackRef}
              className="flex w-max items-start gap-4 sm:gap-6 will-change-transform"
            >
              {repeatedItems.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const imgFailed = failedImages[cat.id];
                return (
                  <button
                    key={`${cat.copyKey}-${cat.id}`}
                    type="button"
                    dir="rtl"
                    onClick={() => {
                      if (touchMovedRef.current) return;
                      onSelectCategory(cat.id);
                    }}
                    className="group flex w-[112px] sm:w-[148px] shrink-0 flex-col items-center text-center"
                  >
                    <div
                      className={`relative flex h-[108px] w-[108px] sm:h-[144px] sm:w-[144px] items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 transition-all duration-300 ${
                        isActive
                          ? 'ring-2 ring-[#6CBE45] shadow-[0_10px_24px_rgba(108,190,69,0.22)]'
                          : 'shadow-[0_6px_18px_rgba(0,100,100,0.08)] group-hover:-translate-y-1 group-hover:shadow-[0_12px_26px_rgba(0,100,100,0.14)]'
                      }`}
                    >
                      {!imgFailed ? (
                        <img
                          src={cat.image}
                          alt={cat.label}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cat.id]: true,
                            }))
                          }
                          className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#E9F5E3] to-[#F4FAFD] text-[#006464]">
                          <Sparkles className="h-7 w-7 opacity-75" />
                        </div>
                      )}
                    </div>

                    <span
                      className={`mt-3 text-xs sm:text-sm font-extrabold leading-snug transition-colors line-clamp-2 ${
                        isActive
                          ? 'text-[#6CBE45]'
                          : 'text-[#292933] group-hover:text-[#039D55]'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => nudgeSlide('left')}
            aria-label="التالي"
            className="absolute left-1 sm:-left-2 top-[66px] sm:top-[84px] -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#6CBE45]/35 bg-white/95 text-[#006464] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#6CBE45] hover:text-white active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
