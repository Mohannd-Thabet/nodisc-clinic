export type CategoryId =
  | 'all'
  | 'medications'
  | 'supplements'
  | 'cosmetics'
  | 'skincare'
  | 'devices'
  | 'baby'
  | 'offers';

export type CurrencyCode = 'YER' | 'SAR';

export interface ProductVariant {
  label: string;
  priceYer: number;
}

export interface PharmacyProduct {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'all' | 'offers'>;
  categoryLabel: string;
  activeIngredient: string;
  requiresPrescription: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  discountPercent?: number;
  oldPriceYer?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  image?: string;
  svgKind?:
    | 'sunscreen'
    | 'glucose'
    | 'probiotic'
    | 'nasal'
    | 'vitamin'
    | 'shampoo'
    | 'cream';
  description: string;
  usageGuide: string;
  pharmacistNote: string;
  packageDetails?: string[];
  indications?: string[];
  warnings?: string[];
  variants: ProductVariant[];
}

export interface CategoryGroup {
  id: CategoryId;
  label: string;
  subcategories: string[];
}

export interface TopBrand {
  id: string;
  name: string;
  tagline: string;
}

export interface HealthArticle {
  id: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  readTime: string;
  body: string[];
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  variantLabel: string;
  quantity: number;
  priceYer: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  subtotalYer: number;
  deliveryYer: number;
  totalYer: number;
  statusStep: 0 | 1 | 2 | 3;
  items: OrderItemSnapshot[];
  senderName?: string;
  transferRef?: string;
  receiptImage?: string;
  sentViaWhatsapp?: boolean;
}

export interface CustomerProfile {
  name: string;
  phone: string;
  city: string;
  address: string;
  loggedIn: boolean;
}

export interface StoreNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export const ORDER_STATUS_STEPS = [
  'تم استلام الطلب',
  'مراجعة الصيدلي المختص',
  'جاري التجهيز والتغليف المبرد',
  'في الطريق للتوصيل',
] as const;

export const INITIAL_NOTIFICATIONS: StoreNotification[] = [
  {
    id: 'notif-1',
    title: 'تحديث حالة الطلب #ND-1042',
    message: 'تمت مراجعة طلبك من الصيدلي وهو الآن في مرحلة التجهيز والتغليف المبرد.',
    time: 'منذ 15 دقيقة',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'نقاط الولاء المكتسبة',
    message: 'حصلت على 204 نقطة ولاء من طلبك الأخير ويمكنك استبدالها بخصم مباشر.',
    time: 'أمس',
    unread: false,
  },
];

export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'ND-1042',
    createdAt: '2026-11-28 · 14:20',
    customerName: 'خالد عبد الله العامري',
    phone: '771234567',
    address: 'صنعاء - حدة · شارع الخمسين، جوار مركز السماح',
    paymentMethod: 'بنك الكريمي (حاسب)',
    subtotalYer: 20400,
    deliveryYer: 0,
    totalYer: 20400,
    statusStep: 2,
    items: [
      {
        productId: 'vitc-serum-nodsec',
        name: 'سيروم فيتامين سي النقي 15% للإشراقة',
        variantLabel: '30 مل',
        quantity: 1,
        priceYer: 11500,
      },
      {
        productId: 'omega3-ultra',
        name: 'أوميغا 3 فائقة النقاء لصحة القلب والمفاصل',
        variantLabel: '60 كبسولة',
        quantity: 1,
        priceYer: 8900,
      },
    ],
  },
];

export const CATEGORIES: CategoryGroup[] = [
  {
    id: 'all',
    label: 'جميع المنتجات',
    subcategories: ['الأكثر مبيعاً', 'وصل حديثاً'],
  },
  {
    id: 'supplements',
    label: 'الفيتامينات والمكملات الغذائية',
    subcategories: ['أوميغا 3', 'فيتامينات الشعر والبشرة', 'دعم المناعة والهضم'],
  },
  {
    id: 'cosmetics',
    label: 'مستحضرات التجميل',
    subcategories: ['العناية بالشعر', 'غسول وشامبو علاجي', 'تجميل طبي'],
  },
  {
    id: 'skincare',
    label: 'العناية بالبشرة',
    subcategories: ['مرطبات طبية', 'سيرومات البشرة', 'الحماية من الشمس'],
  },
  {
    id: 'medications',
    label: 'الأدوية والعلاجات',
    subcategories: ['الأدوية الوصفية', 'مسكنات وخافضات حرارة', 'أدوية البرد والحساسية'],
  },
  {
    id: 'devices',
    label: 'الأجهزة والمستلزمات الطبية',
    subcategories: ['أجهزة قياس الضغط', 'أجهزة فحص السكر', 'الإسعافات الأولية'],
  },
  {
    id: 'baby',
    label: 'العناية بالأم والطفل',
    subcategories: ['ترطيب بشرة الرضع', 'مستلزمات التغذية', 'عناية ما بعد الولادة'],
  },
  {
    id: 'offers',
    label: 'العروض الخاصة',
    subcategories: ['تخفيضات الموسم', 'عروض العناية اليومية'],
  },
];

export const CATEGORY_IMAGES: Record<CategoryId, string> = {
  all: '/store-assets/images/hero_nodsec_pharmacy_1795994851872.jpg',
  medications: '/store-assets/images/cat_medications_1796158160745.jpg',
  supplements: '/store-assets/images/cat_supplements_1796158160453.jpg',
  cosmetics: '/store-assets/images/cat_cosmetics_1796158159063.jpg',
  skincare: '/store-assets/images/cat_skincare_1796158161491.jpg',
  devices: '/store-assets/images/cat_devices_1796158161254.jpg',
  baby: '/store-assets/images/cat_baby_1796158162497.jpg',
  offers: '/store-assets/images/product_serum_vitc_1795994852596.jpg',
};

export const TOP_BRANDS: TopBrand[] = [
  { id: 'cetaphil', name: 'Cetaphil', tagline: 'العناية الحساسة' },
  { id: 'bioderma', name: 'Bioderma', tagline: 'طب الجلدية' },
  { id: 'avene', name: 'Avène', tagline: 'مياه حرارية مهدئة' },
  { id: 'laroche', name: 'La Roche-Posay', tagline: 'حماية وعلاج' },
  { id: 'eucerin', name: 'Eucerin', tagline: 'ترميم البشرة' },
  { id: 'avent', name: 'Philips Avent', tagline: 'رعاية الطفل' },
  { id: 'qv', name: 'QV Skincare', tagline: 'ترطيب يومي' },
  { id: 'vichy', name: 'Vichy', tagline: 'عناية متقدمة' },
  { id: 'cerave', name: 'CeraVe', tagline: 'سيراميد أساسي' },
  { id: 'babaria', name: 'Babaria', tagline: 'مستخلصات طبيعية' },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'child-fever',
    title: 'كيفية العناية بطفلك المصاب بالحمى',
    date: '2026-10-18',
    image: '/store-assets/images/article_child_fever_1796004332323.jpg',
    excerpt:
      'تُعرف الحُمى بارتفاع درجة الحرارة تحت الإبط أعلى من 37.5 درجة مئوية؛ تعرف على خطوات التبريد الآمنة ومتى يجب استشارة الطبيب.',
    readTime: '3 دقائق',
    body: [
      'تُعد الحمى استجابة طبيعية من جهاز المناعة لمحاربة العدوى، ولا تشير بالضرورة إلى حالة خطيرة ما لم تصاحبها أعراض مقلقة مثل الخمول الشديد أو صعوبة التنفس.',
      'احرص على تخفيف ملابس الطفل وتقديم السوائل الدافئة أو محاليل الإماهة بانتظام لتعويض السوائل المفقودة، وتجنب استخدام الكمادات المثلجة أو الكحول لأنها تسبب انقباض الأوعية الدموية.',
      'يمكن استخدام خافضات الحرارة المناسبة لعمر ووزن الطفل مثل الباراسيتامول بعد استشارة الصيدلي لحساب الجرعة الدقيقة، ومراجعة الطبيب فوراً إذا استمرت الحرارة أكثر من 48 ساعة أو كان عمر الرضيع أقل من 3 أشهر.',
    ],
  },
  {
    id: 'magnesium-body',
    title: 'المغنيسيوم في جسم الإنسان Magnesium',
    date: '2026-10-12',
    image: '/store-assets/images/article_magnesium_foods_1796004333120.jpg',
    excerpt:
      'يلعب المغنيسيوم دوراً محورياً في أكثر من 300 تفاعل إنزيمي، تشمل تنظيم العضلات والأعصاب وجودة النوم وصحة القلب.',
    readTime: '4 دقائق',
    body: [
      'يُعد المغنيسيوم من المعادن الأساسية التي يحتاجها الجسم يومياً لإنتاج الطاقة والحفاظ على استقرار نبضات القلب ومرونة العضلات.',
      'تظهر علامات نقص المغنيسيوم غالباً على شكل تشنجات عضلية ليلية، إرهاق مستمر، أو اضطرابات في النوم. تتوفر مكملات المغنيسيوم بأشكال متعددة مثل جليسينات المغنيسيوم المريح للأعصاب أو سترات المغنيسيوم.',
      'يفضل استشارة الصيدلي لاختيار التركيبة المناسبة وتجنب تداخلها مع أدوية الضغط أو المضادات الحيوية.',
    ],
  },
  {
    id: 'indigestion-symptoms',
    title: 'أعراض أمراض سوء الهضم وكيف تتعامل معها',
    date: '2026-10-05',
    image: '/store-assets/images/article_indigestion_care_1796004330947.jpg',
    excerpt:
      'الشعور بالامتلاء السريع، حرقة المعدة، والانتفاخ المتكرر من أبرز مؤشرات عسر الهضم الوظيفي؛ إليك نصائح الصيدلي الوقائية.',
    readTime: '3 دقائق',
    body: [
      'يحدث عسر الهضم نتيجة تناول وجبات دسمة بسرعة أو بسبب التوتر المزمن أو الإفراط في المنبهات، وقد يرتبط أحياناً بارتجاع المريء أو التهاب بطانة المعدة.',
      'تساعد البروبيوتيك والإنزيمات الهاضمة وتقسيم الوجبات إلى حصص صغيرة على تهدئة الجهاز الهضمي بشكل ملحوظ، مع تجنب الاستلقاء مباشرة بعد الطعام.',
      'إذا ترافق عسر الهضم مع فقدان وزن غير مبرر أو ألم شديد متكرر، ينصح بمراجعة الطبيب المختص للتشخيص الدقيق.',
    ],
  },
  {
    id: 'migraine-signs',
    title: 'أعراض الصداع النصفي والوقاية من نوباته',
    date: '2026-09-28',
    image: '/store-assets/images/article_migraine_relief_1796004334149.jpg',
    excerpt:
      'يتميز الصداع النصفي بألم نابض في جانب واحد من الرأس قد يسبقه تحسس من الضوء والصوت؛ تعرف على طرق التدخل المبكر.',
    readTime: '4 دقائق',
    body: [
      'يختلف الصداع النصفي (الشقيقة) عن الصداع التوتري بشدته وترافقه مع الغثيان والحساسية تجاه الإضاءة الساطعة والضوضاء.',
      'يساعد التدخل الدوائي في الدقائق الأولى من بداية النوبة على تقصير مدتها، كما يفيد الحفاظ على انتظام النوم وشرب الماء وتقليل المحفزات مثل الجفاف وتفويت الوجبات.',
      'يوفر صيادلة نودسيك كلينك إرشاداً دقيقاً حول المسكنات الآمنة والفيتامينات الداعمة مثل فيتامين B2 والمغنيسيوم.',
    ],
  },
];

export const FREE_DELIVERY_THRESHOLD_YER = 15000;
export const DELIVERY_FEE_YER = 1200;

export function formatPrice(priceYer: number, currency: CurrencyCode): string {
  if (currency === 'SAR') {
    const sar = Math.round(priceYer / 140);
    return `${sar.toLocaleString('en-US')} ر.س`;
  }
  return `YR ${priceYer.toLocaleString('en-US')}`;
}

export function getLoyaltyPoints(priceYer: number): number {
  return Math.max(10, Math.round(priceYer / 100));
}

export const PHARMACY_PRODUCTS: PharmacyProduct[] = [
  {
    id: 'vitc-serum-nodsec',
    barcode: '6291001001',
    name: 'سيروم فيتامين سي النقي 15% + حمض الهيالورونيك للإشراقة',
    brand: 'La Roche-Posay',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'L-Ascorbic Acid 15% + Hyaluronic Acid',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 15,
    oldPriceYer: 13500,
    rating: 4.9,
    reviewCount: 12,
    inStock: true,
    image: '/store-assets/images/product_serum_vitc_1795994852596.jpg',
    description:
      'تركيبة مضادة للأكسدة بتركيز طبي متوازن لتوحيد لون البشرة وتقليل التصبغات وتعزيز إنتاج الكولاجين الطبيعي.',
    usageGuide:
      'توضع 3 إلى 4 قطرات صباحاً على بشرة نظيفة وجافة قبل كريم الترطيب وواقي الشمس.',
    pharmacistNote:
      'يحفظ في مكان بارد ومظلم بعيداً عن أشعة الشمس المباشرة للحفاظ على ثبات فيتامين سي.',
    variants: [
      { label: '30 مل', priceYer: 11500 },
      { label: '50 مل', priceYer: 16800 },
    ],
  },
  {
    id: 'lactic-acid-10-ha',
    barcode: '6291001010',
    name: 'سيروم اللاكتيك اسيد 10% + اتش ايه من ذا اوردينري 30 مل',
    brand: 'The Ordinary',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Lactic Acid 10% + Hyaluronic Acid 2%',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 6,
    inStock: true,
    svgKind: 'cream',
    description:
      'مقشر لطيف بأحماض ألفا هيدروكسي لتجديد سطح البشرة وإزالة الخلايا الميتة ومنحها ملمساً ناعماً وموحداً.',
    usageGuide: 'يوضع مساءً على بشرة نظيفة وجافة مع استخدام واقي شمس نهاراً.',
    pharmacistNote: 'يفضل تطبيقه مرتين إلى ثلاث مرات أسبوعياً للبشرة الحساسة.',
    variants: [{ label: '30 مل', priceYer: 9000 }],
  },
  {
    id: 'tresemme-repair-shampoo',
    barcode: '6291001011',
    name: 'شامبو تريسمي ريبير اند بروتيكت (+7) 700 مل للشعر التالف',
    brand: 'TRESemmé',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Biotin + Pro-Bond Complex',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.5,
    reviewCount: 3,
    inStock: false,
    svgKind: 'shampoo',
    description:
      'شامبو مرمم لألياف الشعر المتضررة من الحرارة والصبغة بتركيبة البيوتين المقوية لبصيلات الشعر.',
    usageGuide: 'يدلك على شعر مبلل حتى تتكون رغوة غنية ثم يشطف بالماء الفاتر.',
    pharmacistNote: 'نفذت الكمية حالياً وسيتم توفير دفعة جديدة خلال أيام.',
    variants: [{ label: '700 مل', priceYer: 2400 }],
  },
  {
    id: 'omega3-ultra',
    barcode: '6291001002',
    name: 'أوميغا 3 فائقة النقاء لصحة القلب والمفاصل 60 كبسولة',
    brand: 'Vichy',
    category: 'supplements',
    categoryLabel: 'الفيتامينات والمكملات الغذائية',
    activeIngredient: 'EPA 500mg / DHA 250mg',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 12,
    oldPriceYer: 10100,
    rating: 4.8,
    reviewCount: 7,
    inStock: true,
    image: '/store-assets/images/product_omega_supplement_1795994853330.jpg',
    description:
      'كبسولات هلامية مقطرة جزيئياً خالية من المعادن الثقيلة، تدعم صحة القلب والأوعية الدموية والتركيز الذهني.',
    usageGuide: 'كبسولة واحدة يومياً بعد الوجبة الرئيسية مع كوب ماء.',
    pharmacistNote:
      'ينصح باستشارة الصيدلي في حال استخدام مميعات الدم قبل البدء بالمكمل.',
    variants: [
      { label: '60 كبسولة', priceYer: 8900 },
      { label: '120 كبسولة', priceYer: 15900 },
    ],
  },
  {
    id: 'devit-neo-drops',
    barcode: '6291001012',
    name: 'ديفيت نيو نقط فموية محلول 0.5 مجم/مل 10 مل',
    brand: 'Deva',
    category: 'supplements',
    categoryLabel: 'الفيتامينات والمكملات الغذائية',
    activeIngredient: 'Cholecalciferol (Vitamin D3) 0.5 mg/ml',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.9,
    reviewCount: 4,
    inStock: true,
    svgKind: 'vitamin',
    description:
      'نقط فموية عالية التوافر الحيوي لتعويض نقص فيتامين د لدى الأطفال والبالغين ودعم النمو العظمي السليم.',
    usageGuide: 'حسب الجرعة الموصى بها من الطبيب أو الصيدلي مع الوجبة.',
    pharmacistNote: 'يحفظ في درجة حرارة الغرفة بعيداً عن الرطوبة والضوء.',
    variants: [{ label: '10 مل', priceYer: 2000 }],
  },
  {
    id: 'vitamin-e-400-softgels',
    barcode: '6291001013',
    name: 'فيتامين اي 400 وحدة دولية 33 كبسولة جيلاتينية مضادة للأكسدة',
    brand: 'Century 21',
    category: 'supplements',
    categoryLabel: 'الفيتامينات والمكملات الغذائية',
    activeIngredient: 'dl-Alpha Tocopheryl Acetate 400 IU',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.6,
    reviewCount: 2,
    inStock: false,
    svgKind: 'probiotic',
    description:
      'مكمل فيتامين هـ لدعم نضارة البشرة وحماية الخلايا من الإجهاد التأكسدي وتعزيز المناعة.',
    usageGuide: 'كبسولة واحدة يومياً بعد الطعام.',
    pharmacistNote: 'نفذت الكمية من المخزن مؤقتاً وسيتوفر مجدداً قريباً.',
    variants: [{ label: '33 كبسولة', priceYer: 4500 }],
  },
  {
    id: 'daily-probiotic-30b',
    barcode: '6291001008',
    name: 'فيتامين دي ثري + كي 2 2000 وحدة (60 كبسولة)',
    brand: 'CeraVe',
    category: 'supplements',
    categoryLabel: 'الفيتامينات والمكملات الغذائية',
    activeIngredient: 'Vitamin D3 2000 IU + Vitamin K2 MK-7',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 10,
    oldPriceYer: 7200,
    rating: 4.9,
    reviewCount: 8,
    inStock: true,
    svgKind: 'probiotic',
    description:
      'تركيبة متوازنة لدعم امتصاص الكالسيوم وتقوية العظام والمناعة اليومية بتركيز مناسب للاستخدام المستمر.',
    usageGuide: 'كبسولة واحدة يومياً بعد وجبة تحتوي على دهون صحية.',
    pharmacistNote:
      'يفضل إجراء فحص فيتامين د كل 6 أشهر لتحديد الجرعة الوقائية المثلى.',
    variants: [
      { label: '60 كبسولة', priceYer: 6500 },
      { label: '120 كبسولة', priceYer: 11800 },
    ],
  },
  {
    id: 'eucerin-atocontrol-50',
    barcode: '6291001014',
    name: 'يوسرين مرطب للبشرة الجافة اوتو كنترول 50 مل - 8750',
    brand: 'Eucerin',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    activeIngredient: 'Licochalcone A + Ceramides + Omega-6',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 10,
    oldPriceYer: 16650,
    rating: 5.0,
    reviewCount: 1,
    inStock: false,
    svgKind: 'cream',
    description:
      'كريم علاجي يومي لتهدئة الجفاف الشديد والحكة وتقوية الحاجز الواقي للبشرة الحساسة والمتهيجة.',
    usageGuide: 'يوضع صباحاً ومساءً على بشرة الوجه والرقبة النظيفة.',
    pharmacistNote: 'كمية المخزون انتهت مؤقتاً ويمكنك إضافته للمفضلة للتذكير.',
    variants: [{ label: '50 مل', priceYer: 15000 }],
  },
  {
    id: 'sunscreen-fluid-spf50',
    barcode: '6291001006',
    name: 'بيوديرما واقي شمس طبي سائل خفيف SPF 50+',
    brand: 'Bioderma',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    activeIngredient: 'Broad Spectrum UVA/UVB Filters',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 20,
    oldPriceYer: 9500,
    rating: 4.9,
    reviewCount: 15,
    inStock: true,
    svgKind: 'sunscreen',
    description:
      'حماية عالية واسعة الطيف للبشرة المختلطة والدهنية بلمسة غير لامعة وسريعة الامتصاص لا تترك أثراً أبيض.',
    usageGuide: 'يوضع بسخاء قبل التعرض للشمس بـ 15 دقيقة ويجدد كل ساعتين.',
    pharmacistNote: 'مقاوم للماء والتعرق ومناسب للاستخدام تحت المكياج اليومي.',
    variants: [
      { label: '50 مل', priceYer: 7600 },
      { label: '100 مل', priceYer: 12900 },
    ],
  },
  {
    id: 'dr-clinic-ginseng-peel',
    barcode: '6291001015',
    name: 'د. كلينك مقشر الجينسنغ لتنقية وتجديد البشرة 100 مل',
    brand: 'Avène',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    activeIngredient: 'Panax Ginseng Extract + Antioxidant Complex',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.4,
    reviewCount: 2,
    inStock: false,
    svgKind: 'sunscreen',
    description:
      'مقشر لطيف بمستخلص الجينسنغ لإزالة الشوائب وتنشيط إشراقة الوجه دون تجفيف الجلد.',
    usageGuide: 'يدلك بلطف مرتين أسبوعياً على بشرة رطبة ثم يشطف بالماء.',
    pharmacistNote: 'كمية المخزون انتهت حالياً في المستودع.',
    variants: [{ label: '100 مل', priceYer: 3000 }],
  },
  {
    id: 'cerave-moisturizing-lotion',
    barcode: '6291001016',
    name: 'سيرافي لوشن مرطب للبشرة الجافة وشديدة الجفاف 236 مل',
    brand: 'CeraVe',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    activeIngredient: '3 Essential Ceramides + Hyaluronic Acid',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 12,
    oldPriceYer: 10800,
    rating: 4.9,
    reviewCount: 11,
    inStock: true,
    svgKind: 'cream',
    description:
      'تركيبة غير دهنية بتقنية MVE لترطيب يدوم 24 ساعة واستعادة الحاجز الطبيعي للبشرة.',
    usageGuide: 'يطبق يومياً على الوجه والجسم حسب الحاجة.',
    pharmacistNote: 'خالٍ من العطور ولا يسد المسام.',
    variants: [
      { label: '236 مل', priceYer: 9500 },
      { label: '473 مل', priceYer: 14900 },
    ],
  },
  {
    id: 'bp-monitor-digital',
    barcode: '6291001003',
    name: 'جهاز قياس ضغط الدم الرقمي للعضد عالي الدقة',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'شاشة رقمية عالية الدقة · ذاكرة 120 قراءة',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: false,
    isSpecialOffer: true,
    discountPercent: 10,
    oldPriceYer: 27200,
    rating: 4.9,
    reviewCount: 5,
    inStock: true,
    image: '/store-assets/images/product_bp_monitor_1795994853686.jpg',
    description:
      'جهاز أوتوماتيكي معتمد سريرياً لقياس ضغط الدم ومعدل نبضات القلب بدقة عالية مع كاشف عدم انتظام النبض.',
    usageGuide:
      'اجلس بهدوء لمدة 5 دقائق قبل القياس، وثبت الكفة بمستوى القلب مباشرة.',
    pharmacistNote: 'يشمل ضمان نودسيك كلينك لمدة سنتين مع كتيب متابعة القراءات.',
    variants: [
      { label: 'النسخة القياسية', priceYer: 24500 },
      { label: 'مع محول كهربائي', priceYer: 27800 },
    ],
  },
  {
    id: 'glucose-meter-kit',
    barcode: '6291001007',
    name: 'جهاز فحص السكر بالدم مع 50 شريط اختبار',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'نتائج خلال 5 ثوانٍ · عينة دقيقة 0.5 ميكرولتر',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.8,
    reviewCount: 3,
    inStock: true,
    svgKind: 'glucose',
    description:
      'طقم متكامل لقياس مستوى السكر في الدم منزلياً بدقة مخبرية عالية مع قلم وخز غير مؤلم وشاشة واضحة.',
    usageGuide:
      'تغسل اليدان جيداً وتجففان قبل الوخز في جانب الإصبع ثم تقرأ النتيجة خلال 5 ثوانٍ.',
    pharmacistNote: 'أشرطة الفحص الإضافية متوفرة بشكل دائم في نودسيك كلينك.',
    variants: [
      { label: 'جهاز + 50 شريطاً', priceYer: 14200 },
      { label: 'جهاز + 100 شريط', priceYer: 21500 },
    ],
  },
  {
    id: 'nebulizer-portable',
    barcode: '6291001017',
    name: 'جهاز استنشاق البخار الطبي المحمول للكبار والأطفال',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'تقنية الشبكة الاهتزازية الهادئة',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 4,
    inStock: false,
    svgKind: 'glucose',
    description:
      'جهاز نيبولايزر هادئ ومضغوط لإيصال جلسات الاستنشاق التنفسية بكفاءة مع قناعين للكبار والأطفال.',
    usageGuide: 'يوضع المحلول الملحي أو الدوائي حسب إرشاد الطبيب في الخزان المخصص.',
    pharmacistNote: 'نفذت الكمية من المخزن مؤقتاً وسيتم إعادة التزويد قريباً.',
    variants: [{ label: 'الطقم الكامل', priceYer: 16500 }],
  },
  {
    id: 'baby-gentle-lotion',
    barcode: '6291001004',
    name: 'لوشن مرطب للبشرة الجافة والحساسة للأطفال 250 مل',
    brand: 'Cetaphil',
    category: 'baby',
    categoryLabel: 'العناية بالأم والطفل',
    activeIngredient: 'Panthenol 5% + Colloidal Oat',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 4,
    inStock: true,
    image: '/store-assets/images/product_baby_care_1795994853519.jpg',
    description:
      'لوشن خالٍ من العطور والبارابين مصمم لحماية حاجز البشرة الرقيقة للرضع والأطفال وتهدئة الجفاف والاحمرار.',
    usageGuide: 'يدلك بلطف على جسم الطفل بعد الاستحمام أو عند الحاجة يومياً.',
    pharmacistNote: 'آمن للاستخدام منذ اليوم الأول للولادة ومختبر من أطباء الجلدية.',
    variants: [
      { label: '250 مل', priceYer: 5400 },
      { label: '500 مل', priceYer: 9200 },
    ],
  },
  {
    id: 'avent-baby-wash',
    barcode: '6291001018',
    name: 'غسول استحمام لطيف بدون دموع للرضع 300 مل',
    brand: 'Philips Avent',
    category: 'baby',
    categoryLabel: 'العناية بالأم والطفل',
    activeIngredient: 'Chamomile Extract + Glycerin',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: true,
    discountPercent: 10,
    oldPriceYer: 4800,
    rating: 4.8,
    reviewCount: 5,
    inStock: true,
    svgKind: 'shampoo',
    description:
      'تركيبة متوازنة الحموضة تنظف بشرة وشعر الرضيع بلطف مع خلاصة البابونج المهدئة.',
    usageGuide: 'يوضع القليل منه في ماء الاستحمام أو على ليفة ناعمة ثم يشطف.',
    pharmacistNote: 'خالٍ من الصابون والملونات الصناعية.',
    variants: [{ label: '300 مل', priceYer: 4300 }],
  },
  {
    id: 'rapid-pain-relief',
    barcode: '6291001005',
    name: 'فيتا سترس 20 قرص مغلف مسكن ومقوٍّ',
    brand: 'Pharma Cure',
    category: 'medications',
    categoryLabel: 'الأدوية والعلاجات',
    activeIngredient: 'Paracetamol 500mg + Vitamin B Complex',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 15,
    oldPriceYer: 2180,
    rating: 4.8,
    reviewCount: 9,
    inStock: true,
    image: '/store-assets/images/product_pain_relief_1795994853043.jpg',
    description:
      'أقراص سريعة الامتصاص لتخفيف الصداع، آلام الأسنان، آلام العضلات، والإرهاق البدني بلطف على المعدة.',
    usageGuide:
      'قرص إلى قرصين كل 6 ساعات عند اللزوم بحد أقصى 8 أقراص خلال 24 ساعة.',
    pharmacistNote:
      'تجنب تناول أي أدوية أخرى تحتوي على الباراسيتامول في نفس الوقت.',
    variants: [
      { label: '20 قرصاً', priceYer: 1850 },
      { label: '40 قرصاً', priceYer: 3400 },
    ],
  },
  {
    id: 'fist-75-diclofenac',
    barcode: '6291001028',
    name: 'علاج FIST 75 mg (حقن ديكلوفيناك الصوديوم)',
    brand: 'Pharma Cure',
    category: 'medications',
    categoryLabel: 'الأدوية والعلاجات',
    activeIngredient: 'ديكلوفيناك الصوديوم (Diclofenac Sodium) 75 مجم / 3 مل',
    requiresPrescription: true,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.9,
    reviewCount: 11,
    inStock: true,
    svgKind: 'nasal',
    description:
      'حقن فيست 75 ملغ (FIST 75 mg) هي مستحضر دوائي يحتوي على المادة الفعالة ديكلوفيناك الصوديوم، وهو أحد مضادات الالتهاب غير الستيرويدية (NSAIDs) سريعة المفعول لتسكين الآلام المتوسطة والشديدة وتقليل التورم والالتهاب.',
    packageDetails: [
      'الاسم التجاري: FIST 75 mg / 3 ml',
      'المادة الفعالة: ديكلوفيناك الصوديوم (Diclofenac Sodium)',
      'الشكل الصيدلاني: أمبولات للحقن العضلي العميق (IM)',
      'العبوة القياسية: علبة تحتوي على 5 أمبولات × 3 مل (أو 10 أمبولات)',
    ],
    indications: [
      'تخفيف آلام المفاصل الحادة والتهاب المفاصل الروماتويدي والتنكسي.',
      'علاج نوبات النقرس الحادة وآلام أسفل الظهر والعمود الفقري.',
      'تسكين المغص الكلوي والمغص المراري الحاد.',
      'السيطرة على الألم والالتهاب بعد العمليات الجراحية أو الإصابات العضلية.',
    ],
    usageGuide:
      'تُعطى عن طريق الحقن العضلي العميق في الربع العلوي الخارجي من عضلة الألوية (بجرعة أمبولة واحدة 75 مجم مرة واحدة يومياً أو مرتين كحد أقصى في الحالات الحادة حسب وصف الطبيب)، ولا تتجاوز مدة الحقن يومين قبل التحول إلى الأقراص.',
    pharmacistNote:
      'لا يُعطى عن طريق الوريد المباشر (IV Bolus)، ويجب إعطاؤه تحت إشراف طبي أو تمريضي مختص مع مراجعة الصيدلي عند وجود أمراض مزمنة.',
    warnings: [
      'يُمنع استخدامه لمن لديهم حساسية تجاه ديكلوفيناك، الأسبرين، أو مضادات الالتهاب غير الستيرويدية.',
      'يُمنع في حالات قرحة المعدة النشطة، النزيف الهضمي، أو القصور الكلوي والكبدي والقلبي الشديد.',
      'يُمنع استخدامه خلال الثلث الأخير من الحمل أو للأطفال دون إشراف طبي متخصص.',
      'تجنب تناوله بالتزامن مع مسكنات NSAIDs أخرى أو مميعات الدم دون استشارة الطبيب.',
    ],
    variants: [
      { label: '5 أمبولات (75 مجم / 3 مل)', priceYer: 2800 },
      { label: '10 أمبولات (75 مجم / 3 مل)', priceYer: 5200 },
    ],
  },
  {
    id: 'antibiotic-amox-clav',
    barcode: '6291001009',
    name: 'أموكسيسيلين + كلافولانيك أسيد 1 جم (بوصفة)',
    brand: 'Pharma Cure',
    category: 'medications',
    categoryLabel: 'الأدوية والعلاجات',
    activeIngredient: 'Amoxicillin 875mg + Clavulanic Acid 125mg',
    requiresPrescription: true,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 2,
    inStock: true,
    svgKind: 'nasal',
    description:
      'مضاد حيوي واسع الطيف لعلاج الالتهابات البكتيرية في الجهاز التنفسي والأذن والجيوب الأنفية تحت إشراف طبي.',
    usageGuide:
      'قرص واحد كل 12 ساعة مع بداية الوجبة وإكمال المدة المحددة من الطبيب.',
    pharmacistNote:
      'يتطلب هذا الدواء إرفاق صورة الوصفة الطبية المعتمدة عند تأكيد الطلب.',
    variants: [
      { label: '14 قرصاً (1 جم)', priceYer: 4900 },
      { label: '20 قرصاً (625 مجم)', priceYer: 5600 },
    ],
  },
  {
    id: 'qv-intensive-cream',
    barcode: '6291001019',
    name: 'كيو في كريم مكثف لترميم البشرة شديدة الجفاف 100 جم',
    brand: 'QV Skincare',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Squalane + Glycerin + Petrolatum',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 15,
    oldPriceYer: 7000,
    rating: 4.8,
    reviewCount: 6,
    inStock: true,
    svgKind: 'cream',
    description:
      'كريم غني للترطيب العميق وحبس الرطوبة داخل الجلد للمناطق الجافة والحساسة.',
    usageGuide: 'يوضع على المناطق الجافة بعد الاستحمام يومياً.',
    pharmacistNote: 'مناسب للأكزيما والبشرة الحساسة.',
    variants: [{ label: '100 جم', priceYer: 5950 }],
  },
  {
    id: 'babaria-aloe-gel',
    barcode: '6291001020',
    name: 'باباريا جل الصبار النقي 100% لتهدئة وترطيب البشرة 300 مل',
    brand: 'Babaria',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Pure Aloe Vera Barbadensis Extract',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 4,
    inStock: true,
    svgKind: 'sunscreen',
    description:
      'جل طبيعي منعش ومهدئ للبشرة بعد التعرض للشمس أو الحلاقة سريع الامتصاص.',
    usageGuide: 'يوضع بسخاء على البشرة النظيفة مع تدليك لطيف.',
    pharmacistNote: 'خالٍ من المواد المهيجة ومناسب لجميع أنواع البشرة.',
    variants: [{ label: '300 مل', priceYer: 4200 }],
  },
  {
    id: 'bioderma-micellar-h2o',
    barcode: '6291001021',
    name: 'بيوديرما سينسيبيو اتش 2 او ماء ميسيلار مزيل مكياج 250 مل',
    brand: 'Bioderma',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Micellar Fatty Acid Esters + Cucumber Extract',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: true,
    discountPercent: 10,
    oldPriceYer: 8500,
    rating: 4.9,
    reviewCount: 14,
    inStock: true,
    svgKind: 'sunscreen',
    description:
      'ماء منظف ومزيل للمكياج لطيف للغاية يحترم توازن البشرة الحساسة دون حاجة للشطف.',
    usageGuide: 'تبلل قطنة بالمحلول ويمسح الوجه والعينان صباحاً ومساءً.',
    pharmacistNote: 'خالٍ من الكحول والبارابين والعطور.',
    variants: [{ label: '250 مل', priceYer: 7650 }],
  },
  {
    id: 'avene-thermal-spray',
    barcode: '6291001022',
    name: 'أفين بخاخ المياه الحرارية المهدئ للبشرة الحساسة 150 مل',
    brand: 'Avène',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: '100% Avène Thermal Spring Water',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.8,
    reviewCount: 5,
    inStock: true,
    svgKind: 'nasal',
    description:
      'رذاذ معدني نقي يهدئ احمرار البشرة وتهيجها فوراً ويمنح انتعاشاً فورياً.',
    usageGuide: 'يرش على الوجه من مسافة 20 سم ويترك دقيقة ثم يجفف برفق.',
    pharmacistNote: 'مثالي بعد الإجراءات التجميلية والتقشير.',
    variants: [{ label: '150 مل', priceYer: 5800 }],
  },
  {
    id: 'laroche-effaclar-gel',
    barcode: '6291001023',
    name: 'لاروش بوزيه إيفاكلار غسول جل منقي للبشرة الدهنية 200 مل',
    brand: 'La Roche-Posay',
    category: 'cosmetics',
    categoryLabel: 'مستحضرات التجميل',
    activeIngredient: 'Zinc PCA + Thermal Water',
    requiresPrescription: false,
    isFeatured: true,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.9,
    reviewCount: 9,
    inStock: true,
    svgKind: 'shampoo',
    description:
      'غسول طبي ينقي المسام بلطف ويزيل الإفرازات الدهنية الزائدة دون التسبب بجفاف الجلد.',
    usageGuide: 'يستخدم صباحاً ومساءً على وجه مبلل ثم يشطف جيداً.',
    pharmacistNote: 'مختبر على البشرة المعرضة لحب الشباب.',
    variants: [{ label: '200 مل', priceYer: 9200 }],
  },
  {
    id: 'cervical-collar-soft',
    barcode: '6291001024',
    name: 'هاي ميديك سيرفكال كولر داعم طبي للرقبة ناعم',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'إسفنج طبي مضغوط بغطاء قطني قابل للتهوية',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.7,
    reviewCount: 3,
    inStock: true,
    svgKind: 'nasal',
    description:
      'طوق دعم عنقي مريح لتثبيت فقرات الرقبة وتخفيف الشد العضلي وآلام الانزلاق الغضروفي.',
    usageGuide: 'يلف حول الرقبة مع ضبط شريط التثبيت بشكل مريح دون شد زائد.',
    pharmacistNote: 'متوفر بمقاسات تناسب مختلف محيطات الرقبة.',
    variants: [{ label: 'مقاس متوسط', priceYer: 3376 }],
  },
  {
    id: 'aneroid-bp-manual',
    barcode: '6291001025',
    name: 'جهاز قياس ضغط الدم اليدوي بساعة دقيقة ALPK2',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'مقياس ضغط هوائي دقيق 300 مم زئبق',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.9,
    reviewCount: 8,
    inStock: true,
    svgKind: 'glucose',
    description:
      'جهاز قياس ضغط كلاسيكي عالي الاعتمادية للأطباء والعيادات والاستخدام المنزلي الاحترافي.',
    usageGuide: 'تلف الكفة أعلى المرفق مع استخدام السماعة الطبية للاستماع للنبض.',
    pharmacistNote: 'يأتي مع حقيبة حفظ بسحاب لحماية المقياس.',
    variants: [{ label: 'مع حقيبة حفظ', priceYer: 17000 }],
  },
  {
    id: 'anti-snoring-device',
    barcode: '6291001026',
    name: 'جهاز مانع الشخير الإلكتروني وموسع التنفس الليلي',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'سيليكون طبي مرن + فلتر تنقية مزدوج',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: false,
    isSpecialOffer: false,
    rating: 4.3,
    reviewCount: 2,
    inStock: false,
    svgKind: 'glucose',
    description:
      'يساعد على تحسين تدفق الهواء عبر الممرات الأنفية أثناء النوم لتقليل الشخير.',
    usageGuide: 'ينظف قبل النوم ويثبت بلطف في فتحتي الأنف.',
    pharmacistNote: 'كمية المخزون انتهت مؤقتاً وسيتوفر قريباً.',
    variants: [{ label: 'وحدة واحدة', priceYer: 6000 }],
  },
  {
    id: 'silicone-hot-water-bag',
    barcode: '6291001027',
    name: 'قربة ماء سيليكون حرارية طبية لتخفيف آلام العضلات 2 لتر',
    brand: 'Medical Pro',
    category: 'devices',
    categoryLabel: 'الأجهزة والمستلزمات الطبية',
    activeIngredient: 'سيليكون طبي مقاوم للحرارة والتسرب',
    requiresPrescription: false,
    isFeatured: false,
    isBestSeller: true,
    isSpecialOffer: false,
    rating: 4.8,
    reviewCount: 10,
    inStock: true,
    svgKind: 'cream',
    description:
      'قربة دافئة آمنة لتهدئة تقلصات البطن وآلام الظهر والمفاصل في الشتاء.',
    usageGuide: 'تملأ بالماء الدافئ حتى ثلثي السعة مع إحكام الغطاء جيداً.',
    pharmacistNote: 'لا تستخدم الماء المغلي مباشرة للحفاظ على مرونة السيليكون.',
    variants: [{ label: 'سعة كبيرة', priceYer: 1600 }],
  },
];
