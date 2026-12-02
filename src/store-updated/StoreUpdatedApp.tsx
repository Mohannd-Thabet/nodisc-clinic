import { useEffect, useMemo, useState } from 'react';
import './store-updated.css';
import {
  Calendar,
  ArrowUp,
  ArrowLeft,
  Check,
  X,
  ScanBarcode,
  FileUp,
  Stethoscope,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORY_IMAGES,
  HEALTH_ARTICLES,
  INITIAL_NOTIFICATIONS,
  PHARMACY_PRODUCTS,
  SAMPLE_ORDERS,
  TOP_BRANDS,
  type CategoryId,
  type CurrencyCode,
  type CustomerProfile,
  type HealthArticle,
  type OrderRecord,
  type PharmacyProduct,
  type StoreNotification,
} from './data/pharmacyData';
import { Navbar } from './components/Navbar';
import { BrandLogoMark } from './components/BrandLogoMark';
import { ProductHorizontalCard } from './components/ProductHorizontalCard';
import { CategoryCarouselSection } from './components/CategoryCarouselSection';
import { CategoryPageView } from './components/CategoryPageView';
import { AllCategoriesPageView } from './components/AllCategoriesPageView';
import { ProductDetailPageView } from './components/ProductModal';
import { LoginPageView, RegisterPageView } from './components/AuthPages';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import {
  ConsultationPageView,
  PrescriptionPageView,
} from './components/ClinicalServices';
import { CategoriesSidebar } from './components/CategoriesSidebar';
import { MobileBottomNav, type AppViewMode } from './components/MobileBottomNav';
import { AuraSelect } from './components/AuraSelect';
import { HomeCategoryCarousel } from './components/HomeCategoryCarousel';
import { RevealSection } from './components/RevealSection';
import { AnimatedSectionHeading } from './components/AnimatedSectionHeading';
import { StoreFooter } from './components/StoreFooter';
import { FloatingContactButton } from './components/FloatingContactButton';
import {
  AccountModal,
  NotificationsModal,
  OrderTrackingModal,
  WishlistDrawer,
} from './components/StoreModals';

const CART_STORAGE_KEY = 'nodsec_pharmacy_cart_v1';
const WISHLIST_STORAGE_KEY = 'nodsec_pharmacy_wishlist_v1';
const ORDERS_STORAGE_KEY = 'nodsec_pharmacy_orders_v1';
const PROFILE_STORAGE_KEY = 'nodsec_pharmacy_profile_v1';

const HERO_PHRASES = [
  { label: 'إدخال الوصفة الطبية', target: 'prescription' },
  { label: 'طلب استشارة', target: 'consultation' },
] as const;

type PendingAuthAction =
  | {
      type: 'add-to-cart';
      product: PharmacyProduct;
      variantIndex: number;
      quantity: number;
      buyNow?: boolean;
    }
  | { type: 'toggle-wishlist'; productId: string }
  | { type: 'open-wishlist' }
  | { type: 'open-prescription' }
  | { type: 'open-consultation' }
  | { type: 'open-account' };

export default function App() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [promoImgFailed, setPromoImgFailed] = useState(false);
  const [dual1Failed, setDual1Failed] = useState(false);
  const [dual2Failed, setDual2Failed] = useState(false);
  const [heroPhraseIndex, setHeroPhraseIndex] = useState(0);

  const [viewMode, setViewMode] = useState<AppViewMode>('home');
  const [returnViewAfterAuth, setReturnViewAfterAuth] =
    useState<AppViewMode>('home');
  const [pendingAuthAction, setPendingAuthAction] =
    useState<PendingAuthAction | null>(null);
  const [authRedirectNotice, setAuthRedirectNotice] = useState<string | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<
    'featured' | 'price-asc' | 'price-desc' | 'rating'
  >('featured');
  const [currency, setCurrency] = useState<CurrencyCode>('YER');

  const [activeProduct, setActiveProduct] = useState<PharmacyProduct | null>(
    null
  );
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingOrderNum, setTrackingOrderNum] = useState<string | undefined>(
    undefined
  );
  const [isNotifsOpen, setIsNotifsOpen] = useState(false);

  const [isBarcodeOpen, setIsBarcodeOpen] = useState(false);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [barcodeError, setBarcodeError] = useState('');
  const [addedToast, setAddedToast] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [notifications, setNotifications] = useState<StoreNotification[]>(
    INITIAL_NOTIFICATIONS
  );

  const [customer, setCustomer] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      return saved
        ? (JSON.parse(saved) as CustomerProfile)
        : {
            name: '',
            phone: '',
            city: 'صنعاء - حدة',
            address: '',
            loggedIn: false,
          };
    } catch {
      return {
        name: '',
        phone: '',
        city: 'صنعاء - حدة',
        address: '',
        loggedIn: false,
      };
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : SAMPLE_ORDERS;
    } catch {
      return SAMPLE_ORDERS;
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as {
        productId: string;
        variantIndex: number;
        quantity: number;
      }[];
      return parsed
        .map((entry) => {
          const product = PHARMACY_PRODUCTS.find(
            (p) => p.id === entry.productId
          );
          if (!product) return null;
          return {
            product,
            variantIndex: entry.variantIndex,
            quantity: entry.quantity,
          };
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroPhraseIndex((i) => (i + 1) % HERO_PHRASES.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const offset =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setShowScrollTop(offset > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      const serialized = cartItems.map((item) => ({
        productId: item.product.id,
        variantIndex: item.variantIndex,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore
    }
  }, [cartItems]);

  useEffect(() => {
    if (!addedToast) return;
    const timer = window.setTimeout(() => setAddedToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [addedToast]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PHARMACY_PRODUCTS.filter((product) => {
      if (selectedCategory === 'offers' && !product.isSpecialOffer) {
        return false;
      }
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'offers' &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (
        selectedBrand &&
        !product.brand.toLowerCase().includes(selectedBrand.toLowerCase())
      ) {
        return false;
      }
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.activeIngredient.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.barcode.includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => a.variants[0].priceYer - b.variants[0].priceYer
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) => b.variants[0].priceYer - a.variants[0].priceYer
      );
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  const featuredProducts = useMemo(
    () => PHARMACY_PRODUCTS.filter((p) => p.isFeatured),
    []
  );
  const bestSellingProducts = useMemo(
    () => PHARMACY_PRODUCTS.filter((p) => p.isBestSeller),
    []
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifs = notifications.filter((n) => n.unread).length;

  const getProductCartQty = (productId: string, variantIndex = 0) => {
    const found = cartItems.find(
      (i) => i.product.id === productId && i.variantIndex === variantIndex
    );
    return found ? found.quantity : 0;
  };

  const addItemToCartState = (
    product: PharmacyProduct,
    variantIndex = 0,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.variantIndex === variantIndex
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, variantIndex, quantity }];
    });
    setAddedToast(product.name);
  };

  const openLoginPage = (
    action?: PendingAuthAction,
    notice: string | null = null
  ) => {
    if (viewMode !== 'login' && viewMode !== 'register') {
      setReturnViewAfterAuth(viewMode);
    }
    setPendingAuthAction(action ?? null);
    setAuthRedirectNotice(notice);
    setViewMode('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (profile: CustomerProfile) => {
    setCustomer(profile);
    const action = pendingAuthAction;
    const backView = returnViewAfterAuth;
    setPendingAuthAction(null);
    setAuthRedirectNotice(null);

    if (!action) {
      setViewMode('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    switch (action.type) {
      case 'add-to-cart':
        addItemToCartState(action.product, action.variantIndex, action.quantity);
        if (action.buyNow) {
          setIsCartOpen(true);
        }
        setViewMode(backView);
        break;
      case 'toggle-wishlist':
        setWishlistIds((prev) =>
          prev.includes(action.productId)
            ? prev.filter((id) => id !== action.productId)
            : [...prev, action.productId]
        );
        setViewMode(backView);
        break;
      case 'open-wishlist':
        setViewMode(backView);
        setIsWishlistOpen(true);
        break;
      case 'open-prescription':
        setViewMode('prescription');
        break;
      case 'open-consultation':
        setViewMode('consultation');
        break;
      case 'open-account':
        setViewMode('home');
        setIsAccountOpen(true);
        break;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: PharmacyProduct,
    variantIndex = 0,
    quantity = 1
  ) => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'add-to-cart', product, variantIndex, quantity },
        'لإضافة المنتجات إلى السلة وإتمام الطلب، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    addItemToCartState(product, variantIndex, quantity);
  };

  const handleBuyNow = (
    product: PharmacyProduct,
    variantIndex = 0,
    quantity = 1
  ) => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'add-to-cart', product, variantIndex, quantity, buyNow: true },
        'لإتمام الشراء الآن، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    addItemToCartState(product, variantIndex, quantity);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (
    productId: string,
    variantIndex: number,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variantIndex === variantIndex
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantIndex: number) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.variantIndex === variantIndex)
      )
    );
  };

  const toggleWishlist = (productId: string) => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'toggle-wishlist', productId },
        'لحفظ المنتجات في قائمة المفضلة، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleOpenWishlistDrawer = () => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'open-wishlist' },
        'لعرض قائمة المفضلة الخاصة بك، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    setIsWishlistOpen(true);
  };

  const handleOpenAccount = () => {
    if (!customer.loggedIn) {
      openLoginPage({ type: 'open-account' }, null);
      return;
    }
    setIsAccountOpen(true);
  };

  const handleBarcodeSearch = (code: string) => {
    const clean = code.trim();
    const match = PHARMACY_PRODUCTS.find((p) => p.barcode === clean);
    if (match) {
      if (!match.inStock) {
        setBarcodeError('هذا المنتج غير متوفر حالياً (كمية المخزون انتهت)');
        return;
      }
      setBarcodeError('');
      setIsBarcodeOpen(false);
      setBarcodeInput('');
      openProductPage(match);
    } else {
      setBarcodeError('لم يتم العثور على منتج بهذا الباركود. جرب: 6291001001');
    }
  };

  const handleOrderPlaced = (newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `تم استلام طلبك #${newOrder.orderNumber}`,
        message: `سيتم مراجعة الطلب وتجهيزه للتوصيل إلى ${newOrder.address}.`,
        time: 'الآن',
        unread: true,
      },
      ...prev,
    ]);
  };

  const handleReorder = (order: OrderRecord) => {
    order.items.forEach((snap) => {
      const prod = PHARMACY_PRODUCTS.find((p) => p.id === snap.productId);
      if (prod && prod.inStock) {
        addItemToCartState(prod, 0, snap.quantity);
      }
    });
    setIsCartOpen(true);
  };

  const openProductPage = (product: PharmacyProduct) => {
    if (!product.inStock) return;
    setActiveProduct(product);
    setViewMode('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAllCategoriesPage = () => {
    setViewMode('all-categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategoryPage = (
    cat: CategoryId,
    brand: string | null = null
  ) => {
    setSelectedCategory(cat);
    setSelectedBrand(brand);
    setViewMode('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPrescriptionPage = () => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'open-prescription' },
        'لإدخال الوصفة الطبية ومتابعتها مع الصيدلي، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    setViewMode('prescription');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openConsultationPage = () => {
    if (!customer.loggedIn) {
      openLoginPage(
        { type: 'open-consultation' },
        'لطلب استشارة صيدلي والتواصل المباشر، يرجى تسجيل الدخول أولاً.'
      );
      return;
    }
    setViewMode('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = (targetId?: string) => {
    setViewMode('home');
    if (targetId) {
      window.setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentHeroPhrase = HERO_PHRASES[heroPhraseIndex];

  return (
    <div id="top" dir="rtl" className="nodsec-store-root flex min-h-dvh w-full flex-col bg-[#292933] text-[#292933]">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        currency={currency}
        customer={customer}
        searchQuery={searchQuery}
        activeView={viewMode}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => openCategoryPage(selectedCategory, selectedBrand)}
        onGoHome={() => goHome()}
        onNavigateSection={(id) => goHome(id)}
        onSelectCategory={(cat) => openCategoryPage(cat)}
        onOpenAllCategories={openAllCategoriesPage}
        onChangeCurrency={setCurrency}
        onOpenCategoriesSidebar={() => setIsCategoriesOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={handleOpenWishlistDrawer}
        onOpenAccount={handleOpenAccount}
        onOpenTracking={() => {
          setTrackingOrderNum(orders[0]?.orderNumber);
          setIsTrackingOpen(true);
        }}
        onOpenPrescription={openPrescriptionPage}
        onOpenConsultation={openConsultationPage}
        onBarcodeLookup={() => setIsBarcodeOpen(true)}
      />

      <div className="flex-1 bg-[#FFFFFF]">
      {viewMode === 'login' ? (
        <LoginPageView
          redirectNotice={authRedirectNotice}
          onLoginSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setViewMode('register')}
        />
      ) : viewMode === 'register' ? (
        <RegisterPageView
          redirectNotice={authRedirectNotice}
          onRegisterSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setViewMode('login')}
        />
      ) : viewMode === 'all-categories' ? (
        <AllCategoriesPageView
          categoryImages={CATEGORY_IMAGES}
          onGoHome={() => goHome()}
          onSelectCategory={(cat) => openCategoryPage(cat)}
        />
      ) : viewMode === 'product' && activeProduct ? (
        <ProductDetailPageView
          product={activeProduct}
          allProducts={PHARMACY_PRODUCTS}
          currency={currency}
          wishlistIds={wishlistIds}
          onGoHome={() => goHome()}
          onSelectCategory={() => openCategoryPage(activeProduct.category)}
          onSelectProduct={openProductPage}
          onToggleWishlist={toggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      ) : viewMode === 'category' ? (
        <CategoryPageView
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          searchQuery={searchQuery}
          sortBy={sortBy}
          products={PHARMACY_PRODUCTS}
          currency={currency}
          wishlistIds={wishlistIds}
          getProductCartQty={getProductCartQty}
          onGoHome={() => goHome()}
          onSelectCategory={(cat) => openCategoryPage(cat)}
          onSelectBrand={setSelectedBrand}
          onChangeSort={setSortBy}
          onClearSearch={() => setSearchQuery('')}
          onOpenProduct={openProductPage}
          onToggleWishlist={toggleWishlist}
          onAddToCart={(p) => handleAddToCart(p, 0, 1)}
          onUpdateQty={(id, d) => handleUpdateQty(id, 0, d)}
        />
      ) : viewMode === 'prescription' ? (
        <PrescriptionPageView
          onGoHome={() => goHome()}
          onOpenConsultation={openConsultationPage}
          onShopProducts={() => openCategoryPage('all')}
        />
      ) : viewMode === 'consultation' ? (
        <ConsultationPageView
          onGoHome={() => goHome()}
          onOpenPrescription={openPrescriptionPage}
          onShopProducts={() => openCategoryPage('all')}
        />
      ) : (
        <>
      {/* SECTION 1: Nodsec Signature Animated Hero Banner */}
      <section className="relative overflow-hidden bg-[#F7FAF7] border-b border-[#EAECF0]">
        {/* Ambient Animated Floating Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#6CBE45]/12 blur-3xl nodsec-pulse-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-[#006464]/10 blur-3xl nodsec-float-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-8 hidden h-10 w-10 items-center justify-center rounded-2xl border border-[#6CBE45]/25 bg-white/75 text-[#6CBE45] shadow-sm backdrop-blur-xs md:flex nodsec-float-slow"
        >
          <Sparkles className="h-5 w-5" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 right-[44%] hidden h-9 w-9 items-center justify-center rounded-xl border border-[#006464]/20 bg-white/80 text-[#006464] shadow-sm backdrop-blur-xs lg:flex nodsec-float-reverse"
        >
          <ShieldCheck className="h-4 w-4" />
        </div>

        <div className="relative mx-auto min-h-[460px] sm:min-h-[540px] max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[54%] lg:block">
            {!heroImgFailed ? (
              <img
                src="/store-assets/images/aura_hero_pharmacy_cut_1795999388670.jpg"
                alt="أخصائي نودسيك كلينك يحمل طلبات الرعاية الصحية"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="aura-hero-img-anim h-full w-full object-cover object-top"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-l from-[#FFFFFF] to-[#6CBE45]/15" />
            )}
          </div>

          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <path
              d="M1440,0 L760,0 C640,140 760,340 590,540 L1440,540 Z"
              fill="#6CBE45"
              fillOpacity="0.14"
            />
            <path
              d="M1440,0 L820,0 C690,150 800,350 640,540 L1440,540 Z"
              fill="#FFFFFF"
            />
            <path
              d="M820,0 C690,150 800,350 640,540"
              fill="none"
              stroke="#6CBE45"
              strokeWidth="3"
              strokeOpacity="0.45"
            />
          </svg>

          <div className="relative z-10 w-full py-12 lg:max-w-[58%] lg:py-16">
            <h1 className="aura-text-anim text-[26px] font-black leading-[1.45] text-[#1F242D] sm:text-4xl">
              <span className="block">
                نودسيك كلينك للأدوية والمستلزمات الطبية ومستحضرات التجميل
              </span>
              <span
                key={currentHeroPhrase.label}
                className="aura-zigzag mt-3 text-[26px] font-black sm:text-4xl"
              >
                {currentHeroPhrase.label}
              </span>
            </h1>

            <p className="aura-para-anim mt-6 max-w-xl text-[15px] sm:text-base font-medium leading-[1.85] text-[#475467]">
              عيش اللحظة معنا عبر متجر نودسيك كلينك. نحن نهتم بك ونوفر لك
              كافة احتياجاتك الصحية واليومية إلكترونياً بتصميم مميز وفريد يحمل
              في داخله الهوية الدوائية الحديثة.
            </p>

            <div className="aura-actions-anim mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openPrescriptionPage}
                className="nodsec-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-extrabold text-white whitespace-nowrap"
              >
                <FileUp className="h-4 w-4 shrink-0" />
                <span>إدخال الوصفة الطبية</span>
              </button>

              <button
                type="button"
                onClick={openConsultationPage}
                className="nodsec-btn-teal inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-extrabold text-white whitespace-nowrap"
              >
                <Stethoscope className="h-4 w-4 shrink-0" />
                <span>طلب استشارة صيدلي</span>
              </button>

              <a
                href="#catalog"
                className="nodsec-btn-outline group inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#006464] bg-white px-5 py-3 text-sm font-extrabold text-[#006464] hover:bg-[#006464] hover:text-white whitespace-nowrap"
              >
                <span>تسوق المنتجات</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </a>
            </div>

            <div className="aura-actions-anim mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#475467]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#6CBE45]" />
                منتجات أصلية ومعتمدة
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#006464]" />
                توصيل سريع وآمن
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#6CBE45]" />
                استشارة صيدلانية متخصصة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: "أفضل 10 ماركات" */}
      <RevealSection>
        <section className="bg-white py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <AnimatedSectionHeading
              title="أفضل 10 ماركات"
              as="h2"
              className="mb-8"
            />

            <div className="overflow-hidden py-3">
              <div className="aura-marquee-track items-center gap-12 sm:gap-16">
                {[...TOP_BRANDS, ...TOP_BRANDS].map((brand, idx) => (
                  <button
                    key={`${brand.id}-${idx}`}
                    type="button"
                    aria-label={`منتجات ${brand.name}`}
                    onClick={() => openCategoryPage('all', brand.name)}
                    className="flex h-16 min-w-[140px] shrink-0 items-center justify-center bg-transparent px-2 transition-transform duration-200 hover:scale-105"
                  >
                    <BrandLogoMark brand={brand} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* SECTION 3: "تسوق حسب الطلب" (Slow-moving aesthetic studio category cards + arrows) */}
      <RevealSection>
        <HomeCategoryCarousel
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => openCategoryPage(catId)}
          onViewAll={() => openCategoryPage('all')}
        />
      </RevealSection>

      {/* SECTION 4: "منتجات جديدة" (Horizontal Cards Grid) */}
      <RevealSection>
        <main id="catalog" className="bg-white py-8 sm:py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <AnimatedSectionHeading title="منتجات جديدة" />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <AuraSelect
                  ariaLabel="ترتيب المنتجات"
                  placeholder="فرز حسب"
                  value={sortBy}
                  options={[
                    { value: 'featured', label: 'الأكثر طلباً' },
                    { value: 'price-asc', label: 'السعر: من الأقل' },
                    { value: 'price-desc', label: 'السعر: من الأعلى' },
                    { value: 'rating', label: 'الأعلى تقييماً' },
                  ]}
                  onChange={(val) =>
                    setSortBy(
                      val as 'featured' | 'price-asc' | 'price-desc' | 'rating'
                    )
                  }
                  className="w-40 sm:w-44"
                  buttonClassName="h-10"
                />

                <button
                  type="button"
                  onClick={() => openCategoryPage('all')}
                  aria-label="عرض كل المنتجات الجديدة"
                  className="nodsec-btn-primary group inline-flex h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white"
                >
                  <span>عرض الكل</span>
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                </button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#EAECF0] bg-[#F9FAFB] px-6 py-12 text-center">
                <h4 className="text-lg font-extrabold text-[#292933]">
                  لا توجد منتجات مطابقة للبحث الحالي
                </h4>
                <p className="mt-1.5 text-sm text-[#667085]">
                  يمكنك عرض جميع المنتجات أو رفع صورة الوصفة الطبية لطلب الصنف.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedBrand(null);
                  }}
                  className="nodsec-btn-primary mt-5 rounded-xl px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  عرض جميع المنتجات
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.slice(0, 6).map((product) => (
                  <ProductHorizontalCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    inWishlist={wishlistIds.includes(product.id)}
                    qtyInCart={getProductCartQty(product.id, 0)}
                    onOpenProduct={openProductPage}
                    onToggleWishlist={toggleWishlist}
                    onAddToCart={(p) => handleAddToCart(p, 0, 1)}
                    onUpdateQty={(id, d) => handleUpdateQty(id, 0, d)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </RevealSection>

      {/* SECTION 5: "منتجات مميزة" (Aura Vertical Carousel Cards with Loyalty Points & Arrows) */}
      <CategoryCarouselSection
        id="featured"
        title="منتجات مميزة"
        products={featuredProducts}
        currency={currency}
        wishlistIds={wishlistIds}
        getProductCartQty={getProductCartQty}
        onOpenProduct={openProductPage}
        onToggleWishlist={toggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 0, 1)}
        onUpdateQty={(id, d) => handleUpdateQty(id, 0, d)}
        surfaceClass="bg-[#FAFAFA]"
      />

      {/* SECTION 6: "أفضل مبيعات" (Aura Vertical Carousel Cards matching Screenshot) */}
      <CategoryCarouselSection
        id="bestselling"
        title="أفضل مبيعات"
        products={bestSellingProducts}
        currency={currency}
        wishlistIds={wishlistIds}
        getProductCartQty={getProductCartQty}
        onOpenProduct={openProductPage}
        onToggleWishlist={toggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 0, 1)}
        onUpdateQty={(id, d) => handleUpdateQty(id, 0, d)}
        surfaceClass="bg-white"
      />

      {/* SECTION 6B: Dedicated Category Carousels with "عرض المزيد" matching Aura Screenshot */}
      {(
        [
          {
            id: 'supplements',
            title: 'الفيتامينات والمكملات الغذائية',
            surface: 'bg-[#FAFAFA]',
          },
          {
            id: 'cosmetics',
            title: 'مستحضرات التجميل',
            surface: 'bg-white',
          },
          {
            id: 'skincare',
            title: 'العناية بالبشرة',
            surface: 'bg-[#FAFAFA]',
          },
          {
            id: 'medications',
            title: 'الأدوية والعلاجات',
            surface: 'bg-white',
          },
          {
            id: 'devices',
            title: 'الأجهزة والمستلزمات الطبية',
            surface: 'bg-[#FAFAFA]',
          },
          {
            id: 'baby',
            title: 'العناية بالأم والطفل',
            surface: 'bg-white',
          },
        ] as const
      ).map((catSec) => (
        <CategoryCarouselSection
          key={catSec.id}
          id={`section-${catSec.id}`}
          title={catSec.title}
          products={PHARMACY_PRODUCTS.filter((p) => p.category === catSec.id)}
          currency={currency}
          wishlistIds={wishlistIds}
          getProductCartQty={getProductCartQty}
          onOpenProduct={openProductPage}
          onToggleWishlist={toggleWishlist}
          onAddToCart={(p) => handleAddToCart(p, 0, 1)}
          onUpdateQty={(id, d) => handleUpdateQty(id, 0, d)}
          onViewMore={() => openCategoryPage(catSec.id)}
          surfaceClass={catSec.surface}
        />
      ))}

      {/* SECTION 7: Wide Promo Banner + Dual Promotional Banners (.aura-hov-scale-img) */}
      <RevealSection>
        <section className="bg-white py-6 space-y-5">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-5">
            {/* Banner 1: Wide Banner */}
            <button
              type="button"
              onClick={() => openCategoryPage('offers')}
              className="aura-hov-scale-img group relative block h-52 w-full overflow-hidden rounded-2xl border border-[#EAECF0] text-right shadow-sm transition-shadow duration-300 hover:shadow-xl sm:h-68"
            >
              {!promoImgFailed ? (
                <img
                  src="/store-assets/images/aura_promo_skincare_banner_1795999388198.jpg"
                  alt="عروض العناية بالبشرة ومستحضرات التجميل في نودسيك كلينك"
                  referrerPolicy="no-referrer"
                  onError={() => setPromoImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-l from-[#006464] to-[#6CBE45]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-l from-[#1B1B28]/88 via-[#1B1B28]/48 to-transparent flex flex-col justify-center p-6 sm:p-10 text-white">
                <span className="text-xs font-extrabold tracking-wide text-[#ACEC98]">
                  عروض نودسيك كلينك الخاصة
                </span>
                <h3 className="mt-2 max-w-md text-xl font-black leading-snug sm:text-3xl">
                  خصومات تصل إلى 20% على منتجات العناية بالبشرة والفيتامينات
                </h3>
                <span className="nodsec-btn-primary mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold text-white">
                  <span>تسوق العروض الخاصة</span>
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                </span>
              </div>
            </button>

            {/* Banner 2: Dual Side-by-Side Banners */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <button
                type="button"
                onClick={() => openCategoryPage('skincare')}
                className="aura-hov-scale-img group relative block h-48 overflow-hidden rounded-2xl border border-[#EAECF0] text-right shadow-sm transition-shadow duration-300 hover:shadow-xl sm:h-56"
              >
                {!dual1Failed ? (
                  <img
                    src="/store-assets/images/dual_banner_dermo_1796003038230.jpg"
                    alt="تشكيلة العناية بالبشرة الطبية"
                    referrerPolicy="no-referrer"
                    onError={() => setDual1Failed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-[#E9F5E3]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-l from-[#1B1B28]/85 via-[#1B1B28]/40 to-transparent flex flex-col justify-center p-6 text-white">
                  <span className="text-xs font-extrabold text-[#ACEC98]">
                    العناية الجلدية المعتمدة
                  </span>
                  <h4 className="mt-1.5 max-w-xs text-lg font-black leading-snug sm:text-xl">
                    سيروم ومرطبات البشرة من أبرز الماركات العالمية
                  </h4>
                  <span className="nodsec-btn-primary mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white">
                    <span>تصفح القسم</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => openCategoryPage('devices')}
                className="aura-hov-scale-img group relative block h-48 overflow-hidden rounded-2xl border border-[#EAECF0] text-right shadow-sm transition-shadow duration-300 hover:shadow-xl sm:h-56"
              >
                {!dual2Failed ? (
                  <img
                    src="/store-assets/images/dual_banner_devices_1796003039319.jpg"
                    alt="الأجهزة والمستلزمات الطبية المنزلية"
                    referrerPolicy="no-referrer"
                    onError={() => setDual2Failed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-[#006464]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-l from-[#006464]/88 via-[#006464]/45 to-transparent flex flex-col justify-center p-6 text-white">
                  <span className="text-xs font-extrabold text-[#ACEC98]">
                    أجهزة الفحص المنزلي
                  </span>
                  <h4 className="mt-1.5 max-w-xs text-lg font-black leading-snug sm:text-xl">
                    أجهزة قياس الضغط والسكر بضمان سنتين
                  </h4>
                  <span className="nodsec-btn-primary mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white">
                    <span>عرض الأجهزة الطبية</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* SECTION 8: "اخر المقالات الصحية" */}
      <RevealSection>
        <section id="articles" className="bg-[#FAFAFA] py-12 sm:py-16 border-t border-[#F2F4F7]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <AnimatedSectionHeading
              title="اخر المقالات الصحية"
              subtitle="اخر مقالات هذا الاسبوع"
              className="mb-8"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HEALTH_ARTICLES.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAECF0] bg-white p-5 text-right shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6CBE45] hover:shadow-xl"
                >
                  <div className="w-full">
                    <div className="overflow-hidden rounded-xl bg-white">
                      <img
                        src={article.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h4 className="mt-4 text-lg font-extrabold leading-snug text-[#292933] transition-colors group-hover:text-[#006464]">
                      {article.title}
                    </h4>

                    <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#667085]">
                      <Calendar className="h-4 w-4 text-[#6CBE45]" />
                      <span className="font-tabular">{article.date}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#475467] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#006464] transition-colors group-hover:text-[#6CBE45]">
                    <span>اقرأ المقال</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>
        </>
      )}
      </div>

      {/* SECTION 10: Complete E-Commerce Pharmacy Footer (#292933) */}
      <StoreFooter
        onSelectCategory={(cat) => openCategoryPage(cat)}
        onOpenPrescription={openPrescriptionPage}
        onOpenConsultation={openConsultationPage}
        onOpenTracking={() => {
          setTrackingOrderNum(orders[0]?.orderNumber);
          setIsTrackingOpen(true);
        }}
      />

      {/* Mobile Bottom Nav fixed across all mobile screen sizes */}
      <MobileBottomNav
        cartCount={cartCount}
        unreadNotifs={unreadNotifs}
        activeView={viewMode}
        isCartOpen={isCartOpen}
        isNotifsOpen={isNotifsOpen}
        isAccountOpen={isAccountOpen}
        onGoHome={() => goHome()}
        onOpenAllCategories={openAllCategoriesPage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNotifications={() => setIsNotifsOpen(true)}
        onOpenAccount={handleOpenAccount}
      />

      {/* Standalone Floating Call & WhatsApp Contact Button on Left Above Bottom Nav */}
      <FloatingContactButton />

      {/* Floating Green Scroll-to-Top Button on Right */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى الأعلى"
          className="nodsec-btn-primary nodsec-dropdown-in fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-3.5 z-40 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg transition-all sm:right-4 lg:bottom-6 lg:right-5"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Cart Feedback Toast */}
      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(8.75rem+env(safe-area-inset-bottom))] left-3.5 z-40 flex items-center gap-3 rounded-xl bg-[#292933] px-4 py-3 text-xs font-semibold text-white shadow-xl sm:left-4 lg:bottom-22 lg:left-6"
        >
          <Check className="h-4 w-4 text-[#6CBE45] shrink-0" />
          <span>تمت إضافة «{addedToast}» إلى سلة التسوق</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="font-bold text-[#6CBE45] underline underline-offset-4 hover:text-white whitespace-nowrap"
          >
            عرض السلة
          </button>
        </div>
      )}

      {/* Barcode Quick-Lookup Modal */}
      {isBarcodeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292933]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="البحث السريع بالباركود"
          onClick={() => setIsBarcodeOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAECF0] pb-4">
              <div className="flex items-center gap-2 text-[#006464]">
                <ScanBarcode className="h-5 w-5 text-[#6CBE45]" />
                <h3 className="text-base font-bold text-[#292933]">
                  البحث السريع بالباركود
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBarcodeOpen(false)}
                aria-label="إغلاق"
                className="rounded-md p-1.5 text-[#667085] hover:bg-[#F2F4F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleBarcodeSearch(barcodeInput);
              }}
              className="mt-4 space-y-3"
            >
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="أدخل رقم باركود المنتج (مثال: 6291001001)"
                className="font-tabular h-11 w-full rounded-lg border border-[#D0D5DD] px-3.5 text-sm focus:border-[#6CBE45] focus:outline-none"
              />
              {barcodeError && (
                <p className="text-xs font-semibold text-[#B42318]">
                  {barcodeError}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 text-[11px] text-[#667085]">
                <span>أكواد سريعة للتجربة:</span>
                {PHARMACY_PRODUCTS.slice(0, 3).map((p) => (
                  <button
                    key={p.barcode}
                    type="button"
                    onClick={() => handleBarcodeSearch(p.barcode)}
                    className="font-tabular rounded bg-[#F2F4F7] px-2 py-0.5 font-bold text-[#006464] hover:bg-[#6CBE45] hover:text-white"
                  >
                    {p.barcode}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="w-full min-h-[42px] rounded-md bg-[#6CBE45] text-sm font-bold text-white hover:bg-[#039D55]"
              >
                عرض المنتج
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Health Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292933]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EAECF0] pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#667085]">
                  <span className="font-tabular">{activeArticle.date}</span>
                  <span>·</span>
                  <span>وقت القراءة: {activeArticle.readTime}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-[#292933]">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="إغلاق المقال"
                className="rounded-md border border-[#EAECF0] p-2 text-[#292933] hover:bg-[#F2F4F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#EAECF0]">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover"
              />
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#475467]">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-[#EAECF0] pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-md bg-[#6CBE45] px-5 py-2 text-xs font-bold text-white hover:bg-[#039D55]"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Categories Side Drawer */}
      <CategoriesSidebar
        isOpen={isCategoriesOpen}
        customer={customer}
        onClose={() => setIsCategoriesOpen(false)}
        onSelectCategory={(cat) => openCategoryPage(cat)}
        onOpenAccount={handleOpenAccount}
        onOpenTracking={() => {
          setTrackingOrderNum(orders[0]?.orderNumber);
          setIsTrackingOpen(true);
        }}
        onOpenWishlist={handleOpenWishlistDrawer}
        onOpenPrescription={openPrescriptionPage}
        onOpenConsultation={openConsultationPage}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistIds={wishlistIds}
        currency={currency}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveWishlist={toggleWishlist}
        onMoveToCart={(p) => handleAddToCart(p, 0, 1)}
        onOpenProduct={openProductPage}
      />

      {/* Customer Account Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        customer={customer}
        orders={orders}
        currency={currency}
        onClose={() => setIsAccountOpen(false)}
        onSaveProfile={(prof) => setCustomer(prof)}
        onLogout={() => {
          setCustomer({
            name: '',
            phone: '',
            city: 'صنعاء - حدة',
            address: '',
            loggedIn: false,
          });
          setIsAccountOpen(false);
        }}
        onTrackOrder={(num) => {
          setTrackingOrderNum(num);
          setIsTrackingOpen(true);
        }}
        onReorder={handleReorder}
      />

      {/* Order Tracking Modal */}
      <OrderTrackingModal
        key={trackingOrderNum ?? 'track'}
        isOpen={isTrackingOpen}
        initialOrderNumber={trackingOrderNum}
        orders={orders}
        currency={currency}
        onClose={() => setIsTrackingOpen(false)}
      />

      {/* Notifications Modal */}
      <NotificationsModal
        isOpen={isNotifsOpen}
        notifications={notifications}
        onClose={() => setIsNotifsOpen(false)}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        currency={currency}
        customer={customer}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onOrderPlaced={handleOrderPlaced}
        onOpenProduct={openProductPage}
      />
    </div>
  );
}
