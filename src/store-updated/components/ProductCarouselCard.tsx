import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import {
  formatPrice,
  getLoyaltyPoints,
  type CurrencyCode,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';

interface ProductCarouselCardProps {
  product: PharmacyProduct;
  currency: CurrencyCode;
  inWishlist: boolean;
  qtyInCart: number;
  fullWidth?: boolean;
  onOpenProduct: (product: PharmacyProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: PharmacyProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
}

export function ProductCarouselCard({
  product,
  currency,
  inWishlist,
  qtyInCart,
  fullWidth = false,
  onOpenProduct,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
}: ProductCarouselCardProps) {
  const baseVariant = product.variants[0];
  const points = getLoyaltyPoints(baseVariant.priceYer);
  const fullStars = Math.round(product.rating);
  const outOfStock = !product.inStock;

  return (
    <article
      aria-disabled={outOfStock || undefined}
      onClick={outOfStock ? undefined : () => onOpenProduct(product)}
      className={`aura-card-box group relative flex flex-col justify-between overflow-hidden border p-2.5 sm:p-3 shadow-sm ${
        fullWidth ? 'w-full min-w-0' : 'w-[235px] sm:w-[255px] shrink-0'
      } ${
        outOfStock
          ? 'pointer-events-none select-none cursor-default border-[#D0D5DD] bg-[#EAECEF]'
          : 'cursor-pointer border-[#EAECF0] bg-white'
      }`}
    >
      {/* Subtle full-card gray tint overlay for out-of-stock matching Aura screenshot */}
      {outOfStock && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[#9CA3AF]/15"
        />
      )}

      <div>
        {/* Product Image Top with Wishlist Heart Left + Out-of-Stock Badge & Discount Red Pill Right */}
        <div
          className={`relative overflow-hidden rounded-xl ${
            outOfStock ? 'bg-[#E5E7EB]' : 'bg-[#F9FAFB]'
          }`}
        >
          <button
            type="button"
            disabled={outOfStock}
            tabIndex={outOfStock ? -1 : undefined}
            onClick={
              outOfStock
                ? undefined
                : (e) => {
                    e.stopPropagation();
                    onOpenProduct(product);
                  }
            }
            aria-label={`عرض تفاصيل ${product.name}`}
            className={`block w-full ${outOfStock ? 'cursor-default' : ''}`}
          >
            <ProductVisual
              product={product}
              className={`h-36 sm:h-44 w-full rounded-xl transition-transform duration-500 ${
                outOfStock ? 'grayscale opacity-75' : 'group-hover:scale-105'
              }`}
            />
          </button>

          {/* Out-of-Stock Dark Charcoal Badge ("كمية المخزون انتهت") at top-right matching screenshot */}
          {outOfStock && (
            <span className="pointer-events-none absolute right-1.5 top-2 z-20 rounded-md bg-[#4B5563]/90 px-2 py-1 text-[10px] sm:text-[11px] font-bold text-white shadow-sm">
              كمية المخزون انتهت
            </span>
          )}

          {/* Top-left Wishlist Heart (Aura exact position) */}
          <button
            type="button"
            disabled={outOfStock}
            tabIndex={outOfStock ? -1 : undefined}
            onClick={
              outOfStock
                ? undefined
                : (e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }
            }
            aria-label="اضف إلى قائمة الرغبات"
            className={`aura-hov-heart absolute left-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${
              outOfStock
                ? 'cursor-default bg-white/75 text-[#6CBE45]/60'
                : 'bg-white/90 text-[#6CBE45]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${inWishlist && !outOfStock ? 'fill-[#6CBE45]' : ''}`}
            />
          </button>

          {/* Red Discount Pill ("تخفيض 10%") matching screenshot */}
          {product.isSpecialOffer && product.discountPercent && (
            <span
              className={`pointer-events-none absolute right-0 z-20 inline-flex items-center gap-1 rounded-l-full bg-white py-1 pl-2 pr-1 text-[10px] sm:text-[11px] font-extrabold text-[#EF4444] shadow-md ${
                outOfStock ? 'top-11 opacity-85' : 'top-3'
              }`}
            >
              <span className="font-tabular flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#EF4444] text-[9px] sm:text-[10px] font-bold text-white">
                {product.discountPercent}%
              </span>
              <span>تخفيض</span>
            </span>
          )}
        </div>

        {/* Centered Bold Product Title */}
        <h4
          className={`mt-2.5 min-h-[40px] sm:min-h-[44px] text-center text-xs sm:text-sm font-extrabold leading-snug line-clamp-2 ${
            outOfStock ? 'text-[#667085]' : 'text-[#292933]'
          }`}
        >
          <button
            type="button"
            disabled={outOfStock}
            tabIndex={outOfStock ? -1 : undefined}
            onClick={
              outOfStock
                ? undefined
                : (e) => {
                    e.stopPropagation();
                    onOpenProduct(product);
                  }
            }
            className={
              outOfStock
                ? 'cursor-default'
                : 'transition-colors hover:text-[#6CBE45]'
            }
          >
            {product.name}
          </button>
        </h4>

        {/* Centered Price + Crossed Old Price */}
        <div
          className={`mt-1.5 flex flex-wrap items-center justify-center gap-1.5 ${
            outOfStock ? 'opacity-55' : ''
          }`}
        >
          <span className="font-tabular text-xs sm:text-sm font-extrabold text-[#6CBE45]">
            {formatPrice(baseVariant.priceYer, currency)}
          </span>
          {product.oldPriceYer && (
            <span className="font-tabular text-[11px] text-[#98A2B3] line-through">
              {formatPrice(product.oldPriceYer, currency)}
            </span>
          )}
        </div>

        {/* Centered 5-Star Rating + Review Count */}
        <div
          className={`mt-1.5 flex flex-wrap items-center justify-center gap-1 text-[10px] sm:text-[11px] text-[#667085] ${
            outOfStock ? 'opacity-55' : ''
          }`}
        >
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                  i < fullStars && !outOfStock
                    ? 'fill-[#F79009] text-[#F79009]'
                    : 'fill-[#D0D5DD] text-[#D0D5DD]'
                }`}
              />
            ))}
          </div>
          <span className="font-tabular whitespace-nowrap">
            ({product.reviewCount} التعليقات)
          </span>
        </div>

        {/* Exact Aura Loyalty Points Bar ("نقاط الولاء:") */}
        <div
          className={`mt-2.5 flex items-center justify-between rounded-md px-2.5 py-1.5 text-[11px] sm:text-xs ${
            outOfStock
              ? 'bg-[#D6DADF] text-[#475467]'
              : 'bg-[#E9F5E3] text-[#292933]'
          }`}
        >
          <span className="font-semibold">نقاط الولاء:</span>
          <span className="font-tabular font-extrabold">{points}</span>
        </div>
      </div>

      {/* Exact Aura Split Outline Button ("اضف إلى السلة" + solid green/gray cart icon box) */}
      <div className="mt-2.5 relative z-20">
        {outOfStock ? (
          <button
            type="button"
            disabled
            tabIndex={-1}
            aria-disabled="true"
            className="flex h-9 sm:h-10 w-full cursor-default items-center overflow-hidden rounded-md border border-[#B8BDC5] bg-[#F3F4F6] opacity-75"
          >
            <span className="flex-1 px-1 text-center text-[11px] sm:text-xs font-bold text-[#98A2B3] truncate">
              اضف إلى السلة
            </span>
            <span className="flex h-full w-9 sm:w-11 shrink-0 items-center justify-center bg-[#B8BDC5] text-white">
              <ShoppingCart className="h-4 w-4" />
            </span>
          </button>
        ) : qtyInCart > 0 ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-9 sm:h-10 items-center justify-between overflow-hidden rounded-lg border border-[#006464] bg-white shadow-xs"
          >
            <button
              type="button"
              aria-label="زيادة الكمية"
              onClick={() => onUpdateQty(product.id, 1)}
              className="flex h-full w-8 sm:w-10 items-center justify-center bg-[#006464] text-white transition-colors hover:bg-[#004d4d] active:scale-95"
            >
              <Plus className="h-4 w-4" />
            </button>
            <span className="font-tabular text-[11px] sm:text-xs font-extrabold text-[#006464]">
              في السلة ({qtyInCart})
            </span>
            <button
              type="button"
              aria-label="إنقاص الكمية"
              onClick={() => onUpdateQty(product.id, -1)}
              className="flex h-full w-8 sm:w-10 items-center justify-center bg-[#006464] text-white transition-colors hover:bg-[#004d4d] active:scale-95"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="group/btn flex h-9 sm:h-10 w-full items-center overflow-hidden rounded-lg border border-[#6CBE45] bg-white shadow-xs transition-all duration-200 hover:bg-[#6CBE45] hover:shadow-md active:scale-[0.98]"
          >
            <span className="flex-1 px-1 text-center text-[11px] sm:text-xs font-extrabold text-[#4D9E2D] transition-colors group-hover/btn:text-white truncate">
              اضف إلى السلة
            </span>
            <span className="flex h-full w-9 sm:w-11 shrink-0 items-center justify-center bg-[#6CBE45] text-white transition-colors group-hover/btn:bg-[#039D55]">
              <ShoppingCart className="h-4 w-4 transition-transform duration-200 group-hover/btn:scale-110" />
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
