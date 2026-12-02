import { useEffect, useRef } from 'react';

interface AnimatedSectionHeadingProps {
  title: string;
  subtitle?: string;
  as?: 'h2' | 'h3';
  className?: string;
}

export function AnimatedSectionHeading({
  title,
  subtitle,
  as: Tag = 'h3',
  className = '',
}: AnimatedSectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rightOrbRef = useRef<HTMLSpanElement>(null);
  const leftOrbRef = useRef<HTMLSpanElement>(null);
  const rightBarRef = useRef<HTMLDivElement>(null);
  const leftBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrollMotion = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const progress = Math.min(
        1,
        Math.max(0, (viewportH - rect.top) / (viewportH + rect.height))
      );

      // Symmetrical scroll-driven wave: orbs glide outward & lines expand smoothly
      const orbTravel = (progress * 82).toFixed(1);
      const scaleVal = (0.76 + Math.sin(progress * Math.PI) * 0.24).toFixed(3);

      if (rightOrbRef.current) {
        rightOrbRef.current.style.left = `${orbTravel}%`;
      }
      if (leftOrbRef.current) {
        leftOrbRef.current.style.right = `${orbTravel}%`;
      }
      if (rightBarRef.current) {
        rightBarRef.current.style.transform = `scaleX(${scaleVal})`;
      }
      if (leftBarRef.current) {
        leftBarRef.current.style.transform = `scaleX(${scaleVal})`;
      }
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateScrollMotion);
    };

    updateScrollMotion();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className={`w-full text-center ${className}`}>
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        {/* Right Flanking Animated Line (RTL Start; inner tip is LEFT edge) */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="nodsec-heading-line-right relative flex flex-1 items-center"
        >
          {/* Glowing rotating diamond tip hugging the title */}
          <span className="nodsec-heading-diamond mr-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px] bg-gradient-to-br from-[#6CBE45] to-[#006464]" />

          {/* Base tapered architectural line + traveling beam */}
          <div
            ref={rightBarRef}
            style={{ transformOrigin: 'left center' }}
            className="relative h-[3.5px] w-full overflow-hidden rounded-full bg-gradient-to-r from-[#6CBE45] via-[#006464]/55 to-transparent transition-transform duration-150 ease-out"
          >
            <span className="nodsec-heading-beam-left absolute inset-y-0 left-0 w-24 rounded-full bg-gradient-to-r from-transparent via-[#ACEC98] to-white" />
          </div>

          {/* Scroll-reactive gliding energy bead */}
          <span
            ref={rightOrbRef}
            style={{ left: '0%' }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-2.5 w-7 rounded-full bg-gradient-to-r from-[#6CBE45] to-[#006464] shadow-[0_0_12px_rgba(108,190,69,0.75)] transition-[left] duration-75 ease-out"
          />
        </div>

        {/* Centered Crisp Section Title */}
        <Tag className="shrink-0 max-w-[66%] sm:max-w-none px-1 text-lg sm:text-2xl font-black leading-snug text-[#1F242D]">
          {title}
        </Tag>

        {/* Left Flanking Animated Line (RTL End; inner tip is RIGHT edge) */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="nodsec-heading-line-left relative flex flex-1 items-center"
        >
          {/* Base tapered architectural line + traveling beam */}
          <div
            ref={leftBarRef}
            style={{ transformOrigin: 'right center' }}
            className="relative h-[3.5px] w-full overflow-hidden rounded-full bg-gradient-to-l from-[#6CBE45] via-[#006464]/55 to-transparent transition-transform duration-150 ease-out"
          >
            <span className="nodsec-heading-beam-right absolute inset-y-0 right-0 w-24 rounded-full bg-gradient-to-l from-transparent via-[#ACEC98] to-white" />
          </div>

          {/* Scroll-reactive gliding energy bead */}
          <span
            ref={leftOrbRef}
            style={{ right: '0%' }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-2.5 w-7 rounded-full bg-gradient-to-l from-[#6CBE45] to-[#006464] shadow-[0_0_12px_rgba(108,190,69,0.75)] transition-[right] duration-75 ease-out"
          />

          {/* Glowing rotating diamond tip hugging the title */}
          <span className="nodsec-heading-diamond ml-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px] bg-gradient-to-br from-[#006464] to-[#6CBE45]" />
        </div>
      </div>

      {subtitle && (
        <p className="mt-2 text-xs sm:text-sm font-medium text-[#475467]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
