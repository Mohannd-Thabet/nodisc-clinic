import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  type CurrencyCode,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductCarouselCard } from './ProductCarouselCard';
import { AnimatedSectionHeading } from './AnimatedSectionHeading';

interface CategoryCarouselSectionProps {
  id?: string;
  title: string;
  products: PharmacyProduct[];
  currency: CurrencyCode;
  wishlistIds: string[];
  getProductCartQty: (productId: string, variantIndex?: number) => number;
  onOpenProduct: (product: PharmacyProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: PharmacyProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onViewMore?: () => void;
  viewMoreLabel?: string;
  surfaceClass?: string;
}

export function CategoryCarouselSection({
  id,
  title,
  products,
  currency,
  wishlistIds,
  getProductCartQty,
  onOpenProduct,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
  onViewMore,
  viewMoreLabel = 'عرض المزيد',
  surfaceClass = 'bg-white',
}: CategoryCarouselSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  const scrollTrack = (dir: 'prev' | 'next') => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir === 'next' ? -270 : 270,
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className={`${surfaceClass} py-9 border-t border-[#F2F4F7]`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <AnimatedSectionHeading title={title} />

          {onViewMore && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={onViewMore}
                className="nodsec-btn-primary group inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white whitespace-nowrap"
              >
                <span>{viewMoreLabel}</span>
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>
            </div>
          )}
        </div>

        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label={`السابق في ${title}`}
            className="absolute -right-2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#6CBE45]/30 bg-white/95 text-[#006464] shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#6CBE45] hover:text-white active:scale-95"
          >
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div
            ref={trackRef}
            className="flex w-full gap-4 overflow-x-auto px-3 py-2 scroll-smooth"
          >
            {products.map((product) => (
              <ProductCarouselCard
                key={product.id}
                product={product}
                currency={currency}
                inWishlist={wishlistIds.includes(product.id)}
                qtyInCart={getProductCartQty(product.id, 0)}
                onOpenProduct={onOpenProduct}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label={`التالي في ${title}`}
            className="absolute -left-2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#6CBE45]/30 bg-white/95 text-[#006464] shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#6CBE45] hover:text-white active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
