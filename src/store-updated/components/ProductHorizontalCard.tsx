import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import {
  formatPrice,
  type CurrencyCode,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';

interface ProductHorizontalCardProps {
  product: PharmacyProduct;
  currency: CurrencyCode;
  inWishlist: boolean;
  qtyInCart: number;
  className?: string;
  onOpenProduct: (product: PharmacyProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: PharmacyProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
}

export function ProductHorizontalCard({
  product,
  currency,
  inWishlist,
  qtyInCart,
  className = '',
  onOpenProduct,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
}: ProductHorizontalCardProps) {
  const baseVariant = product.variants[0];
  const outOfStock = !product.inStock;

  return (
    <article
      aria-disabled={outOfStock || undefined}
      onClick={outOfStock ? undefined : () => onOpenProduct(product)}
      className={`aura-card-box group relative flex overflow-hidden border shadow-sm ${
        outOfStock
          ? 'pointer-events-none select-none cursor-default border-[#D0D5DD] bg-[#EAECEF]'
          : 'cursor-pointer border-[#EAECF0] bg-white'
      } ${className}`}
    >
      {/* Right Image Side (RTL img-box2) */}
      <div
        className={`relative w-32 shrink-0 sm:w-36 ${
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
          aria-label={`تفاصيل ${product.name}`}
          className={`block h-full w-full ${outOfStock ? 'cursor-default' : ''}`}
        >
          <ProductVisual
            product={product}
            className={`h-full min-h-[168px] w-full rounded-r-[12px] transition-transform duration-500 ${
              outOfStock ? 'grayscale opacity-75' : 'group-hover:scale-105'
            }`}
          />
        </button>

        {outOfStock && (
          <span className="absolute right-1.5 top-2 z-10 rounded bg-[#4B5563]/90 px-2 py-0.5 text-[10px] font-bold text-white">
            كمية المخزون انتهت
          </span>
        )}

        {/* Hover Wishlist Heart matching Aura absolute-top-right-product */}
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
          className={`aura-hov-heart absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-[24%] bg-white/90 shadow-sm ${
            outOfStock
              ? 'cursor-default opacity-60 text-[#98A2B3]'
              : inWishlist
              ? 'text-[#6CBE45] bg-[#ACEC98]/50'
              : 'text-[#34951B]'
          }`}
        >
          <Heart className={`h-4 w-4 ${inWishlist && !outOfStock ? 'fill-[#6CBE45]' : ''}`} />
        </button>

        {/* Special Offer Discount Tag */}
        {product.isSpecialOffer && product.discountPercent && (
          <span className="font-tabular absolute bottom-2 right-2 rounded bg-[#6CBE45] px-2 py-0.5 text-[11px] font-bold text-white">
            -{product.discountPercent}%
          </span>
        )}
      </div>

      {/* Left Info Side (RTL product-box-discrip) */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#667085]">
            <span className="font-bold text-[#006464] truncate">
              {product.brand}
            </span>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[#F79009]">
              <Star className="h-3 w-3 fill-[#F79009]" />
              <span className="font-tabular font-bold">{product.rating}</span>
            </span>
          </div>

          <h4
            className={`mt-1.5 text-sm font-extrabold leading-snug line-clamp-2 ${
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
              className={`text-right ${
                outOfStock
                  ? 'cursor-default'
                  : 'transition-colors hover:text-[#6CBE45]'
              }`}
            >
              {product.name}
            </button>
          </h4>

          <p className="mt-1 text-[11px] font-medium text-[#667085] line-clamp-1">
            {product.categoryLabel}
            {product.requiresPrescription ? ' · بوصفة طبية' : ''}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#F2F4F7]">
          <div
            className={`flex items-baseline justify-between mb-2.5 ${
              outOfStock ? 'opacity-60' : ''
            }`}
          >
            <span className="font-tabular text-sm font-extrabold text-[#6CBE45]">
              {formatPrice(baseVariant.priceYer, currency)}
            </span>
            <span className="text-[11px] font-medium text-[#667085]">
              {baseVariant.label}
            </span>
          </div>

          {outOfStock ? (
            <button
              type="button"
              disabled
              tabIndex={-1}
              aria-disabled="true"
              className="flex h-9 w-full cursor-default items-center justify-center gap-1.5 rounded-md bg-[#D0D5DD] px-3 text-xs font-bold text-[#667085]"
            >
              <span>كمية المخزون انتهت</span>
            </button>
          ) : qtyInCart > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex h-9 items-center justify-between overflow-hidden rounded-lg border border-[#006464] bg-white shadow-xs"
            >
              <button
                type="button"
                aria-label="زيادة الكمية"
                onClick={() => onUpdateQty(product.id, 1)}
                className="flex h-full w-9 items-center justify-center bg-[#006464] text-white transition-colors hover:bg-[#004d4d] active:scale-95"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <span className="font-tabular text-xs font-extrabold text-[#006464]">
                في السلة ({qtyInCart})
              </span>
              <button
                type="button"
                aria-label="إنقاص الكمية"
                onClick={() => onUpdateQty(product.id, -1)}
                className="flex h-full w-9 items-center justify-center bg-[#006464] text-white transition-colors hover:bg-[#004d4d] active:scale-95"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="nodsec-btn-primary flex h-9 w-full items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-extrabold text-white"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>اضف إلى السلة</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
