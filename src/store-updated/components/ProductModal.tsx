import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  Info,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
} from 'lucide-react';
import {
  formatPrice,
  getLoyaltyPoints,
  type CurrencyCode,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';
import { AuraSelect } from './AuraSelect';

interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

interface ProductDetailPageViewProps {
  product: PharmacyProduct;
  allProducts: PharmacyProduct[];
  currency: CurrencyCode;
  wishlistIds: string[];
  onGoHome: () => void;
  onSelectCategory: () => void;
  onSelectProduct: (product: PharmacyProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: PharmacyProduct,
    variantIndex: number,
    quantity: number
  ) => void;
  onBuyNow: (
    product: PharmacyProduct,
    variantIndex: number,
    quantity: number
  ) => void;
}

export function ProductDetailPageView({
  product,
  allProducts,
  currency,
  wishlistIds,
  onGoHome,
  onSelectCategory,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}: ProductDetailPageViewProps) {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewsByProduct, setReviewsByProduct] = useState<
    Record<string, ProductReview[]>
  >({});
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [prevProductId, setPrevProductId] = useState<string | null>(null);

  const relatedTrackRef = useRef<HTMLDivElement>(null);

  if (product.id !== prevProductId) {
    setPrevProductId(product.id);
    setSelectedVariant(0);
    setQuantity(1);
    setShowReviewForm(false);
  }

  const variant = product.variants[selectedVariant] ?? product.variants[0];
  const points = getLoyaltyPoints(variant.priceYer * quantity);
  const inWishlist = wishlistIds.includes(product.id);
  const outOfStock = !product.inStock;

  const userReviews = reviewsByProduct[product.id] ?? [];
  const totalReviewCount = product.reviewCount + userReviews.length;

  const relatedProducts = allProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : allProducts.filter((p) => p.id !== product.id).slice(0, 6);

  const bestSellingList = allProducts
    .filter((p) => p.isBestSeller && p.id !== product.id)
    .slice(0, 5);

  const packageDetails = product.packageDetails ?? [
    `العلامة التجارية: ${product.brand}`,
    `المادة الفعالة / التركيبة: ${product.activeIngredient}`,
    `الأحجام المتوفرة: ${product.variants.map((v) => v.label).join(' · ')}`,
    `رقم الباركود المعتمد: ${product.barcode}`,
  ];

  const commonIndications = product.indications ?? [
    `منتج معتمد ضمن قسم ${product.categoryLabel} للاستخدام العلاجي والوقائي اليومي.`,
    product.description,
    product.requiresPrescription
      ? 'يُصرف بموجب وصفة طبية معتمدة بعد مراجعة الصيدلي المناوب.'
      : 'مناسب للاستخدام الآمن وفق الإرشادات المرفقة على العبوة.',
  ];

  const warningsList = product.warnings ?? [
    product.pharmacistNote,
    'يُحفظ بعيداً عن متناول الأطفال وفي درجة حرارة مناسبة بعيداً عن الرطوبة وأشعة الشمس المباشرة.',
    'في حال ظهور أي تحسس أو أعراض غير معتادة، يرجى التوقف عن الاستخدام واستشارة الطبيب أو الصيدلي فوراً.',
  ];

  const switchProduct = (target: PharmacyProduct) => {
    setSelectedVariant(0);
    setQuantity(1);
    setShowReviewForm(false);
    onSelectProduct(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollRelated = (dir: 'prev' | 'next') => {
    if (!relatedTrackRef.current) return;
    relatedTrackRef.current.scrollBy({
      left: dir === 'next' ? -260 : 260,
      behavior: 'smooth',
    });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerComment.trim()) return;
    const entry: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewerName.trim() || 'عميل نودسيك كلينك',
      rating: reviewerRating,
      comment: reviewerComment.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    setReviewsByProduct((prev) => ({
      ...prev,
      [product.id]: [entry, ...(prev[product.id] ?? [])],
    }));
    setReviewerName('');
    setReviewerComment('');
    setReviewerRating(5);
    setShowReviewForm(false);
  };

  return (
    <main className="min-h-[75vh] bg-[#F7F8FA] py-5 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#667085]"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="transition-colors hover:text-[#6CBE45]"
            >
              الصفحة الرئيسية
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onSelectCategory}
              className="transition-colors hover:text-[#6CBE45]"
            >
              {product.categoryLabel}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#292933]">{product.name}</span>
          </nav>

          <button
            type="button"
            onClick={onSelectCategory}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#EAECF0] bg-white px-3.5 py-1.5 text-xs font-bold text-[#006464] shadow-sm transition-colors hover:border-[#6CBE45] hover:text-[#6CBE45]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>العودة للقسم</span>
          </button>
        </div>

        {/* Main Aura Product Detail Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Right/Main Column (Product Card + الوصف + التعليقات + منتجات ذات صله) */}
          <div className="space-y-6 lg:col-span-8">
            {/* 1. Main Product Summary Card */}
            <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 sm:p-7 shadow-sm">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                {/* Product Visual Box */}
                <div className="relative md:col-span-5">
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-[#F2F4F7] p-4 ${
                      outOfStock ? 'bg-[#EAECEF]' : 'bg-[#F9FAFB]'
                    }`}
                  >
                    <ProductVisual
                      product={product}
                      className={`h-64 w-full rounded-xl ${
                        outOfStock ? 'grayscale opacity-75' : ''
                      }`}
                    />

                    {/* Top-left Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label="اضف إلى قائمة الرغبات"
                      className="aura-hov-heart absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#6CBE45] shadow-sm"
                    >
                      <Heart
                        className={`h-4 w-4 ${inWishlist ? 'fill-[#6CBE45]' : ''}`}
                      />
                    </button>

                    {/* Out of Stock Badge */}
                    {outOfStock && (
                      <span className="absolute right-3 top-3 z-10 rounded-md bg-[#4B5563]/90 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                        كمية المخزون انتهت
                      </span>
                    )}

                    {/* Discount Red Pill */}
                    {product.isSpecialOffer && product.discountPercent && (
                      <span
                        className={`absolute right-0 z-10 inline-flex items-center gap-1.5 rounded-l-full bg-white py-1 pl-2.5 pr-1.5 text-xs font-extrabold text-[#EF4444] shadow-md ${
                          outOfStock ? 'top-12' : 'top-3'
                        }`}
                      >
                        <span className="font-tabular flex h-6 w-6 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-bold text-white">
                          {product.discountPercent}%
                        </span>
                        <span>تخفيض</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Metadata & Actions */}
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    {/* Top Row: Nodsec / Brand on right, Barcode on left */}
                    <div className="flex items-start justify-between gap-4 border-b border-[#F2F4F7] pb-3">
                      <div className="flex items-center gap-2">
                        <img
                          src="/assets/aistudio/file_00000000635c8211a409b399c126ff23_392bc3ef.png"
                          alt="شعار نودسيك كلينك"
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 rounded-lg object-contain"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-[#292933]">
                            نودسيك كلينك · {product.brand}
                          </p>
                          <p className="text-[11px] text-[#667085]">
                            {product.categoryLabel}
                          </p>
                        </div>
                      </div>

                      <div className="text-left">
                        <p className="text-[11px] font-bold text-[#667085]">
                          الباركود:
                        </p>
                        <p className="font-tabular text-xs font-bold text-[#292933]">
                          {product.barcode}
                        </p>
                      </div>
                    </div>

                    {/* Title */}
                    <h1
                      id="pdp-title"
                      className="mt-4 text-center md:text-right text-xl sm:text-2xl font-extrabold leading-snug text-[#292933]"
                    >
                      {product.name}
                    </h1>

                    {/* Rating + Review Count + Loyalty Points Row */}
                    <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs text-[#667085]">
                      <span className="inline-flex items-center gap-1 font-bold text-[#292933]">
                        <Star className="h-4 w-4 fill-[#6CBE45] text-[#6CBE45]" />
                        <span className="font-tabular">{product.rating}</span>
                      </span>
                      <span aria-hidden="true">|</span>
                      <span className="font-tabular">
                        {totalReviewCount} التعليقات
                      </span>
                      <span aria-hidden="true">|</span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#292933]">
                        <Award className="h-4 w-4 text-[#F79009]" />
                        <span>نقاط الولاء:</span>
                        <span className="font-tabular text-[#006464]">
                          {points}
                        </span>
                      </span>
                    </div>

                    {/* Price Row */}
                    <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F9FAFB] px-4 py-3 border border-[#EAECF0]">
                      <span className="text-sm font-bold text-[#292933]">
                        السعر
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        {product.oldPriceYer && (
                          <span className="font-tabular text-sm text-[#98A2B3] line-through">
                            {formatPrice(product.oldPriceYer, currency)}
                          </span>
                        )}
                        <span className="font-tabular text-xl font-extrabold text-[#6CBE45]">
                          {formatPrice(variant.priceYer, currency)}
                        </span>
                      </div>
                    </div>

                    {/* Variants Selector */}
                    {product.variants.length > 1 && (
                      <div className="mt-4">
                        <p className="mb-2 text-xs font-bold text-[#292933]">
                          اختر العبوة / الحجم
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.variants.map((v, idx) => (
                            <button
                              key={v.label}
                              type="button"
                              onClick={() => setSelectedVariant(idx)}
                              className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                                selectedVariant === idx
                                  ? 'border-[#6CBE45] bg-[#6CBE45] text-white'
                                  : 'border-[#D0D5DD] bg-white text-[#292933] hover:border-[#6CBE45]'
                              }`}
                            >
                              {v.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quantity + Stacked Aura Buttons ("اضف إلى السلة" & "اشتري الآن") */}
                  <div className="mt-6 space-y-3">
                    {outOfStock ? (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="w-full min-h-[46px] cursor-not-allowed rounded-lg bg-[#D0D5DD] px-5 py-2.5 text-sm font-bold text-[#667085]"
                      >
                        كمية المخزون انتهت · غير متوفر حالياً
                      </button>
                    ) : (
                      <>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-bold text-[#292933]">
                            الكمية المطلوبة:
                          </span>
                          <div className="flex h-10 items-center overflow-hidden rounded-md border border-[#D0D5DD]">
                            <button
                              type="button"
                              aria-label="زيادة الكمية"
                              onClick={() => setQuantity((q) => q + 1)}
                              className="flex h-full w-10 items-center justify-center bg-[#006464] text-white hover:bg-[#004d4d]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                            <span className="font-tabular w-11 text-center text-sm font-bold text-[#292933]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="إنقاص الكمية"
                              onClick={() =>
                                setQuantity((q) => Math.max(1, q - 1))
                              }
                              className="flex h-full w-10 items-center justify-center bg-[#006464] text-white hover:bg-[#004d4d]"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart(product, selectedVariant, quantity)
                            }
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#6CBE45] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#039D55]"
                          >
                            <ShoppingBag className="h-4 w-4" />
                            <span>اضف إلى السلة</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onBuyNow(product, selectedVariant, quantity)
                            }
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border-2 border-[#006464] bg-white px-5 py-2.5 text-sm font-bold text-[#006464] transition-colors hover:bg-[#006464] hover:text-white"
                          >
                            <ShoppingCart className="h-4 w-4" />
                            <span>اشتري الآن</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Structured Clinical Description Card ("الوصف") */}
            <section className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm">
              <div className="mb-5 border-b border-[#EAECF0] pb-2">
                <h2 className="aura-section-title inline-block pb-2.5 text-lg font-extrabold text-[#292933]">
                  الوصف
                </h2>
              </div>

              <div className="space-y-5 text-sm leading-relaxed text-[#292933]">
                {/* 1. التعريف بالمنتج / الدواء */}
                <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-[#006464]">
                    <Info className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                    <span>{product.name}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                    {product.description}
                  </p>
                </div>

                {/* 2. بيانات العبوة */}
                <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#292933]">
                    <Package className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                    <span>بيانات العبوة</span>
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#475467]">
                    {packageDetails.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6CBE45]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. دواعي الاستعمال الشائعة */}
                <div className="rounded-xl border border-[#EAECF0] bg-white p-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#292933]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#006464]" />
                    <span>دواعي الاستعمال الشائعة</span>
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#475467]">
                    {commonIndications.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#006464]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. الجرعة العامة وطريقة الاستخدام */}
                <div className="rounded-xl border border-[#E9F5E3] bg-[#F5FBF2] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#006464]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                    <span>الجرعة العامة وطريقة الاستخدام</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#292933]">
                    {product.usageGuide}
                  </p>
                </div>

                {/* 5. موانع الاستعمال والتحذيرات */}
                <div className="rounded-xl border border-[#FECDCA] bg-[#FEF3F2] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#B42318]">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#F04438]" />
                    <span>موانع الاستعمال والتحذيرات</span>
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#7A271A]">
                    {warningsList.map((warn, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04438]" />
                        <span>{warn}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 3. Reviews & Ratings Card ("التعليقات والتقييمات") */}
            <section className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-[#292933]">
                  التعليقات والتقييمات
                </h2>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="rounded-md border border-[#6CBE45] px-3 py-1.5 text-xs font-bold text-[#6CBE45] hover:bg-[#6CBE45] hover:text-white transition-colors"
                >
                  {showReviewForm ? 'إلغاء' : 'أضف تقييمك'}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#F5D08A] bg-[#FEF9EC] px-5 py-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-tabular text-3xl font-extrabold text-[#292933]">
                    {product.rating}
                  </span>
                  <span className="text-xs font-semibold text-[#475467]">
                    من 5.0
                  </span>
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(product.rating)
                            ? 'fill-[#F79009] text-[#F79009]'
                            : 'fill-[#D0D5DD] text-[#D0D5DD]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 font-tabular text-xs text-[#667085]">
                    ({totalReviewCount} التعليقات)
                  </p>
                </div>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="mt-4 space-y-3 rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="الاسم (اختياري)"
                      className="h-10 rounded-md border border-[#D0D5DD] bg-white px-3 text-xs focus:border-[#6CBE45] focus:outline-none"
                    />
                    <AuraSelect
                      ariaLabel="التقييم"
                      value={String(reviewerRating)}
                      options={[
                        { value: '5', label: '5 نجوم · ممتاز' },
                        { value: '4', label: '4 نجوم · جيد جداً' },
                        { value: '3', label: '3 نجوم · جيد' },
                      ]}
                      onChange={(val) => setReviewerRating(Number(val))}
                      buttonClassName="h-10 rounded-md text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    placeholder="اكتب رأيك حول جودة المنتج وفعاليته..."
                    className="w-full rounded-md border border-[#D0D5DD] bg-white p-3 text-xs focus:border-[#6CBE45] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-md bg-[#6CBE45] px-4 py-2 text-xs font-bold text-white hover:bg-[#039D55]"
                  >
                    نشر التقييم
                  </button>
                </form>
              )}

              {userReviews.length === 0 ? (
                <div className="mt-4 rounded bg-[#E5E7EB] py-2.5 text-center text-xs font-semibold text-[#667085]">
                  لا توجد مراجعات مكتوبة لهذا المنتج حتى الآن.
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {userReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-[#EAECF0] p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#292933]">
                          {rev.author}
                        </span>
                        <span className="font-tabular text-[#667085]">
                          {rev.date}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[#475467]">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 4. Related Products Carousel ("منتجات ذات صله") */}
            <section className="rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-extrabold text-[#292933]">
                منتجات ذات صله
              </h2>

              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => scrollRelated('prev')}
                  aria-label="السابق في المنتجات ذات الصلة"
                  className="absolute -right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#292933] shadow-sm hover:bg-[#6CBE45] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div
                  ref={relatedTrackRef}
                  className="flex w-full gap-4 overflow-x-auto px-3 py-1 scroll-smooth"
                >
                  {fallbackRelated.map((rel) => {
                    const relOutOfStock = !rel.inStock;
                    return (
                    <div
                      key={rel.id}
                      aria-disabled={relOutOfStock || undefined}
                      onClick={relOutOfStock ? undefined : () => switchProduct(rel)}
                      className={`flex w-56 shrink-0 flex-col justify-between rounded-2xl border p-3.5 text-center shadow-sm ${
                        relOutOfStock
                          ? 'pointer-events-none select-none cursor-default border-[#D0D5DD] bg-[#EAECEF]'
                          : 'cursor-pointer border-[#EAECF0] bg-white transition-colors hover:border-[#6CBE45]'
                      }`}
                    >
                      <div>
                        <button
                          type="button"
                          disabled={relOutOfStock}
                          tabIndex={relOutOfStock ? -1 : undefined}
                          onClick={
                            relOutOfStock
                              ? undefined
                              : (e) => {
                                  e.stopPropagation();
                                  switchProduct(rel);
                                }
                          }
                          className={`block w-full ${relOutOfStock ? 'cursor-default' : ''}`}
                        >
                          <ProductVisual
                            product={rel}
                            className={`h-36 w-full rounded-xl ${
                              relOutOfStock ? 'grayscale opacity-75' : ''
                            }`}
                          />
                        </button>
                        <h3 className="mt-3 min-h-[40px] text-xs font-bold leading-snug text-[#292933] line-clamp-2">
                          <button
                            type="button"
                            disabled={relOutOfStock}
                            tabIndex={relOutOfStock ? -1 : undefined}
                            onClick={
                              relOutOfStock
                                ? undefined
                                : (e) => {
                                    e.stopPropagation();
                                    switchProduct(rel);
                                  }
                            }
                            className={relOutOfStock ? 'cursor-default text-[#667085]' : 'hover:text-[#6CBE45]'}
                          >
                            {rel.name}
                          </button>
                        </h3>
                        <p className={`mt-2 font-tabular text-sm font-extrabold text-[#6CBE45] ${relOutOfStock ? 'opacity-55' : ''}`}>
                          {formatPrice(rel.variants[0].priceYer, currency)}
                        </p>
                      </div>

                      <div className="mt-3">
                        {relOutOfStock ? (
                          <button
                            type="button"
                            disabled
                            tabIndex={-1}
                            aria-disabled="true"
                            className="w-full cursor-default rounded-md bg-[#E5E7EB] py-2 text-[11px] font-bold text-[#98A2B3]"
                          >
                            كمية المخزون انتهت
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(rel, 0, 1);
                            }}
                            className="flex h-9 w-full items-center overflow-hidden rounded-md border border-[#6CBE45] bg-white hover:bg-[#6CBE45]/5"
                          >
                            <span className="flex-1 text-center text-xs font-bold text-[#6CBE45]">
                              اضف إلى السلة
                            </span>
                            <span className="flex h-full w-10 shrink-0 items-center justify-center bg-[#6CBE45] text-white">
                              <ShoppingCart className="h-4 w-4" />
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => scrollRelated('next')}
                  aria-label="التالي في المنتجات ذات الصلة"
                  className="absolute -left-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAECF0] bg-white text-[#292933] shadow-sm hover:bg-[#6CBE45] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </section>
          </div>

          {/* Left Sidebar Column ("المنتجات الأكثر مبيعاً") */}
          <aside className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-sm lg:col-span-4 lg:sticky lg:top-20">
            <div className="mb-4 border-b border-[#EAECF0] pb-2.5">
              <h2 className="inline-block border-b-2 border-[#6CBE45] pb-2 text-base font-extrabold text-[#292933]">
                المنتجات الأكثر مبيعاً
              </h2>
            </div>

            <div className="divide-y divide-[#F2F4F7]">
              {bestSellingList.map((item) => {
                const itemOutOfStock = !item.inStock;
                return (
                <button
                  key={item.id}
                  type="button"
                  disabled={itemOutOfStock}
                  tabIndex={itemOutOfStock ? -1 : undefined}
                  onClick={itemOutOfStock ? undefined : () => switchProduct(item)}
                  className={`group flex w-full items-center gap-3.5 py-3.5 text-right rounded-lg px-1 ${
                    itemOutOfStock
                      ? 'pointer-events-none select-none cursor-default opacity-65'
                      : 'transition-colors hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#EAECF0] bg-[#F9FAFB]">
                    <ProductVisual
                      product={item}
                      className={`h-full w-full ${
                        !item.inStock ? 'grayscale opacity-75' : ''
                      }`}
                    />
                    {item.isSpecialOffer && item.discountPercent && (
                      <span className="absolute right-0 top-1 inline-flex items-center gap-1 rounded-l-full bg-white py-0.5 pl-1.5 pr-1 text-[9px] font-extrabold text-[#EF4444] shadow">
                        <span className="font-tabular flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[8px] text-white">
                          {item.discountPercent}%
                        </span>
                        <span>تخفيض</span>
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold leading-snug text-[#292933] line-clamp-2 group-hover:text-[#6CBE45]">
                      {item.name}
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <span className="font-tabular text-xs font-extrabold text-[#6CBE45]">
                        {formatPrice(item.variants[0].priceYer, currency)}
                      </span>
                      {item.oldPriceYer && (
                        <span className="font-tabular text-[11px] text-[#98A2B3] line-through">
                          {formatPrice(item.oldPriceYer, currency)}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
              })}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
