import { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  ChevronDown,
  ScanBarcode,
  Menu,
  User,
  PackageSearch,
  Pill,
  Sparkles,
  Activity,
  Baby,
  Tag,
  HeartPulse,
} from 'lucide-react';
import {
  CATEGORIES,
  type CategoryId,
  type CurrencyCode,
  type CustomerProfile,
} from '../data/pharmacyData';
import type { AppViewMode } from './MobileBottomNav';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  currency: CurrencyCode;
  customer: CustomerProfile;
  searchQuery: string;
  activeView: AppViewMode;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectCategory: (id: CategoryId) => void;
  onOpenAllCategories?: () => void;
  onChangeCurrency: (c: CurrencyCode) => void;
  onOpenCategoriesSidebar: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenTracking: () => void;
  onOpenPrescription: () => void;
  onOpenConsultation: () => void;
  onBarcodeLookup: () => void;
}

const CATEGORY_ICONS: Record<CategoryId, typeof Pill> = {
  all: HeartPulse,
  medications: Pill,
  supplements: HeartPulse,
  cosmetics: Sparkles,
  skincare: Sparkles,
  devices: Activity,
  baby: Baby,
  offers: Tag,
};

export function Navbar({
  cartCount,
  wishlistCount,
  currency,
  customer,
  searchQuery,
  activeView,
  onSearchChange,
  onSearchSubmit,
  onGoHome,
  onNavigateSection,
  onSelectCategory,
  onOpenAllCategories,
  onChangeCurrency,
  onOpenCategoriesSidebar,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenTracking,
  onOpenPrescription,
  onOpenConsultation,
  onBarcodeLookup,
}: NavbarProps) {
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Row 1: White Logo + Search + Currency / Wishlist / Cart / Account */}
      <div className="border-b border-[#EAECF0]">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Right (RTL): Hamburger + Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCategoriesSidebar}
              aria-label="قائمة الفئات"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#667085] hover:bg-[#F2F4F7] lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-right"
            >
              <img
                src="/assets/aistudio/file_00000000635c8211a409b399c126ff23_392bc3ef.png"
                alt="شعار متجر نوديسك"
                referrerPolicy="no-referrer"
                className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl object-contain"
              />
              <div className="leading-tight">
                <span className="block text-base sm:text-lg font-extrabold tracking-tight text-[#292933]">
                  متجر نوديسك
                </span>
                <span className="block text-[10px] font-extrabold tracking-wider text-[#6CBE45]">
                  NODISC STORE
                </span>
              </div>
            </button>
          </div>

          {/* Center Search Bar (Desktop) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
            className="hidden flex-1 max-w-xl lg:flex items-center"
          >
            <div className="flex h-11 w-full items-center overflow-hidden rounded-xl border border-[#D0D5DD] bg-[#FAFAFA] shadow-xs transition-all focus-within:border-[#6CBE45] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(108,190,69,0.14)]">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="انا اتسوق لأجل..."
                aria-label="ابحث في متجر نوديسك"
                className="h-full flex-1 bg-transparent px-4 text-sm font-medium text-[#292933] placeholder:text-[#98A2B3] focus:outline-none"
              />
              <button
                type="button"
                onClick={onBarcodeLookup}
                title="البحث بالباركود"
                aria-label="البحث بالباركود"
                className="flex h-full items-center justify-center border-r border-[#EAECF0] px-3 text-[#475467] transition-colors hover:bg-[#F2F4F7] hover:text-[#006464] active:scale-95"
              >
                <ScanBarcode className="h-5 w-5" />
              </button>
              <button
                type="submit"
                aria-label="بحث"
                className="nodsec-btn-primary flex h-full items-center justify-center px-4.5 text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Left Controls (matching screenshot's exact icons & green circular badges) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Back to Clinic Button */}
            <a
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#006464]/30 bg-[#006464]/10 px-2.5 sm:px-3 text-xs font-extrabold text-[#006464] transition-all hover:bg-[#006464] hover:text-white active:scale-95"
              title="العودة للعيادة"
            >
              <span>العودة للعيادة</span>
            </a>

            {/* Mobile search toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="بحث"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#292933] hover:bg-[#F2F4F7] lg:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Currency Switcher */}
            <button
              type="button"
              onClick={() =>
                onChangeCurrency(currency === 'YER' ? 'SAR' : 'YER')
              }
              title="تبديل العملة"
              className="inline-flex h-9 items-center rounded-lg border border-[#D0D5DD] bg-[#F9FAFB] px-3 text-xs font-extrabold text-[#292933] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#6CBE45] hover:bg-white active:scale-95"
            >
              {currency === 'YER' ? 'YR' : 'ر.س'}
            </button>

            {/* Wishlist Heart with Green Corner Badge */}
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="قائمة الرغبات"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-[#292933] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#6CBE45] hover:text-[#006464] active:scale-95"
            >
              <Heart className="h-4 w-4" />
              <span className="font-tabular absolute -top-1.5 -left-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6CBE45] px-1 text-[10px] font-bold text-white shadow-xs">
                {wishlistCount}
              </span>
            </button>

            {/* Shopping Cart Icon with Green Corner Badge */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="عربة التسوق"
              className="relative inline-flex h-9 items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-3 text-[#292933] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#6CBE45] hover:text-[#006464] active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden md:inline text-xs font-bold">
                عربة التسوق
              </span>
              <span
                className={`font-tabular absolute -top-1.5 -left-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6CBE45] px-1 text-[10px] font-bold text-white shadow-xs md:static md:h-5 md:min-w-5 ${
                  cartCount > 0 ? 'nodsec-badge-pop' : ''
                }`}
              >
                {cartCount}
              </span>
            </button>

            {/* Desktop Account Button */}
            <button
              type="button"
              onClick={onOpenAccount}
              className="nodsec-btn-teal hidden lg:inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold text-white whitespace-nowrap"
            >
              <User className="h-3.5 w-3.5" />
              <span>{customer.loggedIn ? customer.name.split(' ')[0] : 'حسابي'}</span>
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="border-t border-[#EAECF0] bg-[#F9FAFB] px-4 py-2.5 lg:hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMobileSearchOpen(false);
                onSearchSubmit();
              }}
              className="flex h-10 items-center overflow-hidden rounded-lg border border-[#D0D5DD] bg-white"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="انا اتسوق لأجل..."
                className="h-full flex-1 px-3 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(false);
                  onBarcodeLookup();
                }}
                aria-label="الباركود"
                className="flex h-full items-center border-r border-[#EAECF0] px-2.5 text-[#475467]"
              >
                <ScanBarcode className="h-4 w-4" />
              </button>
              <button
                type="submit"
                className="flex h-full items-center bg-[#6CBE45] px-3.5 text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Row 2: Aura Deep Teal Navigation Bar (#006464) */}
      <div className="hidden lg:block bg-[#006464] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div
              className="relative shrink-0"
              onMouseEnter={() => setCatMenuOpen(true)}
              onMouseLeave={() => setCatMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCatMenuOpen((v) => !v)}
                className="flex h-11 items-center gap-2 bg-[#6CBE45] px-5 text-sm font-extrabold text-white transition-all hover:bg-[#039D55] whitespace-nowrap"
              >
                <span>الفئات</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    catMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {catMenuOpen && (
                <div className="nodsec-dropdown-in absolute right-0 top-full z-50 w-76 rounded-b-xl border border-[#EAECF0] bg-white p-2 text-[#292933] shadow-xl space-y-1">
                  {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat.id);
                          setCatMenuOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg border border-transparent px-3 py-2 text-right text-sm font-bold transition-colors hover:border-[#EAECF0] hover:bg-[#F9FAFB] hover:text-[#006464]"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E9F5E3] text-[#6CBE45]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{cat.label}</span>
                        </span>
                        <span className="text-[11px] font-medium text-[#667085]">
                          {cat.subcategories[0]}
                        </span>
                      </button>
                    );
                  })}
                  {onOpenAllCategories && (
                    <button
                      type="button"
                      onClick={() => {
                        onOpenAllCategories();
                        setCatMenuOpen(false);
                      }}
                      className="mt-1 flex w-full items-center justify-center rounded-lg bg-[#E9F5E3] px-3 py-2 text-xs font-extrabold text-[#006464] hover:bg-[#6CBE45] hover:text-white"
                    >
                      عرض صفحة جميع الفئات
                    </button>
                  )}
                </div>
              )}
            </div>

            <nav
              aria-label="روابط المتجر"
              className="flex items-center gap-2 text-sm font-semibold"
            >
              <button
                type="button"
                onClick={onGoHome}
                className={`px-3 py-2.5 transition-colors whitespace-nowrap ${
                  activeView === 'home'
                    ? 'text-[#6CBE45]'
                    : 'text-white hover:text-[#6CBE45]'
                }`}
              >
                الصفحة الرئيسية
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('featured')}
                className="px-3 py-2.5 text-white transition-colors hover:text-[#6CBE45] whitespace-nowrap"
              >
                منتجات مميزة
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('bestselling')}
                className="px-3 py-2.5 text-white transition-colors hover:text-[#6CBE45] whitespace-nowrap"
              >
                أفضل مبيعات
              </button>
              <button
                type="button"
                onClick={onOpenPrescription}
                className={`px-3 py-2.5 transition-colors whitespace-nowrap ${
                  activeView === 'prescription'
                    ? 'text-[#6CBE45]'
                    : 'text-white hover:text-[#6CBE45]'
                }`}
              >
                إدخال الوصفة الطبية
              </button>
              <button
                type="button"
                onClick={onOpenConsultation}
                className={`px-3 py-2.5 transition-colors whitespace-nowrap ${
                  activeView === 'consultation'
                    ? 'text-[#6CBE45]'
                    : 'text-white hover:text-[#6CBE45]'
                }`}
              >
                طلب استشارة صيدلي
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('articles')}
                className="px-3 py-2.5 text-white transition-colors hover:text-[#6CBE45] whitespace-nowrap"
              >
                المقالات الصحية
              </button>
            </nav>
          </div>

          <button
            type="button"
            onClick={onOpenTracking}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ACEC98] transition-colors hover:text-white whitespace-nowrap"
          >
            <PackageSearch className="h-4 w-4" />
            <span>تتبع الطلب</span>
          </button>
        </div>
      </div>
    </header>
  );
}
