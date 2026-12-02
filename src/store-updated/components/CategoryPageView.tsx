import { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import {
  CATEGORIES,
  type CategoryId,
  type CurrencyCode,
  type PharmacyProduct,
} from '../data/pharmacyData';
import { ProductCarouselCard } from './ProductCarouselCard';
import { AuraSelect, type AuraSelectOption } from './AuraSelect';
import { OffersCategorySlider } from './OffersCategorySlider';

type ProductCategoryId = Exclude<CategoryId, 'all' | 'offers'>;

interface CategoryPageViewProps {
  selectedCategory: CategoryId;
  selectedBrand: string | null;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
  products: PharmacyProduct[];
  currency: CurrencyCode;
  wishlistIds: string[];
  getProductCartQty: (productId: string, variantIndex?: number) => number;
  onGoHome: () => void;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectBrand: (brand: string | null) => void;
  onChangeSort: (sort: 'featured' | 'price-asc' | 'price-desc' | 'rating') => void;
  onClearSearch: () => void;
  onOpenProduct: (product: PharmacyProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: PharmacyProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
}

const ITEMS_PER_PAGE = 6;

export function CategoryPageView({
  selectedCategory,
  selectedBrand,
  searchQuery,
  sortBy,
  products,
  currency,
  wishlistIds,
  getProductCartQty,
  onGoHome,
  onSelectCategory,
  onSelectBrand,
  onChangeSort,
  onClearSearch,
  onOpenProduct,
  onToggleWishlist,
  onAddToCart,
  onUpdateQty,
}: CategoryPageViewProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [showExtraFilters, setShowExtraFilters] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [selectedOfferCategory, setSelectedOfferCategory] =
    useState<ProductCategoryId | null>(null);

  const [prevCategory, setPrevCategory] = useState(selectedCategory);
  const [prevBrand, setPrevBrand] = useState(selectedBrand);
  const [prevQuery, setPrevQuery] = useState(searchQuery);
  const [prevSort, setPrevSort] = useState(sortBy);

  if (
    selectedCategory !== prevCategory ||
    selectedBrand !== prevBrand ||
    searchQuery !== prevQuery ||
    sortBy !== prevSort
  ) {
    setPrevCategory(selectedCategory);
    setPrevBrand(selectedBrand);
    setPrevQuery(searchQuery);
    setPrevSort(sortBy);
    if (selectedCategory !== prevCategory) {
      setSelectedOfferCategory(null);
    }
    setCurrentPage(1);
  }

  const categoryObj = CATEGORIES.find((c) => c.id === selectedCategory);
  const categoryTitle = categoryObj ? categoryObj.label : 'جميع المنتجات';
  const isOffersPage = selectedCategory === 'offers';

  const allOffersStats = useMemo(() => {
    const offerItems = products.filter((p) => p.isSpecialOffer);
    const maxPercent = offerItems.reduce(
      (max, p) => Math.max(max, p.discountPercent ?? 10),
      15
    );
    return {
      count: offerItems.length,
      maxPercent,
    };
  }, [products]);

  const categoryBaseProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedCategory === 'offers') {
        if (!product.isSpecialOffer) return false;
        if (selectedOfferCategory && product.category !== selectedOfferCategory) {
          return false;
        }
        return true;
      }
      if (
        selectedCategory !== 'all' &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedOfferCategory]);

  const brandOptions: AuraSelectOption[] = useMemo(() => {
    const counts = new Map<string, number>();
    categoryBaseProducts.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1);
    });
    const list: AuraSelectOption[] = [
      {
        value: '',
        label: 'جميع العلامات التجارية',
        badge: `${categoryBaseProducts.length}`,
      },
    ];
    counts.forEach((count, brand) => {
      list.push({ value: brand, label: brand, badge: `${count}` });
    });
    return list;
  }, [categoryBaseProducts]);

  const sortOptions: AuraSelectOption[] = [
    { value: 'featured', label: 'الأكثر طلباً' },
    { value: 'price-asc', label: 'السعر: من الأقل إلى الأعلى' },
    { value: 'price-desc', label: 'السعر: من الأعلى إلى الأقل' },
    { value: 'rating', label: 'الأعلى تقييماً' },
  ];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = categoryBaseProducts.filter((product) => {
      if (
        selectedBrand &&
        !product.brand.toLowerCase().includes(selectedBrand.toLowerCase())
      ) {
        return false;
      }
      if (onlyInStock && !product.inStock) return false;
      if (onlyOffers && !product.isSpecialOffer) return false;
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
  }, [
    categoryBaseProducts,
    selectedBrand,
    onlyInStock,
    onlyOffers,
    searchQuery,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-[70vh] bg-[#F7F8FA] py-5 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb matching Aura Category Screenshot */}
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
            onClick={() => {
              onSelectCategory('all');
              onSelectBrand(null);
            }}
            className="transition-colors hover:text-[#6CBE45]"
          >
            جميع الفئات
          </button>
          {selectedCategory !== 'all' && (
            <>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#292933]">
                "{categoryTitle}"
              </span>
            </>
          )}
        </nav>

        {/* Nodsec Offers Page Showcase & Slow-Scrolling Category Slider */}
        {isOffersPage && (
          <>
            <section className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-l from-[#006464] via-[#015555] to-[#039D55] px-5 py-6 sm:px-8 sm:py-8 text-white shadow-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-[#ACEC98]/15 blur-2xl"
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold text-[#ACEC98]">
                    نودسيك كلينك · عروض موسمية معتمدة
                  </p>
                  <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold leading-tight [text-wrap:balance]">
                    العروض الخاصة والتخفيضات الدوائية والتجميلية
                  </h1>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/90">
                    منتجات أصلية مضمونة بتخفيضات حقيقية تصل إلى{' '}
                    <span className="font-tabular font-extrabold text-[#ACEC98]">
                      {allOffersStats.maxPercent}%
                    </span>{' '}
                    مع حفظ مبرد وتوصيل مجاني للطلبات فوق{' '}
                    <span className="font-tabular font-bold">15,000</span> ر.ي.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 shrink-0 border-t border-white/15 pt-4 lg:border-t-0 lg:border-r lg:pr-6 lg:pt-0">
                  <div>
                    <span className="font-tabular block text-xl sm:text-2xl font-extrabold text-white">
                      {allOffersStats.count}
                    </span>
                    <span className="block text-[11px] font-medium text-white/80">
                      منتجاً مخفضاً
                    </span>
                  </div>
                  <div>
                    <span className="font-tabular block text-xl sm:text-2xl font-extrabold text-[#ACEC98]">
                      {allOffersStats.maxPercent}%
                    </span>
                    <span className="block text-[11px] font-medium text-white/80">
                      أعلى خصم
                    </span>
                  </div>
                  <div>
                    <span className="font-tabular block text-xl sm:text-2xl font-extrabold text-white">
                      100%
                    </span>
                    <span className="block text-[11px] font-medium text-white/80">
                      أصلية ومضمونة
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-3 text-[11px] sm:text-xs font-medium text-white/85">
                <span>مراجعة صيدلانية متخصصة</span>
                <span aria-hidden="true">·</span>
                <span>تاريخ صلاحية حديث ومضمون</span>
                <span aria-hidden="true">·</span>
                <span>دفع إلكتروني أو عند الاستلام</span>
              </div>
            </section>

            <OffersCategorySlider
              products={products}
              selectedOfferCategory={selectedOfferCategory}
              onSelectOfferCategory={(cat) => {
                setSelectedOfferCategory(cat);
                setCurrentPage(1);
              }}
            />
          </>
        )}

        {/* Category Title + Funnel Icon Row */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-2.5">
            {isOffersPage ? (
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#292933]">
                {selectedOfferCategory
                  ? `عروض ${
                      CATEGORIES.find((c) => c.id === selectedOfferCategory)
                        ?.label ?? categoryTitle
                    }`
                  : 'جميع المنتجات المخفضة'}
              </h2>
            ) : (
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#292933]">
                {categoryTitle}
              </h1>
            )}
            <span className="font-tabular text-xs font-bold text-[#667085]">
              ({filteredProducts.length} منتج)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowExtraFilters((v) => !v)}
            aria-label="تصفية المنتجات"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
              showExtraFilters || onlyInStock || onlyOffers
                ? 'border-[#6CBE45] bg-[#6CBE45]/10 text-[#006464]'
                : 'border-transparent text-[#292933] hover:bg-white'
            }`}
          >
            <Filter className="h-5 w-5" />
          </button>
        </div>

        {/* 2-Column Aura Filter Dropdowns ("العلامات التجارية" & "فرز حسب") */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <AuraSelect
            ariaLabel="العلامات التجارية"
            placeholder="العلامات التجارية"
            value={selectedBrand ?? ''}
            options={brandOptions}
            onChange={(val) => onSelectBrand(val || null)}
            buttonClassName="rounded border-[#D0D5DD]"
          />

          <AuraSelect
            ariaLabel="فرز حسب"
            placeholder="فرز حسب"
            value={sortBy}
            options={sortOptions}
            onChange={(val) =>
              onChangeSort(
                val as 'featured' | 'price-asc' | 'price-desc' | 'rating'
              )
            }
            buttonClassName="rounded border-[#D0D5DD]"
          />
        </div>

        {/* Aura Filter Panel toggled by Funnel Icon */}
        {(showExtraFilters || searchQuery.trim() !== '') && (
          <div className="mt-3 rounded-xl border border-[#EAECF0] bg-white p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnlyInStock((v) => !v);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  onlyInStock
                    ? 'border-[#6CBE45] bg-[#E9F5E3] text-[#006464]'
                    : 'border-[#EAECF0] bg-[#F9FAFB] text-[#292933] hover:border-[#6CBE45]'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                    onlyInStock
                      ? 'bg-[#6CBE45] text-white'
                      : 'border border-[#D0D5DD] bg-white'
                  }`}
                >
                  {onlyInStock && <Check className="h-2.5 w-2.5" />}
                </span>
                <span>المتوفر فقط</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOnlyOffers((v) => !v);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  onlyOffers
                    ? 'border-[#6CBE45] bg-[#E9F5E3] text-[#006464]'
                    : 'border-[#EAECF0] bg-[#F9FAFB] text-[#292933] hover:border-[#6CBE45]'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                    onlyOffers
                      ? 'bg-[#6CBE45] text-white'
                      : 'border border-[#D0D5DD] bg-white'
                  }`}
                >
                  {onlyOffers && <Check className="h-2.5 w-2.5" />}
                </span>
                <span>العروض المخفضة</span>
              </button>

              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#006464] px-3 py-1.5 text-xs font-bold text-white"
                >
                  <span>بحث: {searchQuery}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {(onlyInStock || onlyOffers || selectedBrand || selectedOfferCategory) && (
                <button
                  type="button"
                  onClick={() => {
                    setOnlyInStock(false);
                    setOnlyOffers(false);
                    setSelectedOfferCategory(null);
                    onSelectBrand(null);
                    onChangeSort('featured');
                  }}
                  className="mr-auto text-xs font-extrabold text-[#6CBE45] hover:underline"
                >
                  إعادة ضبط
                </button>
              )}
            </div>

            {showExtraFilters && (
              <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F2F4F7] pt-3">
                <span className="ml-1 text-[11px] font-bold text-[#667085]">
                  الأقسام:
                </span>
                {CATEGORIES.map((cat) => {
                  const isActiveCat = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        isActiveCat
                          ? 'border-[#6CBE45] bg-[#6CBE45] text-white'
                          : 'border-[#EAECF0] bg-[#F9FAFB] text-[#475467] hover:border-[#6CBE45] hover:text-[#292933]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 2-Column Mobile / 3-4 Column Desktop Product Cards Grid */}
        {pageItems.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#EAECF0] bg-white px-6 py-14 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[#292933]">
              لا توجد منتجات مطابقة في هذا القسم حالياً
            </h2>
            <p className="mt-1.5 text-sm text-[#667085]">
              جرب مسح الفلاتر أو استعراض جميع منتجات نودسيك كلينك.
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyInStock(false);
                setOnlyOffers(false);
                setSelectedOfferCategory(null);
                onSelectBrand(null);
                onClearSearch();
                if (!isOffersPage) {
                  onSelectCategory('all');
                }
              }}
              className="mt-5 rounded-md bg-[#6CBE45] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#039D55]"
            >
              {isOffersPage ? 'عرض جميع العروض' : 'عرض جميع المنتجات'}
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {pageItems.map((product) => (
              <ProductCarouselCard
                key={product.id}
                product={product}
                currency={currency}
                inWishlist={wishlistIds.includes(product.id)}
                qtyInCart={getProductCartQty(product.id, 0)}
                fullWidth
                onOpenProduct={onOpenProduct}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
        )}

        {/* Aura Square Numbered Pagination Row (matching Screenshot_20261201-205443) */}
        <nav
          aria-label="تصفح صفحات القسم"
          className="mt-8 flex flex-wrap items-center justify-center gap-1.5 pb-4"
        >
          <button
            type="button"
            onClick={() => changePage(safePage - 1)}
            disabled={safePage === 1}
            aria-label="الصفحة السابقة"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[3px] border border-[#EAECF0] bg-white text-[#475467] transition-colors hover:border-[#6CBE45] hover:text-[#6CBE45] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const isActive = page === safePage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => changePage(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-tabular flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[3px] border text-xs sm:text-sm font-bold transition-colors ${
                  isActive
                    ? 'border-[#6CBE45] bg-[#6CBE45] text-white shadow-sm'
                    : 'border-[#EAECF0] bg-white text-[#475467] hover:border-[#6CBE45] hover:text-[#6CBE45]'
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => changePage(safePage + 1)}
            disabled={safePage === totalPages}
            aria-label="الصفحة التالية"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[3px] border border-[#EAECF0] bg-white text-[#475467] transition-colors hover:border-[#6CBE45] hover:text-[#6CBE45] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </main>
  );
}
