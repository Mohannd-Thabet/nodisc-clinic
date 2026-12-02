import { useState, type FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  Tag,
  Banknote,
  CreditCard,
} from 'lucide-react';
import {
  DELIVERY_FEE_YER,
  FREE_DELIVERY_THRESHOLD_YER,
  formatPrice,
  getLoyaltyPoints,
  type CurrencyCode,
  type CustomerProfile,
  type OrderRecord,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductVisual } from './ProductVisual';
import { AuraSelect } from './AuraSelect';
import {
  EWalletPaymentPanel,
  WALLET_OPTIONS,
  type WalletId,
} from './EWalletPaymentPanel';

export interface CartItem {
  product: PharmacyProduct;
  variantIndex: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  customer: CustomerProfile;
  onClose: () => void;
  onUpdateQty: (productId: string, variantIndex: number, delta: number) => void;
  onRemoveItem: (productId: string, variantIndex: number) => void;
  onClearCart: () => void;
  onOrderPlaced: (order: OrderRecord) => void;
  onOpenProduct?: (product: PharmacyProduct) => void;
}

const PAYMENT_METHODS = [
  { id: 'cod', label: 'الدفع عند الاستلام' },
  { id: 'ewallet', label: 'محافظ إلكترونية وتحويل بنكي' },
] as const;

export function CartDrawer({
  isOpen,
  items,
  currency,
  customer,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
  onOpenProduct,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState(customer.name || '');
  const [phone, setPhone] = useState(customer.phone || '');
  const [city, setCity] = useState(customer.city || 'صنعاء - حدة');
  const [address, setAddress] = useState(customer.address || '');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'ewallet'>('cod');
  const [selectedWalletId, setSelectedWalletId] = useState<WalletId>('jeeb');
  const [senderName, setSenderName] = useState(customer.name || '');
  const [senderEditedManually, setSenderEditedManually] = useState(false);
  const [transferRef, setTransferRef] = useState('');
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [receiptFileName, setReceiptFileName] = useState('');
  const [sendViaWhatsapp, setSendViaWhatsapp] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [formError, setFormError] = useState('');
  const [expandedReceipt, setExpandedReceipt] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  if (!isOpen) return null;

  const subtotalYer = items.reduce((sum, item) => {
    const variant =
      item.product.variants[item.variantIndex] ?? item.product.variants[0];
    return sum + variant.priceYer * item.quantity;
  }, 0);

  const discountYer = couponApplied ? Math.round(subtotalYer * 0.05) : 0;
  const discountedSubtotalYer = Math.max(0, subtotalYer - discountYer);
  const qualifiesFreeDelivery =
    discountedSubtotalYer >= FREE_DELIVERY_THRESHOLD_YER;
  const deliveryYer =
    items.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : DELIVERY_FEE_YER;
  const totalYer = discountedSubtotalYer + deliveryYer;
  const remainingForFreeYer = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_YER - discountedSubtotalYer
  );
  const progressPercent = Math.min(
    100,
    Math.round((discountedSubtotalYer / FREE_DELIVERY_THRESHOLD_YER) * 100)
  );

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى إدخال الاسم ورقم الجوال والعنوان التفصيلي لإتمام الطلب.');
      return;
    }

    const activeWallet =
      WALLET_OPTIONS.find((w) => w.id === selectedWalletId) ?? WALLET_OPTIONS[2];

    if (
      paymentMethod === 'ewallet' &&
      !transferRef.trim() &&
      !receiptPreview &&
      !sendViaWhatsapp
    ) {
      setFormError(
        'يرجى إدخال رقم عملية التحويل أو إرفاق صورة الإشعار أو تفعيل خيار الإرسال عبر الواتساب.'
      );
      return;
    }

    const orderNum = `ND-${Math.floor(1000 + Math.random() * 9000)}`;
    const resolvedSenderName = senderName.trim() || customerName.trim();
    const selectedPaymentLabel =
      paymentMethod === 'ewallet'
        ? `${activeWallet.shortName} (${activeWallet.accountNumber})`
        : 'الدفع عند الاستلام';

    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} · ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      createdAt: dateStr,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: `${city} · ${address.trim()}`,
      paymentMethod: selectedPaymentLabel,
      subtotalYer: discountedSubtotalYer,
      deliveryYer,
      totalYer,
      statusStep: 0,
      items: items.map((item) => {
        const v =
          item.product.variants[item.variantIndex] ?? item.product.variants[0];
        return {
          productId: item.product.id,
          name: item.product.name,
          variantLabel: v.label,
          quantity: item.quantity,
          priceYer: v.priceYer,
        };
      }),
      ...(paymentMethod === 'ewallet'
        ? {
            senderName: resolvedSenderName,
            transferRef: transferRef.trim() || undefined,
            receiptImage: receiptPreview || undefined,
            sentViaWhatsapp: sendViaWhatsapp || undefined,
          }
        : {}),
    };

    setFormError('');
    setConfirmedOrder(newOrder);
    onOrderPlaced(newOrder);
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
      setExpandedReceipt(false);
      setTransferRef('');
      setReceiptPreview(null);
      setReceiptFileName('');
      setSendViaWhatsapp(false);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292933]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="عربة التسوق وإتمام الطلب"
      onClick={handleClose}
    >
      <div
        className={`flex h-full w-full flex-col bg-[#F7F8FA] shadow-2xl transition-all ${
          step === 'checkout' ? 'max-w-lg' : 'max-w-md'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECF0] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="العودة للسلة"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAECF0] text-[#292933] hover:bg-[#F2F4F7]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <h2 className="text-lg font-bold text-[#292933]">
              {step === 'cart'
                ? 'عربة التسوق'
                : step === 'checkout'
                  ? 'بيانات التوصيل والدفع'
                  : 'تأكيد الطلب'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق السلة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAECF0] text-[#292933] transition-colors hover:bg-[#F2F4F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5 py-2">
              <div className="rounded-2xl border border-[#CBE7BD] bg-[#E9F5E3]/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#6CBE45]" />
                <h3 className="mt-3 text-xl font-extrabold text-[#292933]">
                  تم تأكيد الطلب{' '}
                  <span dir="ltr" className="font-tabular text-[#006464]">
                    #{confirmedOrder.orderNumber}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm text-[#475467]">
                  تم حفظ طلبك في سجل التتبع وجاري مراجعته وتجهيزه الآن.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#EAECF0] bg-white p-5 text-sm shadow-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                  <span className="shrink-0 text-[#667085]">المستلم</span>
                  <span className="min-w-0 break-words text-left font-bold text-[#292933]">
                    {confirmedOrder.customerName}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                  <span className="shrink-0 text-[#667085]">رقم الجوال</span>
                  <span
                    dir="ltr"
                    className="font-tabular shrink-0 font-bold text-[#292933]"
                  >
                    {confirmedOrder.phone}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                  <span className="shrink-0 text-[#667085]">العنوان</span>
                  <span className="min-w-0 break-words text-left font-semibold leading-relaxed text-[#292933]">
                    {confirmedOrder.address}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                  <span className="shrink-0 text-[#667085]">طريقة الدفع</span>
                  <span className="min-w-0 break-words text-left font-bold text-[#292933]">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                {confirmedOrder.senderName && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                    <span className="shrink-0 text-[#667085]">اسم المحوّل</span>
                    <span className="min-w-0 break-words text-left font-semibold text-[#292933]">
                      {confirmedOrder.senderName}
                    </span>
                  </div>
                )}
                {confirmedOrder.transferRef && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                    <span className="shrink-0 text-[#667085]">رقم عملية التحويل</span>
                    <span
                      dir="ltr"
                      className="font-tabular shrink-0 font-extrabold text-[#006464]"
                    >
                      {confirmedOrder.transferRef}
                    </span>
                  </div>
                )}
                {confirmedOrder.sentViaWhatsapp && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F2F4F7] pb-2.5">
                    <span className="shrink-0 text-[#667085]">تأكيد الواتساب</span>
                    <span className="text-left text-xs font-bold text-[#039D55]">
                      تم تحديد الإرسال عبر واتساب (772070207)
                    </span>
                  </div>
                )}
                {confirmedOrder.receiptImage && (
                  <div className="space-y-2 border-b border-[#F2F4F7] pb-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="shrink-0 text-[#667085]">إشعار التحويل</span>
                      <button
                        type="button"
                        onClick={() => setExpandedReceipt((v) => !v)}
                        className="group flex items-center gap-2 text-xs font-bold text-[#006464] hover:text-[#6CBE45]"
                      >
                        <img
                          src={confirmedOrder.receiptImage}
                          alt="إشعار التحويل"
                          className="h-14 w-20 rounded-lg border border-[#EAECF0] bg-[#F9FAFB] p-0.5 object-contain transition-transform group-hover:scale-105"
                        />
                        <span>{expandedReceipt ? 'تصغير' : 'تكبير'}</span>
                      </button>
                    </div>
                    {expandedReceipt && (
                      <div className="overflow-hidden rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-2">
                        <img
                          src={confirmedOrder.receiptImage}
                          alt="صورة إشعار التحويل كاملة"
                          className="mx-auto max-h-64 w-full rounded-lg object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="font-bold text-[#292933]">
                    الإجمالي النهائي
                  </span>
                  <span
                    dir="ltr"
                    className="font-tabular text-base font-extrabold text-[#6CBE45]"
                  >
                    {formatPrice(confirmedOrder.totalYer, currency)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[44px] rounded-lg bg-[#6CBE45] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#039D55]"
              >
                متابعة التسوق
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6CBE45]/12 text-[#6CBE45]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#292933]">
                عربة التسوق فارغة
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#667085]">
                أضف الأدوية أو مستحضرات التجميل أو الأجهزة الطبية لإتمام طلبك.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 min-h-[42px] rounded-lg border border-[#006464] px-5 py-2 text-sm font-bold text-[#006464] transition-colors hover:bg-[#006464] hover:text-white"
              >
                تصفح المنتجات
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4">
                <p className="text-xs font-semibold text-[#292933]">
                  {qualifiesFreeDelivery
                    ? 'طلبك مؤهل للتوصيل المجاني السريع.'
                    : `أضف منتجات بقيمة ${formatPrice(remainingForFreeYer, currency)} للحصول على توصيل مجاني.`}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EAECF0]">
                  <div
                    className="h-full bg-[#6CBE45] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#EAECF0] bg-[#F2F4F7] p-2">
                <div className="flex flex-1 items-center gap-2 pr-2">
                  <Tag className="h-4 w-4 text-[#006464]" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="كود الخصم (مثال: NODSEC5)"
                    className="w-full bg-transparent text-xs font-medium text-[#292933] placeholder:text-[#98A2B3] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (couponCode.trim()) setCouponApplied(true);
                  }}
                  className="rounded-md bg-[#006464] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#004d4d]"
                >
                  {couponApplied ? 'تم التطبيق' : 'تطبيق'}
                </button>
              </div>

              <ul className="space-y-3">
                {items.map((item) => {
                  const variant =
                    item.product.variants[item.variantIndex] ??
                    item.product.variants[0];
                  const itemPoints =
                    getLoyaltyPoints(variant.priceYer) * item.quantity;
                  return (
                    <li
                      key={`${item.product.id}-${item.variantIndex}`}
                      className="aura-card-box border border-[#EAECF0] bg-white p-3 shadow-sm"
                    >
                      <div className="flex gap-3.5">
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F9FAFB] border border-[#EAECF0]">
                          <button
                            type="button"
                            onClick={() => {
                              if (onOpenProduct) {
                                onClose();
                                onOpenProduct(item.product);
                              }
                            }}
                            aria-label={`عرض ${item.product.name}`}
                            className="block h-full w-full"
                          >
                            <ProductVisual
                              product={item.product}
                              className="h-full w-full rounded-xl"
                            />
                          </button>
                          {item.product.isSpecialOffer &&
                            item.product.discountPercent && (
                              <span className="font-tabular absolute right-1 top-1 rounded-full bg-[#EF4444] px-1.5 py-0.5 text-[9px] font-bold text-white shadow">
                                -{item.product.discountPercent}%
                              </span>
                            )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold text-[#292933] leading-snug line-clamp-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (onOpenProduct) {
                                      onClose();
                                      onOpenProduct(item.product);
                                    }
                                  }}
                                  className="text-right hover:text-[#6CBE45]"
                                >
                                  {item.product.name}
                                </button>
                              </h3>
                              <p className="mt-0.5 text-[11px] font-medium text-[#667085]">
                                {item.product.brand} · {variant.label}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onRemoveItem(item.product.id, item.variantIndex)
                              }
                              aria-label={`حذف ${item.product.name}`}
                              className="rounded-md p-1.5 text-[#667085] transition-colors hover:bg-[#FEE4E2] hover:text-[#F04438]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex h-8 items-center overflow-hidden rounded-md border border-[#006464]">
                              <button
                                type="button"
                                aria-label="زيادة الكمية"
                                onClick={() =>
                                  onUpdateQty(
                                    item.product.id,
                                    item.variantIndex,
                                    1
                                  )
                                }
                                className="flex h-full w-8 items-center justify-center bg-[#006464] text-white hover:bg-[#004d4d]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-tabular w-8 text-center text-xs font-bold text-[#006464]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="إنقاص الكمية"
                                onClick={() =>
                                  onUpdateQty(
                                    item.product.id,
                                    item.variantIndex,
                                    -1
                                  )
                                }
                                className="flex h-full w-8 items-center justify-center bg-[#006464] text-white hover:bg-[#004d4d]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="text-left">
                              <span className="font-tabular block text-sm font-extrabold text-[#6CBE45]">
                                {formatPrice(
                                  variant.priceYer * item.quantity,
                                  currency
                                )}
                              </span>
                              {item.product.oldPriceYer && (
                                <span className="font-tabular block text-[10px] text-[#98A2B3] line-through">
                                  {formatPrice(
                                    item.product.oldPriceYer * item.quantity,
                                    currency
                                  )}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between rounded-md bg-[#E9F5E3] px-2.5 py-1 text-[11px] text-[#292933]">
                        <span className="font-semibold">نقاط الولاء المكتسبة:</span>
                        <span className="font-tabular font-extrabold text-[#006464]">
                          +{itemPoints}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              {formError && (
                <div className="rounded-lg border border-[#F97066] bg-[#FEE4E2] px-4 py-3 text-xs font-semibold text-[#B42318]">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="co-name"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  الاسم الكامل
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustomerName(val);
                    if (!senderEditedManually) {
                      setSenderName(val);
                    }
                  }}
                  placeholder="مثال: أحمد محمد الصالحي"
                  className="h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  رقم الجوال
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="77XXXXXXX"
                  className="font-tabular h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-city"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  المدينة والمنطقة
                </label>
                <AuraSelect
                  id="co-city"
                  ariaLabel="المدينة والمنطقة"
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
                <label
                  htmlFor="co-address"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  العنوان التفصيلي
                </label>
                <input
                  id="co-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الشارع، أقرب معلم، رقم المبنى"
                  className="h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-[#292933]">
                  طريقة الدفع وتأكيد الحساب <span className="text-[#EF4444]">*</span>
                </p>

                {/* ONLY TWO Payment Method Buttons: COD & E-Wallets/Bank Transfer */}
                <div className="grid grid-cols-2 gap-2.5">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = paymentMethod === method.id;
                    const Icon = method.id === 'cod' ? Banknote : CreditCard;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(method.id);
                          setFormError('');
                        }}
                        aria-pressed={isSelected}
                        className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition-all ${
                          isSelected
                            ? 'border-[#6CBE45] bg-[#E9F5E3] text-[#006464] ring-1 ring-[#6CBE45]'
                            : 'border-[#D0D5DD] bg-white text-[#292933] hover:border-[#6CBE45]'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{method.label}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'ewallet' && (
                  <EWalletPaymentPanel
                    selectedWalletId={selectedWalletId}
                    onSelectWallet={setSelectedWalletId}
                    senderName={senderName}
                    onSenderNameChange={(val) => {
                      setSenderEditedManually(true);
                      setSenderName(val);
                    }}
                    transferRef={transferRef}
                    onTransferRefChange={setTransferRef}
                    receiptPreview={receiptPreview}
                    receiptFileName={receiptFileName}
                    onReceiptChange={(dataUrl, fileName) => {
                      setReceiptPreview(dataUrl);
                      setReceiptFileName(fileName);
                    }}
                    sendViaWhatsapp={sendViaWhatsapp}
                    onToggleSendViaWhatsapp={setSendViaWhatsapp}
                    totalItemsCount={totalItemsCount}
                    totalYer={totalYer}
                    currency={currency}
                  />
                )}
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#EAECF0] bg-[#F9FAFB] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#475467]">
                <span>المجموع الفرعي</span>
                <span className="font-tabular font-semibold text-[#292933]">
                  {formatPrice(subtotalYer, currency)}
                </span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-[#6CBE45]">
                  <span>خصم القسيمة (5%)</span>
                  <span className="font-tabular font-bold">
                    -{formatPrice(discountYer, currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#475467]">
                <span>رسوم التوصيل</span>
                <span className="font-tabular font-semibold text-[#292933]">
                  {deliveryYer === 0
                    ? 'مجاني'
                    : formatPrice(deliveryYer, currency)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EAECF0] pt-2.5 text-base font-bold text-[#292933]">
                <span>الإجمالي النهائي</span>
                <span className="font-tabular text-[#6CBE45]">
                  {formatPrice(totalYer, currency)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => {
                  if (!customerName && customer.name) {
                    setCustomerName(customer.name);
                    if (!senderEditedManually) setSenderName(customer.name);
                  }
                  if (!phone && customer.phone) setPhone(customer.phone);
                  if (!address && customer.address) setAddress(customer.address);
                  setStep('checkout');
                }}
                className="mt-4 w-full min-h-[44px] rounded-lg bg-[#6CBE45] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#039D55]"
              >
                إتمام الطلب والدفع
              </button>
            ) : (
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[44px] rounded-lg border border-[#D0D5DD] bg-white px-4 py-2.5 text-xs font-bold text-[#475467] hover:bg-[#F2F4F7]"
                >
                  تراجع
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 min-h-[44px] rounded-lg bg-gradient-to-l from-[#006464] to-[#039D55] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:opacity-95"
                >
                  تأكيد الطلب النهائي
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
