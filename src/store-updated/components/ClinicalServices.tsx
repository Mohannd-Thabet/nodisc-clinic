import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  FileUp,
  Stethoscope,
  CheckCircle2,
  X,
  ArrowRight,
  Clock,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { AuraSelect } from './AuraSelect';

interface PrescriptionPageViewProps {
  onGoHome: () => void;
  onOpenConsultation: () => void;
  onShopProducts: () => void;
}

export function PrescriptionPageView({
  onGoHome,
  onOpenConsultation,
  onShopProducts,
}: PrescriptionPageViewProps) {
  const [rxName, setRxName] = useState('');
  const [rxPhone, setRxPhone] = useState('');
  const [rxMode, setRxMode] = useState<'delivery' | 'pickup'>('delivery');
  const [rxNotes, setRxNotes] = useState('');
  const [rxFileName, setRxFileName] = useState('');
  const [rxPreviewUrl, setRxPreviewUrl] = useState<string | null>(null);
  const [rxTicket, setRxTicket] = useState<string | null>(null);
  const [rxError, setRxError] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRxFileName(file.name);
    if (rxPreviewUrl) {
      URL.revokeObjectURL(rxPreviewUrl);
    }
    setRxPreviewUrl(URL.createObjectURL(file));
    setRxError('');
  };

  const handleClearFile = () => {
    if (rxPreviewUrl) {
      URL.revokeObjectURL(rxPreviewUrl);
    }
    setRxPreviewUrl(null);
    setRxFileName('');
  };

  const handleRxSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!rxName.trim() || !rxPhone.trim() || !rxFileName) {
      setRxError('يرجى إدخال الاسم ورقم الجوال وإرفاق صورة الوصفة الطبية.');
      return;
    }
    setRxError('');
    setRxTicket(`RX-${Math.floor(2000 + Math.random() * 7000)}`);
  };

  return (
    <main className="min-h-[75vh] bg-[#F7F8FA] py-6 sm:py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb matching Aura inner pages */}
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
          <span className="font-bold text-[#292933]">إدخال الوصفة الطبية</span>
        </nav>

        {/* Page Title & Quick Switch */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="aura-section-title pb-3 text-xl font-extrabold text-[#292933] sm:text-2xl">
            إدخال الوصفة الطبية
          </h1>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#006464] bg-white px-3.5 py-2 text-xs font-bold text-[#006464] transition-colors hover:bg-[#006464] hover:text-white"
            >
              <Stethoscope className="h-3.5 w-3.5" />
              <span>طلب استشارة صيدلي</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1 rounded-md border border-[#EAECF0] bg-white px-3.5 py-2 text-xs font-bold text-[#475467] transition-colors hover:border-[#6CBE45] hover:text-[#6CBE45]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>الرئيسية</span>
            </button>
          </div>
        </div>

        {/* Highlights Bar */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F5E3] text-[#6CBE45]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">تجهيز خلال 15 دقيقة</p>
              <p className="text-[11px] text-[#667085]">مراجعة فورية من الصيدلي المناوب</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F5E3] text-[#6CBE45]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">أدوية أصلية معتمدة</p>
              <p className="text-[11px] text-[#667085]">مع اقتراح البدائل المتوفرة فوراً</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9F5E3] text-[#6CBE45]">
              <FileUp className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">خصوصية وسرية تامة</p>
              <p className="text-[11px] text-[#667085]">بيانات وصفتك محمية بالكامل</p>
            </div>
          </div>
        </div>

        {/* Main Standalone Prescription Card */}
        <div className="mt-6 rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3 border-b border-[#EAECF0] pb-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6CBE45]/15 text-[#6CBE45]">
              <FileUp className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#292933]">
                ارفع صورة وصفتك الطبية
              </h2>
              <p className="text-xs text-[#667085]">
                أدخل بيانات التواصل وأرفق صورة واضحة للروشتة ليتم تجهيز الأدوية والتواصل معك فوراً
              </p>
            </div>
          </div>

          {rxTicket ? (
            <div className="mt-6 space-y-4 rounded-xl border border-[#EAECF0] bg-[#6CBE45]/10 p-6">
              <div className="flex items-center gap-2.5 text-[#006464]">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#6CBE45]" />
                <h3 className="text-base font-extrabold text-[#292933]">
                  تم استلام الوصفة برقم{' '}
                  <span className="font-tabular text-[#006464]">{rxTicket}#</span>
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#475467]">
                يتولى الصيدلي المناوب مراجعة الأصناف ({rxFileName}) وسيتواصل معك
                على الرقم{' '}
                <span className="font-tabular font-bold text-[#292933]">
                  {rxPhone}
                </span>{' '}
                لتأكيد الفاتورة وخدمة {rxMode === 'delivery' ? 'التوصيل للمنزل' : 'الاستلام من الصيدلية'}.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setRxTicket(null);
                    setRxName('');
                    setRxPhone('');
                    setRxNotes('');
                    handleClearFile();
                  }}
                  className="min-h-[42px] rounded-md bg-[#6CBE45] px-5 py-2 text-xs font-bold text-white hover:bg-[#039D55]"
                >
                  إرسال وصفة أخرى
                </button>
                <button
                  type="button"
                  onClick={onShopProducts}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#006464] bg-white px-5 py-2 text-xs font-bold text-[#006464] hover:bg-[#006464] hover:text-white"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>تصفح المنتجات</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRxSubmit} className="mt-6 space-y-5">
              {rxError && (
                <div className="rounded-lg border border-[#F97066] bg-[#FEE4E2] px-4 py-3 text-xs font-semibold text-[#B42318]">
                  {rxError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rx-name"
                    className="mb-1.5 block text-xs font-bold text-[#292933]"
                  >
                    اسم المريض
                  </label>
                  <input
                    id="rx-name"
                    type="text"
                    value={rxName}
                    onChange={(e) => setRxName(e.target.value)}
                    placeholder="الاسم الكامل"
                    className="h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rx-phone"
                    className="mb-1.5 block text-xs font-bold text-[#292933]"
                  >
                    رقم الجوال
                  </label>
                  <input
                    id="rx-phone"
                    type="tel"
                    value={rxPhone}
                    onChange={(e) => setRxPhone(e.target.value)}
                    placeholder="77XXXXXXX"
                    className="font-tabular h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-[#292933]">
                  طريقة استلام الطلب
                </span>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F2F4F7] p-1">
                  <button
                    type="button"
                    onClick={() => setRxMode('delivery')}
                    className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                      rxMode === 'delivery'
                        ? 'bg-white text-[#006464] shadow-sm'
                        : 'text-[#667085] hover:text-[#292933]'
                    }`}
                  >
                    توصيل للمنزل
                  </button>
                  <button
                    type="button"
                    onClick={() => setRxMode('pickup')}
                    className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                      rxMode === 'pickup'
                        ? 'bg-white text-[#006464] shadow-sm'
                        : 'text-[#667085] hover:text-[#292933]'
                    }`}
                  >
                    استلام من الصيدلية
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-[#292933]">
                  صورة الوصفة الطبية
                </span>
                {rxPreviewUrl ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-3.5">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <img
                        src={rxPreviewUrl}
                        alt="معاينة الوصفة الطبية"
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 shrink-0 rounded-lg border border-[#EAECF0] object-cover"
                      />
                      <div className="truncate">
                        <p className="truncate text-xs font-bold text-[#292933]">
                          {rxFileName}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#6CBE45]">
                          جاهزة للإرسال للصيدلي
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearFile}
                      aria-label="إزالة الملف"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#667085] hover:bg-white hover:text-[#292933]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="rx-file"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#6CBE45] bg-[#6CBE45]/5 px-4 py-8 text-center transition-colors hover:bg-[#6CBE45]/10"
                  >
                    <FileUp
                      className="h-8 w-8 text-[#6CBE45]"
                      aria-hidden="true"
                    />
                    <span className="mt-2.5 text-sm font-bold text-[#292933]">
                      اضغط لاختيار صورة الوصفة الطبية
                    </span>
                    <span className="mt-1 text-xs text-[#667085]">
                      PNG أو JPG بوضوح تام لاسم الدواء والجرعة
                    </span>
                    <input
                      id="rx-file"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              <div>
                <label
                  htmlFor="rx-notes"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  ملاحظات إضافية للصيدلي (اختياري)
                </label>
                <textarea
                  id="rx-notes"
                  rows={3}
                  value={rxNotes}
                  onChange={(e) => setRxNotes(e.target.value)}
                  placeholder="مثال: هل تفضل البديل الأقل سعراً أو شركة محددة، أو تفاصيل عنوان التوصيل..."
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white p-3.5 text-sm text-[#292933] focus:border-[#6CBE45] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-md bg-[#6CBE45] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#039D55]"
              >
                إرسال الوصفة الطبية الآن
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

interface ConsultationPageViewProps {
  onGoHome: () => void;
  onOpenPrescription: () => void;
  onShopProducts: () => void;
}

export function ConsultationPageView({
  onGoHome,
  onOpenPrescription,
  onShopProducts,
}: ConsultationPageViewProps) {
  const [consultName, setConsultName] = useState('');
  const [consultTopic, setConsultTopic] = useState('التفاعلات الدوائية والجرعات');
  const [consultChannel, setConsultChannel] = useState<'whatsapp' | 'call'>(
    'whatsapp'
  );
  const [consultPhone, setConsultPhone] = useState('');
  const [consultQuestion, setConsultQuestion] = useState('');
  const [consultTicket, setConsultTicket] = useState<string | null>(null);
  const [consultError, setConsultError] = useState('');

  const handleConsultSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!consultPhone.trim() || !consultQuestion.trim()) {
      setConsultError('يرجى كتابة رقم الجوال وتفاصيل الاستفسار الدوائي.');
      return;
    }
    setConsultError('');
    setConsultTicket(`CS-${Math.floor(100 + Math.random() * 899)}`);
  };

  return (
    <main className="min-h-[75vh] bg-[#F7F8FA] py-6 sm:py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb matching Aura inner pages */}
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
          <span className="font-bold text-[#292933]">طلب استشارة صيدلي</span>
        </nav>

        {/* Page Title & Quick Switch */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="aura-section-title pb-3 text-xl font-extrabold text-[#292933] sm:text-2xl">
            طلب استشارة صيدلي
          </h1>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPrescription}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#6CBE45] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#039D55]"
            >
              <FileUp className="h-3.5 w-3.5" />
              <span>إدخال الوصفة الطبية</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1 rounded-md border border-[#EAECF0] bg-white px-3.5 py-2 text-xs font-bold text-[#475467] transition-colors hover:border-[#6CBE45] hover:text-[#6CBE45]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>الرئيسية</span>
            </button>
          </div>
        </div>

        {/* Highlights Bar */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#006464]/10 text-[#006464]">
              <Stethoscope className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">صيادلة سريريون مرخصون</p>
              <p className="text-[11px] text-[#667085]">إجابة علمية موثوقة ومجانية</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#006464]/10 text-[#006464]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">استجابة سريعة</p>
              <p className="text-[11px] text-[#667085]">تواصل مباشر عبر الواتساب أو الهاتف</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#EAECF0] bg-white p-3.5 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#006464]/10 text-[#006464]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#292933]">ترشيح الروتين الأنسب</p>
              <p className="text-[11px] text-[#667085]">للبشرة، المكملات، والتداخلات الدوائية</p>
            </div>
          </div>
        </div>

        {/* Main Standalone Consultation Card */}
        <div className="mt-6 rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3 border-b border-[#EAECF0] pb-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#006464]/10 text-[#006464]">
              <Stethoscope className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#292933]">
                تحدث مع صيدلي نودسيك كلينك المختص
              </h2>
              <p className="text-xs text-[#667085]">
                اختر مجال الاستشارة واكتب تفاصيل حالتك أو الأدوية التي تستخدمها حالياً
              </p>
            </div>
          </div>

          {consultTicket ? (
            <div className="mt-6 space-y-4 rounded-xl border border-[#EAECF0] bg-[#006464]/5 p-6">
              <div className="flex items-center gap-2.5 text-[#006464]">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#6CBE45]" />
                <h3 className="text-base font-extrabold text-[#292933]">
                  تم تسجيل الاستشارة رقم{' '}
                  <span className="font-tabular text-[#006464]">{consultTicket}#</span>
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#475467]">
                تم تحويل استفسارك حول{' '}
                <strong className="text-[#292933]">{consultTopic}</strong> إلى
                الصيدلي المختص، وسيتواصل معك عبر{' '}
                {consultChannel === 'whatsapp' ? 'الواتساب' : 'الاتصال الهاتفي'}{' '}
                على الرقم{' '}
                <span className="font-tabular font-bold text-[#292933]">
                  {consultPhone}
                </span>
                .
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setConsultTicket(null);
                    setConsultName('');
                    setConsultPhone('');
                    setConsultQuestion('');
                  }}
                  className="min-h-[42px] rounded-md bg-[#006464] px-5 py-2 text-xs font-bold text-white hover:bg-[#004d4d]"
                >
                  تقديم استشارة جديدة
                </button>
                <button
                  type="button"
                  onClick={onShopProducts}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#6CBE45] bg-white px-5 py-2 text-xs font-bold text-[#6CBE45] hover:bg-[#6CBE45] hover:text-white"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>تصفح المنتجات</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConsultSubmit} className="mt-6 space-y-5">
              {consultError && (
                <div className="rounded-lg border border-[#F97066] bg-[#FEE4E2] px-4 py-3 text-xs font-semibold text-[#B42318]">
                  {consultError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="mb-1.5 block text-xs font-bold text-[#292933]"
                  >
                    الاسم (اختياري)
                  </label>
                  <input
                    id="cs-name"
                    type="text"
                    value={consultName}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder="الاسم الكامل"
                    className="h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#006464] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cs-topic"
                    className="mb-1.5 block text-xs font-bold text-[#292933]"
                  >
                    مجال الاستشارة
                  </label>
                  <AuraSelect
                    id="cs-topic"
                    ariaLabel="مجال الاستشارة"
                    value={consultTopic}
                    options={[
                      {
                        value: 'التفاعلات الدوائية والجرعات',
                        label: 'التفاعلات الدوائية والجرعات',
                      },
                      {
                        value: 'روتين العناية بالبشرة والشعر',
                        label: 'روتين العناية بالبشرة والشعر',
                      },
                      {
                        value: 'الفيتامينات والمكملات الغذائية',
                        label: 'الفيتامينات والمكملات الغذائية',
                      },
                      {
                        value: 'أدوية الأطفال والحوامل',
                        label: 'أدوية الأطفال والحوامل',
                      },
                    ]}
                    onChange={setConsultTopic}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cs-phone"
                    className="mb-1.5 block text-xs font-bold text-[#292933]"
                  >
                    رقم الجوال للتواصل
                  </label>
                  <input
                    id="cs-phone"
                    type="tel"
                    value={consultPhone}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder="77XXXXXXX"
                    className="font-tabular h-11 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] focus:border-[#006464] focus:outline-none"
                  />
                </div>
                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[#292933]">
                    الوسيلة المفضلة
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F2F4F7] p-1">
                    <button
                      type="button"
                      onClick={() => setConsultChannel('whatsapp')}
                      className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                        consultChannel === 'whatsapp'
                          ? 'bg-white text-[#006464] shadow-sm'
                          : 'text-[#667085] hover:text-[#292933]'
                      }`}
                    >
                      واتساب
                    </button>
                    <button
                      type="button"
                      onClick={() => setConsultChannel('call')}
                      className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                        consultChannel === 'call'
                          ? 'bg-white text-[#006464] shadow-sm'
                          : 'text-[#667085] hover:text-[#292933]'
                      }`}
                    >
                      اتصال مباشر
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cs-question"
                  className="mb-1.5 block text-xs font-bold text-[#292933]"
                >
                  تفاصيل الاستفسار الدوائي
                </label>
                <textarea
                  id="cs-question"
                  rows={5}
                  value={consultQuestion}
                  onChange={(e) => setConsultQuestion(e.target.value)}
                  placeholder="اكتب اسم الدواء أو الأعراض أو الجرعة التي ترغب في استشارة الصيدلي حولها..."
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white p-3.5 text-sm text-[#292933] focus:border-[#006464] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-md bg-[#006464] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#004d4d]"
              >
                إرسال طلب الاستشارة للصيدلي
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
