import { useState } from 'react';
import {
  Banknote,
  Clock,
  FileText,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Truck,
  X,
} from 'lucide-react';
import type { CategoryId } from '../data/pharmacyData';
import { WALLET_OPTIONS, WalletEmblem } from './EWalletPaymentPanel';

export type FooterPolicyKey =
  | 'privacy'
  | 'returns'
  | 'shipping'
  | 'terms'
  | 'prescription'
  | 'faq'
  | 'about';

interface PolicyDoc {
  key: FooterPolicyKey;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: { heading: string; points: string[] }[];
}

const POLICY_DOCS: PolicyDoc[] = [
  {
    key: 'privacy',
    title: 'سياسة الخصوصية وحماية البيانات',
    subtitle: 'نلتزم في متجر نوديسك بحماية سرية بياناتك الصحية والشخصية بأعلى المعايير.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: '١. البيانات التي نجمعها',
        points: [
          'المعلومات الأساسية لإتمام الطلب مثل الاسم، رقم الهاتف، وعنوان التوصيل.',
          'صور الوصفات الطبية أو الاستشارات المرفوعة طوعاً بغرض مراجعتها من قِبل الصيدلي المختص فقط.',
          'سجل الطلبات والمفضلة لتسهيل إعادة الطلب وتحسين تجربة التسوق.',
        ],
      },
      {
        heading: '٢. كيفية استخدام البيانات وحمايتها',
        points: [
          'تُستخدم بياناتك حصرياً لتجهيز الطلبات، التواصل لتأكيد التوصيل، وتقديم الرعاية الصيدلانية.',
          'لا يتم بيع أو مشاركة بياناتك أو وصفاتك الطبية مع أي أطراف خارجية غير معنية بالتوصيل.',
          'يتم التعامل مع كافة الاستشارات الصيدلانية والملفات الطبية بسرية تامة.',
        ],
      },
      {
        heading: '٣. حقوق المستخدم',
        points: [
          'يحق لك تحديث بيانات حسابك أو طلب حذف سجل الطلبات والاستشارات في أي وقت عبر التواصل مع خدمة العملاء.',
        ],
      },
    ],
  },
  {
    key: 'returns',
    title: 'سياسة الاستبدال والاسترجاع',
    subtitle: 'ضوابط واضحة تضمن حق العميل وسلامة المنتجات الدوائية والتجميلية.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: '١. الحالات المشمولة بالاستبدال أو الاسترجاع',
        points: [
          'وصول منتج تالف أو منتهي الصلاحية أو غير مطابق للطلب المثبت في الفاتورة.',
          'يُقبل الاسترجاع لمستحضرات التجميل والأجهزة الطبية غير المفتوحة وبحالتها الأصلية خلال 3 أيام من الاستلام.',
        ],
      },
      {
        heading: '٢. شروط وضوابط المنتجات الدوائية',
        points: [
          'حرصاً على سلامة المرضى، لا يمكن استرجاع أو استبدال الأدوية بعد استلامها وخروجها من الصيدلية، أو المنتجات المبردة، إلا في حال وجود خطأ في الصرف أو تلف مصنعي.',
          'يجب إبراز الفاتورة أو رقم الطلب وصورة المنتج عند التبليغ خلال 24 ساعة من الاستلام.',
        ],
      },
      {
        heading: '٣. آلية استرداد المبلغ',
        points: [
          'عند قبول طلب الاسترجاع، يتم استبدال المنتج فوراً أو إعادة المبلغ إلى محفظتك الإلكترونية (الكريمي حاسب، جوالي، جيب، ون كاش، فلوسك) خلال 24 إلى 48 ساعة عمل.',
        ],
      },
    ],
  },
  {
    key: 'shipping',
    title: 'سياسة الشحن والتوصيل',
    subtitle: 'توصيل مبرد وآمن يحفظ جودة الأدوية والمستحضرات حتى باب منزلك.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: '١. مدة التوصيل',
        points: [
          'التوصيل السريع داخل المدينة خلال 1 إلى 3 ساعات للطلبات المؤكدة خلال ساعات العمل.',
          'الطلبات المسجلة بعد الساعة 11:00 مساءً تُجهز وتُوصل في صباح اليوم التالي.',
        ],
      },
      {
        heading: '٢. شروط الحفظ والتغليف',
        points: [
          'يتم تغليف الأدوية ومستحضرات العناية بعناية فائقة مع مراعاة درجات الحرارة المناسبة أثناء النقل.',
          'يتواصل المندوب هاتفياً قبل الوصول لتسليم الطلب ومطابقة الأصناف.',
        ],
      },
    ],
  },
  {
    key: 'terms',
    title: 'الشروط والأحكام',
    subtitle: 'القواعد المنظمة لاستخدام متجر متجر نوديسك والطلب الإلكتروني.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: '١. الاستخدام والمسؤولية الطبية',
        points: [
          'المعلومات والمقالات الصحية المنشورة في المتجر للتوعية العامة ولا تغني عن الفحص الطبي المباشر.',
          'تخضع جميع الأدوية المقيدة أو التي تتطلب وصفة طبية لمراجعة الصيدلي المختص قبل اعتماد الصرف.',
        ],
      },
      {
        heading: '٢. الأسعار والدفع',
        points: [
          'الأسعار معروضة بوضوح ويمكن التبديل بين الريال اليمني والعملات المتاحة من شريط المتجر.',
          'تتوفر خيارات الدفع عند الاستلام أو التحويل عبر المحافظ الإلكترونية المعتمدة مع إرفاق إشعار التحويل.',
        ],
      },
    ],
  },
  {
    key: 'prescription',
    title: 'سياسة صرف الوصفات الطبية',
    subtitle: 'ضوابط صرف الأدوية بناءً على وصفات طبية معتمدة.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: '١. آلية مراجعة الوصفة',
        points: [
          'عند رفع صورة الوصفة الطبية، يقوم صيدلي مرخص بمراجعتها والتحقق من الجرعات والتداخلات الدوائية.',
          'في حال عدم وضوح الخط أو الحاجة لبديل دوائي مطابق، يتم التواصل مع العميل هاتفياً أو عبر الواتساب قبل التوصيل.',
        ],
      },
      {
        heading: '٢. الالتزام بالمعايير المهنية',
        points: [
          'نعتذر عن صرف أي أدوية تستلزم رقابة خاصة دون وصفة طبية حديثة وواضحة ومختومة.',
        ],
      },
    ],
  },
  {
    key: 'faq',
    title: 'الأسئلة الشائعة',
    subtitle: 'إجابات سريعة لأكثر الاستفسارات شيوعاً من عملاء متجر نوديسك.',
    updatedAt: 'آخر تحديث: 2026',
    sections: [
      {
        heading: 'كيف أتأكد من توفر الدواء قبل الدفع؟',
        points: [
          'جميع المنتجات المتاحة للطلب تظهر بحالة نشطة في المتجر، كما يمكنك مراسلة الصيدلي مباشرة عبر زر الواتساب العائم أو صفحة الاستشارة للتحقق الفوري.',
        ],
      },
      {
        heading: 'ما هي المحافظ الإلكترونية المدعومة؟',
        points: [
          'ندعم الدفع عبر الكريمي حاسب، محفظة جوالي، محفظة جيب، محفظة ون كاش، ومحفظة فلوسك، بالإضافة إلى الدفع النقدي عند الاستلام.',
        ],
      },
      {
        heading: 'هل يمكنني تتبع حالة طلبي؟',
        points: [
          'نعم، يمكنك متابعة حالة الطلب خطوة بخطوة من خلال نافذة «تتبع الطلب» في الشريط العلوي أو عبر إشعارات حسابك.',
        ],
      },
    ],
  },
  {
    key: 'about',
    title: 'من نحن — متجر نوديسك',
    subtitle: 'وجهتك الموثوقة للأدوية المعتمدة ومستحضرات التجميل والرعاية الصيدلانية.',
    updatedAt: 'متجر نوديسك © 2026',
    sections: [
      {
        heading: 'رؤيتنا ورسالتنا',
        points: [
          'في متجر نوديسك نجمع بين الصيدلية الحديثة والخدمات الصحية الرقمية لتوفير أدوية أصلية، مستلزمات طبية دقيقة، ومنتجات عناية موثوقة.',
          'يشرف على الطلبات والوصفات فريق صيدلاني مؤهل لتقديم الإرشاد الدوائي الدقيق وضمان تجربة تسوق آمنة وسريعة.',
        ],
      },
    ],
  },
];

interface StoreFooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenPrescription: () => void;
  onOpenConsultation: () => void;
  onOpenTracking: () => void;
}

export function StoreFooter({
  onSelectCategory,
  onOpenPrescription,
  onOpenConsultation,
  onOpenTracking,
}: StoreFooterProps) {
  const [activePolicyKey, setActivePolicyKey] = useState<FooterPolicyKey | null>(
    null
  );

  const activePolicy = activePolicyKey
    ? POLICY_DOCS.find((doc) => doc.key === activePolicyKey) ?? POLICY_DOCS[0]
    : null;

  return (
    <>
      <footer className="m-0 mt-auto w-full bg-[#292933] pt-8 pb-[calc(5.75rem+env(safe-area-inset-bottom))] lg:pb-[calc(2rem+env(safe-area-inset-bottom))] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top E-Commerce Trust Bar */}
          <div className="grid grid-cols-2 gap-3 border-b border-[#344054] pb-7 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'منتجات أصلية 100%',
                desc: 'مصادر معتمدة وتخزين قياسي',
              },
              {
                icon: Truck,
                title: 'توصيل سريع وآمن',
                desc: 'تغليف محكم حتى باب المنزل',
              },
              {
                icon: Stethoscope,
                title: 'إشراف صيدلاني',
                desc: 'مراجعة الوصفات والاستشارات',
              },
              {
                icon: Lock,
                title: 'دفع مرن وآمن',
                desc: 'محافظ إلكترونية وعند الاستلام',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-3.5 py-3 text-right transition-colors hover:border-[#6CBE45]/40 hover:bg-white/[0.06]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6CBE45]/15 text-[#6CBE45]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#98A2B3] line-clamp-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main 4-Column Store Footer */}
          <div className="grid grid-cols-1 gap-8 border-b border-[#344054] py-8 text-right sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand & Social Links (Footer Only) */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/file_00000000635c8211a409b399c126ff23_392bc3ef.png"
                  alt="شعار متجر نوديسك"
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-xl bg-white p-0.5 object-contain shadow-sm"
                />
                <div>
                  <span className="block text-lg font-black text-white">
                    متجر نوديسك
                  </span>
                  <span className="block text-[11px] font-bold text-[#6CBE45]">
                    صيدلية ورعاية صحية متكاملة
                  </span>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#D0D5DD]">
                متجرك الإلكتروني الموثوق للأدوية المعتمدة، مستلزمات الرعاية
                الصحية، ومستحضرات التجميل الأصلية بإشراف صيدلاني متخصص.
              </p>

              {/* Contact & Social Icons (Exclusively in Footer) */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-extrabold text-[#98A2B3]">
                  حسابات التواصل الاجتماعي
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: 'فيسبوك', text: 'f', bg: '#3B5998' },
                    { label: 'إكس', text: '𝕏', bg: '#111827' },
                    { label: 'إنستغرام', text: 'IG', bg: '#E1306C' },
                    { label: 'يوتيوب', text: '▶', bg: '#FF0000' },
                    { label: 'واتساب', text: 'WA', bg: '#25D366' },
                  ].map((soc) => (
                    <button
                      key={soc.label}
                      type="button"
                      onClick={onOpenConsultation}
                      aria-label={soc.label}
                      title={soc.label}
                      style={{ backgroundColor: soc.bg }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[11px] font-extrabold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                    >
                      {soc.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Quick Store Links */}
            <div>
              <h3 className="text-sm font-black text-white">أقسام وخدمات المتجر</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#D0D5DD]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    تصفح جميع المنتجات
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('offers')}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    العروض والتخفيضات
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrescription}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    صرف الوصفة الطبية
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    استشارة صيدلي مختص
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTracking}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    تتبع حالة الطلب
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('about')}
                    className="transition-colors hover:text-[#6CBE45]"
                  >
                    من نحن — متجر نوديسك
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: E-Commerce Policies */}
            <div>
              <h3 className="text-sm font-black text-white">السياسات والضمان</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#D0D5DD]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('privacy')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>سياسة الخصوصية وحماية البيانات</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('returns')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>سياسة الاستبدال والاسترجاع</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('shipping')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <Truck className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>سياسة الشحن والتوصيل</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('terms')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>الشروط والأحكام</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('prescription')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>سياسة صرف الوصفات الطبية</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicyKey('faq')}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#6CBE45]"
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-[#6CBE45]" />
                    <span>الأسئلة الشائعة</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Customer Support Info */}
            <div>
              <h3 className="text-sm font-black text-white">خدمة العملاء والتواصل</h3>
              <ul className="mt-3.5 space-y-3 text-xs text-[#D0D5DD]">
                <li>
                  <a
                    href="tel:+967772070207"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#6CBE45]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                    <span>هاتف الصيدلية:</span>
                    <span dir="ltr" className="font-tabular font-bold text-white">
                      772070207
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/967772070207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#25D366]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>واتساب الطلبات والاستشارات</span>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                  <span dir="ltr" className="font-tabular">
                    info@nodsecclinic.com
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                  <span>يومياً: 8:00 صباحاً – 11:00 مساءً</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#6CBE45]" />
                  <span>صنعاء — الجمهورية اليمنية</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Supported Payment Wallets */}
          <div className="border-b border-[#344054] py-6 text-center">
            <p className="mb-3.5 text-xs font-extrabold tracking-wide text-[#98A2B3]">
              المحافظ وطرق الدفع المدعومة
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {WALLET_OPTIONS.map((wallet) => (
                <div
                  key={wallet.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 transition-colors duration-200 hover:border-[#6CBE45]/50 hover:bg-white/10"
                >
                  <WalletEmblem id={wallet.id} className="h-7 w-7 shrink-0" />
                  <span className="text-xs font-bold text-[#EAECF0] whitespace-nowrap">
                    {wallet.shortName}
                  </span>
                </div>
              ))}
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 transition-colors duration-200 hover:border-[#6CBE45]/50 hover:bg-white/10">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#6CBE45]/20 text-[#6CBE45]">
                  <Banknote className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-[#EAECF0] whitespace-nowrap">
                  الدفع عند الاستلام
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Policy Links */}
          <div className="pt-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
            <p className="text-xs text-[#EAECF0]">
              حقوق الطبع والنشر محفوظة لدى متجر نوديسك للأدوية والمستلزمات
              الطبية © 2026
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-bold text-[#98A2B3]">
              <button
                type="button"
                onClick={() => setActivePolicyKey('privacy')}
                className="transition-colors hover:text-[#6CBE45]"
              >
                سياسة الخصوصية
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => setActivePolicyKey('returns')}
                className="transition-colors hover:text-[#6CBE45]"
              >
                الاستبدال والاسترجاع
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => setActivePolicyKey('terms')}
                className="transition-colors hover:text-[#6CBE45]"
              >
                الشروط والأحكام
              </button>
            </div>
          </div>

          {/* Developer & Designer Credit (padded above mobile bottom nav & high contrast) */}
          <div className="mt-4 border-t border-white/15 pt-4 pb-24 md:pb-4 text-center space-y-3">
            <div>
              <a
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-[#6CBE45] px-4 py-2 text-xs font-extrabold text-white border border-white/20 transition-colors"
              >
                <span>العودة للعيادة</span>
              </a>
            </div>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs sm:text-sm text-white shadow-sm">
              <span className="text-slate-200 font-semibold">تصميم وبرمجة:</span>
              <span className="font-black text-white">م/مهند البحيري</span>
              <a
                href="tel:+967777319732"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6CBE45] hover:bg-[#039d55] px-3 py-1 font-extrabold text-white shadow-sm transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span dir="ltr" className="font-tabular">
                  +967 777319732
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Store Policy & Info Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActivePolicyKey(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePolicy.title}
            onClick={(e) => e.stopPropagation()}
            className="nodsec-dropdown-in flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#EAECF0] bg-white text-right shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#EAECF0] bg-[#F7FAF7] px-5 py-4 sm:px-6">
              <div>
                <span className="text-[11px] font-extrabold text-[#6CBE45]">
                  {activePolicy.updatedAt}
                </span>
                <h3 className="mt-0.5 text-lg font-black text-[#1F242D]">
                  {activePolicy.title}
                </h3>
                <p className="mt-1 text-xs text-[#475467]">
                  {activePolicy.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicyKey(null)}
                aria-label="إغلاق النافذة"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EAECF0] bg-white text-[#475467] transition-colors hover:bg-[#F2F4F7] hover:text-[#1F242D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Policy Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-[#F2F4F7] bg-white px-5 py-2.5 sm:px-6">
              {POLICY_DOCS.map((doc) => {
                const isSelected = doc.key === activePolicy.key;
                return (
                  <button
                    key={doc.key}
                    type="button"
                    onClick={() => setActivePolicyKey(doc.key)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-extrabold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#006464] text-white'
                        : 'bg-[#F7F8FA] text-[#475467] hover:bg-[#E9F5E3] hover:text-[#006464]'
                    }`}
                  >
                    {doc.title.replace(' — متجر نوديسك', '')}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {activePolicy.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="rounded-2xl border border-[#EAECF0] bg-[#FAFAFA] p-4"
                >
                  <h4 className="text-sm font-extrabold text-[#006464]">
                    {sec.heading}
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#344054]">
                    {sec.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6CBE45]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAECF0] bg-[#FAFAFA] px-5 py-3.5 sm:px-6">
              <a
                href="https://wa.me/967772070207"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006464] hover:text-[#6CBE45]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>هل لديك استفسار؟ تواصل مع خدمة العملاء</span>
              </a>
              <button
                type="button"
                onClick={() => setActivePolicyKey(null)}
                className="nodsec-btn-primary rounded-xl px-5 py-2 text-xs font-extrabold text-white"
              >
                فهمت، إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
