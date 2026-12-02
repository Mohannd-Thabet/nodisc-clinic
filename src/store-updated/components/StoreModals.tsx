import { useState, type FormEvent } from 'react';
import {
  X,
  Heart,
  ShoppingCart,
  Trash2,
  User,
  PackageSearch,
  CheckCircle2,
  RotateCcw,
  Bell,
  Star,
} from 'lucide-react';
import {
  ORDER_STATUS_STEPS,
  PHARMACY_PRODUCTS,
  formatPrice,
  getLoyaltyPoints,
  type CurrencyCode,
  type CustomerProfile,
  type OrderRecord,
  type PharmacyProduct,
  type StoreNotification,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';
import { AuraSelect } from './AuraSelect';

/* ==================== WISHLIST DRAWER ==================== */
interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  currency: CurrencyCode;
  onClose: () => void;
  onRemoveWishlist: (id: string) => void;
  onMoveToCart: (product: PharmacyProduct) => void;
  onOpenProduct?: (product: PharmacyProduct) => void;
}

export function WishlistDrawer({
  isOpen,
  wishlistIds,
  currency,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onOpenProduct,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  const items = PHARMACY_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292933]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="قائمة المفضلة"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#F7F8FA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-[#6CBE45] text-[#6CBE45]" />
            <h2 className="text-lg font-bold text-[#292933]">
              قائمة الرغبات ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المفضلة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAECF0] text-[#292933] hover:bg-[#F2F4F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#EAECF0] bg-white py-12 text-center shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6CBE45]/12 text-[#6CBE45]">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#292933]">
                المفضلة فارغة حالياً
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#667085]">
                اضغط على أيقونة القلب فوق أي منتج لحفظه والرجوع إليه لاحقاً.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {items.map((product) => {
                const baseVariant = product.variants[0];
                const points = getLoyaltyPoints(baseVariant.priceYer);
                const fullStars = Math.round(product.rating);
                const outOfStock = !product.inStock;

                return (
                  <article
                    key={product.id}
                    aria-disabled={outOfStock || undefined}
                    onClick={
                      outOfStock
                        ? undefined
                        : () => {
                            if (onOpenProduct) {
                              onClose();
                              onOpenProduct(product);
                            }
                          }
                    }
                    className={`aura-card-box group relative flex flex-col justify-between overflow-hidden border p-2.5 sm:p-3 shadow-sm ${
                      outOfStock
                        ? 'cursor-default border-[#D0D5DD] bg-[#EAECEF]'
                        : 'cursor-pointer border-[#EAECF0] bg-white'
                    }`}
                  >
                    {outOfStock && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 bg-[#9CA3AF]/15"
                      />
                    )}

                    <div>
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
                                  if (onOpenProduct) {
                                    onClose();
                                    onOpenProduct(product);
                                  }
                                }
                          }
                          className={`block w-full ${outOfStock ? 'cursor-default' : ''}`}
                          aria-label={`عرض تفاصيل ${product.name}`}
                        >
                          <ProductVisual
                            product={product}
                            className={`h-32 sm:h-36 w-full rounded-xl ${
                              outOfStock ? 'grayscale opacity-75' : ''
                            }`}
                          />
                        </button>

                        {outOfStock && (
                          <span className="pointer-events-none absolute right-1.5 top-2 z-20 rounded-md bg-[#4B5563]/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                            كمية المخزون انتهت
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveWishlist(product.id);
                          }}
                          aria-label="إزالة من المفضلة"
                          className="absolute left-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#F04438] shadow-sm transition-colors hover:bg-[#FEE4E2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>

                        {product.isSpecialOffer && product.discountPercent && (
                          <span
                            className={`pointer-events-none absolute right-0 z-20 inline-flex items-center gap-1 rounded-l-full bg-white py-0.5 pl-2 pr-1 text-[10px] font-extrabold text-[#EF4444] shadow-md ${
                              outOfStock ? 'top-9 opacity-85' : 'top-2.5'
                            }`}
                          >
                            <span className="font-tabular flex h-5 w-5 items-center justify-center rounded-full bg-[#EF4444] text-[9px] font-bold text-white">
                              {product.discountPercent}%
                            </span>
                            <span>تخفيض</span>
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-2.5 min-h-[38px] text-center text-xs font-bold leading-snug line-clamp-2 ${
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
                                  if (onOpenProduct) {
                                    onClose();
                                    onOpenProduct(product);
                                  }
                                }
                          }
                          className={outOfStock ? 'cursor-default' : 'hover:text-[#6CBE45]'}
                        >
                          {product.name}
                        </button>
                      </h3>

                      <div
                        className={`mt-1 flex flex-wrap items-center justify-center gap-1.5 ${
                          outOfStock ? 'opacity-55' : ''
                        }`}
                      >
                        <span className="font-tabular text-xs font-extrabold text-[#6CBE45]">
                          {formatPrice(baseVariant.priceYer, currency)}
                        </span>
                        {product.oldPriceYer && (
                          <span className="font-tabular text-[10px] text-[#98A2B3] line-through">
                            {formatPrice(product.oldPriceYer, currency)}
                          </span>
                        )}
                      </div>

                      <div
                        className={`mt-1 flex flex-wrap items-center justify-center gap-1 text-[10px] text-[#667085] ${
                          outOfStock ? 'opacity-55' : ''
                        }`}
                      >
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < fullStars && !outOfStock
                                  ? 'fill-[#F79009] text-[#F79009]'
                                  : 'fill-[#D0D5DD] text-[#D0D5DD]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-tabular whitespace-nowrap">
                          ({product.reviewCount})
                        </span>
                      </div>

                      <div
                        className={`mt-2 flex items-center justify-between rounded-md px-2 py-1 text-[10px] ${
                          outOfStock
                            ? 'bg-[#D6DADF] text-[#475467]'
                            : 'bg-[#E9F5E3] text-[#292933]'
                        }`}
                      >
                        <span className="font-semibold">نقاط الولاء:</span>
                        <span className="font-tabular font-extrabold">{points}</span>
                      </div>
                    </div>

                    <div className="mt-2.5 relative z-20">
                      {outOfStock ? (
                        <button
                          type="button"
                          disabled
                          tabIndex={-1}
                          aria-disabled="true"
                          className="flex h-9 w-full cursor-default items-center overflow-hidden rounded-md border border-[#B8BDC5] bg-[#F3F4F6] opacity-75"
                        >
                          <span className="flex-1 px-1 text-center text-[11px] font-bold text-[#98A2B3] truncate">
                            غير متوفر
                          </span>
                          <span className="flex h-full w-9 shrink-0 items-center justify-center bg-[#B8BDC5] text-white">
                            <ShoppingCart className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onMoveToCart(product);
                            onRemoveWishlist(product.id);
                          }}
                          className="flex h-9 w-full items-center overflow-hidden rounded-md border border-[#6CBE45] bg-white transition-colors hover:bg-[#6CBE45]/5"
                        >
                          <span className="flex-1 px-1 text-center text-[11px] font-bold text-[#6CBE45] truncate">
                            نقل إلى السلة
                          </span>
                          <span className="flex h-full w-9 shrink-0 items-center justify-center bg-[#6CBE45] text-white">
                            <ShoppingCart className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== CUSTOMER ACCOUNT MODAL ==================== */
interface AccountModalProps {
  isOpen: boolean;
  customer: CustomerProfile;
  orders: OrderRecord[];
  currency: CurrencyCode;
  onClose: () => void;
  onSaveProfile: (profile: CustomerProfile) => void;
  onLogout: () => void;
  onTrackOrder: (orderNumber: string) => void;
  onReorder: (order: OrderRecord) => void;
}

export function AccountModal({
  isOpen,
  customer,
  orders,
  currency,
  onClose,
  onSaveProfile,
  onLogout,
  onTrackOrder,
  onReorder,
}: AccountModalProps) {
  const [name, setName] = useState(customer.name || '');
  const [phone, setPhone] = useState(customer.phone || '');
  const [city, setCity] = useState(customer.city || 'صنعاء - حدة');
  const [address, setAddress] = useState(customer.address || '');
  const [tab, setTab] = useState<'profile' | 'orders'>('profile');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSaveProfile({
      name: name.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      loggedIn: true,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292933]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="حساب العميل"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6CBE45]/15 text-[#6CBE45]">
              <User className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#292933]">
                {customer.loggedIn ? `مرحباً، ${customer.name}` : 'تسجيل الدخول / حسابي'}
              </h2>
              <p className="text-xs text-[#667085]">
                إدارة بيانات التوصيل وسجل طلبات نودسيك كلينك
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="rounded-md border border-[#EAECF0] p-2 text-[#292933] hover:bg-[#F2F4F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-lg bg-[#F2F4F7] p-1">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`min-h-[38px] rounded-md text-xs font-bold transition-colors ${
              tab === 'profile'
                ? 'bg-white text-[#006464] shadow-sm'
                : 'text-[#667085]'
            }`}
          >
            البيانات الشخصية
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`min-h-[38px] rounded-md text-xs font-bold transition-colors ${
              tab === 'orders'
                ? 'bg-white text-[#006464] shadow-sm'
                : 'text-[#667085]'
            }`}
          >
            طلباتي السابقة ({orders.length})
          </button>
        </div>

        {tab === 'profile' ? (
          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#292933]">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="الاسم الكامل"
                  className="h-11 w-full rounded-lg border border-[#D0D5DD] px-3.5 text-sm focus:border-[#6CBE45] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#292933]">
                  رقم الجوال
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="77XXXXXXX"
                  className="font-tabular h-11 w-full rounded-lg border border-[#D0D5DD] px-3.5 text-sm focus:border-[#6CBE45] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#292933]">
                  المدينة
                </label>
                <AuraSelect
                  ariaLabel="المدينة"
                  value={city}
                  options={[
                    { value: 'صنعاء - حدة', label: 'صنعاء - حدة' },
                    {
                      value: 'صنعاء - التحرير / السبعين',
                      label: 'صنعاء - التحرير / السبعين',
                    },
                    { value: 'تعز - وسط المدينة', label: 'تعز - وسط المدينة' },
                    {
                      value: 'عدن - المنصورة / كريتر',
                      label: 'عدن - المنصورة / كريتر',
                    },
                    { value: 'إب / المكلا', label: 'إب / المكلا' },
                  ]}
                  onChange={setCity}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#292933]">
                  العنوان المحفوظ
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الشارع وأقرب معلم"
                  className="h-11 w-full rounded-lg border border-[#D0D5DD] px-3.5 text-sm focus:border-[#6CBE45] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 min-h-[44px] rounded-md bg-[#6CBE45] text-sm font-bold text-white hover:bg-[#039D55]"
              >
                {customer.loggedIn ? 'حفظ التعديلات' : 'تسجيل الدخول وحفظ البيانات'}
              </button>
              {customer.loggedIn && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="min-h-[44px] rounded-md border border-[#D0D5DD] px-4 text-xs font-bold text-[#667085] hover:text-[#B42318]"
                >
                  تسجيل الخروج
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-3">
            {orders.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#667085]">
                لا توجد طلبات مسجلة حتى الآن.
              </p>
            ) : (
              orders.map((order) => {
                const orderPoints = getLoyaltyPoints(order.totalYer);
                return (
                  <div
                    key={order.orderNumber}
                    className="aura-card-box border border-[#EAECF0] bg-white p-4 space-y-3 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#F2F4F7] pb-2.5">
                      <span dir="ltr" className="font-tabular text-sm font-extrabold text-[#006464]">
                        #{order.orderNumber}
                      </span>
                      <span className="rounded bg-[#E9F5E3] px-2.5 py-1 text-[11px] font-bold text-[#039D55]">
                        {ORDER_STATUS_STEPS[order.statusStep]}
                      </span>
                    </div>

                    <p className="text-xs text-[#667085]">
                      {order.createdAt} · {order.paymentMethod}
                      {order.transferRef ? ` · عملية #${order.transferRef}` : ''}
                    </p>

                    {/* Order Item Mini-Cards matching site product styling */}
                    <div className="space-y-2">
                      {order.items.map((snap, idx) => {
                        const matchedProd = PHARMACY_PRODUCTS.find(
                          (p) => p.id === snap.productId
                        );
                        return (
                          <div
                            key={idx}
                            className="flex items-center gap-3 rounded-lg border border-[#EAECF0] bg-[#F9FAFB] p-2"
                          >
                            {matchedProd && (
                              <ProductVisual
                                product={matchedProd}
                                className="h-12 w-12 shrink-0 rounded-md border border-[#EAECF0] bg-white"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-bold text-[#292933]">
                                {snap.name}
                              </p>
                              <p className="text-[11px] text-[#667085]">
                                {snap.variantLabel} × {snap.quantity}
                              </p>
                            </div>
                            <span className="font-tabular shrink-0 text-xs font-extrabold text-[#6CBE45]">
                              {formatPrice(snap.priceYer * snap.quantity, currency)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between rounded-md bg-[#E9F5E3] px-3 py-1.5 text-xs">
                      <span className="font-semibold text-[#292933]">نقاط الولاء المكتسبة:</span>
                      <span className="font-tabular font-extrabold text-[#006464]">
                        +{orderPoints}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F2F4F7] pt-2.5">
                      <span className="font-tabular text-sm font-extrabold text-[#292933]">
                        الإجمالي: <span className="text-[#6CBE45]">{formatPrice(order.totalYer, currency)}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onTrackOrder(order.orderNumber);
                          }}
                          className="rounded-md border border-[#006464] px-3 py-1.5 text-xs font-bold text-[#006464] hover:bg-[#006464] hover:text-white"
                        >
                          تتبع الطلب
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onReorder(order);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 rounded-md bg-[#6CBE45] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#039D55]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>إعادة الطلب</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== ORDER TRACKING MODAL ==================== */
interface OrderTrackingModalProps {
  isOpen: boolean;
  initialOrderNumber?: string;
  orders: OrderRecord[];
  currency: CurrencyCode;
  onClose: () => void;
}

export function OrderTrackingModal({
  isOpen,
  initialOrderNumber,
  orders,
  currency,
  onClose,
}: OrderTrackingModalProps) {
  const [queryNum, setQueryNum] = useState(
    initialOrderNumber || orders[0]?.orderNumber || 'ND-1042'
  );

  if (!isOpen) return null;

  const clean = queryNum.replace('#', '').trim().toUpperCase();
  const matchedOrder = orders.find(
    (o) => o.orderNumber.toUpperCase() === clean
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292933]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="تتبع الطلب"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] pb-4">
          <div className="flex items-center gap-2">
            <PackageSearch className="h-5 w-5 text-[#6CBE45]" />
            <h2 className="text-lg font-bold text-[#292933]">تتبع حالة الطلب</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="rounded-md border border-[#EAECF0] p-2 text-[#292933] hover:bg-[#F2F4F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4">
          <label
            htmlFor="track-input"
            className="mb-1.5 block text-xs font-bold text-[#292933]"
          >
            رقم الطلب
          </label>
          <div className="flex gap-2">
            <input
              id="track-input"
              type="text"
              value={queryNum}
              onChange={(e) => setQueryNum(e.target.value)}
              placeholder="مثال: ND-1042"
              className="font-tabular h-11 flex-1 rounded-lg border border-[#D0D5DD] px-3.5 text-sm focus:border-[#6CBE45] focus:outline-none"
            />
          </div>
          {orders.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-[#667085]">
              <span>طلباتك:</span>
              {orders.map((o) => (
                <button
                  key={o.orderNumber}
                  type="button"
                  onClick={() => setQueryNum(o.orderNumber)}
                  className="font-tabular rounded bg-[#F2F4F7] px-2 py-0.5 font-bold text-[#006464] hover:bg-[#6CBE45] hover:text-white"
                >
                  #{o.orderNumber}
                </button>
              ))}
            </div>
          )}
        </div>

        {matchedOrder ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4 space-y-1">
              <div className="flex justify-between text-xs text-[#667085]">
                <span>المستلم: {matchedOrder.customerName}</span>
                <span className="font-tabular">{matchedOrder.createdAt}</span>
              </div>
              <p className="text-xs text-[#475467]">
                {matchedOrder.address}
              </p>
              <p className="text-xs font-semibold text-[#006464]">
                الدفع: {matchedOrder.paymentMethod}
                {matchedOrder.transferRef ? ` · عملية #${matchedOrder.transferRef}` : ''}
              </p>
            </div>

            {/* 4-Step Clinical Progress Timeline */}
            <ol className="space-y-3">
              {ORDER_STATUS_STEPS.map((label, idx) => {
                const done = idx <= matchedOrder.statusStep;
                return (
                  <li key={label} className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done
                          ? 'bg-[#6CBE45] text-white'
                          : 'bg-[#EAECF0] text-[#667085]'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </span>
                    <span
                      className={`text-sm ${
                        done
                          ? 'font-bold text-[#292933]'
                          : 'font-medium text-[#98A2B3]'
                      }`}
                    >
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-[#EAECF0] pt-4 space-y-2.5 text-xs">
              {matchedOrder.items.map((item, idx) => {
                const matchedProd = PHARMACY_PRODUCTS.find(
                  (p) => p.id === item.productId
                );
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-lg border border-[#EAECF0] bg-[#F9FAFB] p-2.5"
                  >
                    {matchedProd && (
                      <ProductVisual
                        product={matchedProd}
                        className="h-12 w-12 shrink-0 rounded-md border border-[#EAECF0] bg-white"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-[#292933]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#667085]">
                        {item.variantLabel} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-tabular shrink-0 font-extrabold text-[#6CBE45]">
                      {formatPrice(item.priceYer * item.quantity, currency)}
                    </span>
                  </div>
                );
              })}
              <div className="flex justify-between border-t border-[#EAECF0] pt-3 text-sm font-extrabold text-[#292933]">
                <span>الإجمالي</span>
                <span className="font-tabular text-[#6CBE45]">
                  {formatPrice(matchedOrder.totalYer, currency)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-6 rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-6 text-center text-sm text-[#667085]">
            لم يتم العثور على طلب بهذا الرقم. تأكد من كتابة الرقم مثل ND-1042.
          </p>
        )}
      </div>
    </div>
  );
}

/* ==================== NOTIFICATIONS MODAL ==================== */
interface NotificationsModalProps {
  isOpen: boolean;
  notifications: StoreNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export function NotificationsModal({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
}: NotificationsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292933]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="الإشعارات"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] pb-4">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#6CBE45]" />
            <h2 className="text-lg font-bold text-[#292933]">الإشعارات</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-bold text-[#006464] hover:text-[#6CBE45]"
            >
              تحديد كمقروء
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="rounded-md border border-[#EAECF0] p-1.5 text-[#292933]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`aura-card-box flex items-start gap-3 border p-3.5 shadow-sm ${
                n.unread
                  ? 'border-[#6CBE45]/50 bg-[#F5FBF2]'
                  : 'border-[#EAECF0] bg-white'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  n.unread
                    ? 'bg-[#E9F5E3] text-[#6CBE45]'
                    : 'bg-[#F9FAFB] text-[#667085]'
                }`}
              >
                <Bell className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-[#292933]">{n.title}</h3>
                  <span className="shrink-0 text-[11px] text-[#667085]">
                    {n.time}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475467]">
                  {n.message}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
