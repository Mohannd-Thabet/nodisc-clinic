import { useState } from 'react';
import {
  X,
  ChevronDown,
  User,
  PackageSearch,
  Heart,
  FileUp,
  Stethoscope,
  Pill,
  Sparkles,
  Activity,
  HeartPulse,
  Baby,
  Tag,
} from 'lucide-react';
import {
  CATEGORIES,
  type CategoryId,
  type CustomerProfile,
} from '../data/pharmacyData';

interface CategoriesSidebarProps {
  isOpen: boolean;
  customer: CustomerProfile;
  onClose: () => void;
  onSelectCategory: (catId: CategoryId) => void;
  onOpenAccount: () => void;
  onOpenTracking: () => void;
  onOpenWishlist: () => void;
  onOpenPrescription: () => void;
  onOpenConsultation: () => void;
}

const CAT_ICONS: Record<CategoryId, typeof Pill> = {
  all: HeartPulse,
  medications: Pill,
  supplements: HeartPulse,
  cosmetics: Sparkles,
  skincare: Sparkles,
  devices: Activity,
  baby: Baby,
  offers: Tag,
};

export function CategoriesSidebar({
  isOpen,
  customer,
  onClose,
  onSelectCategory,
  onOpenAccount,
  onOpenTracking,
  onOpenWishlist,
  onOpenPrescription,
  onOpenConsultation,
}: CategoriesSidebarProps) {
  const [expandedId, setExpandedId] = useState<CategoryId | null>('medications');

  if (!isOpen) return null;

  const chooseCategory = (id: CategoryId) => {
    onSelectCategory(id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#292933]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="قائمة الفئات الجانبية"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-80 max-w-[85vw] flex-col bg-[#F7F8FA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top User Info Header matching Aura aiz-top-menu-sidebar */}
        <div className="flex items-center justify-between border-b border-[#EAECF0] bg-[#006464] px-5 py-4 text-white">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="flex items-center gap-3 text-right"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">
              <User className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-sm font-bold">
                {customer.loggedIn ? customer.name : 'مرحباً بك في نودسيك كلينك'}
              </span>
              <span className="block text-xs text-[#ACEC98]">
                {customer.loggedIn ? 'عرض الحساب والطلبات' : 'تسجيل الدخول / حسابي'}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Categories & Subcategories */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <p className="aura-section-title mb-4 inline-block pb-2 text-xs font-extrabold text-[#292933]">
            الفئات والأقسام الطبية
          </p>

          <ul className="space-y-2">
            {CATEGORIES.map((cat) => {
              const Icon = CAT_ICONS[cat.id];
              const isExpanded = expandedId === cat.id;
              return (
                <li
                  key={cat.id}
                  className="aura-card-box overflow-hidden border border-[#EAECF0] bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => chooseCategory(cat.id)}
                      className="flex flex-1 items-center gap-2.5 p-2.5 text-right text-sm font-bold text-[#292933] hover:text-[#6CBE45]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F5E3] text-[#6CBE45]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{cat.label}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`توسيع ${cat.label}`}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : cat.id)
                      }
                      className="px-3 py-2.5 text-[#667085] hover:text-[#006464]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[#F2F4F7] bg-[#F9FAFB] px-3 py-2.5 space-y-1">
                      {cat.subcategories.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => chooseCategory(cat.id)}
                          className="block w-full rounded-md px-2 py-1.5 text-right text-xs font-semibold text-[#475467] transition-colors hover:bg-white hover:text-[#6CBE45]"
                        >
                          · {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Quick Actions & Dedicated Clinical Service Pages */}
          <div className="mt-6 border-t border-[#EAECF0] pt-4 space-y-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPrescription();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl border border-[#6CBE45] bg-white p-2.5 text-right text-xs font-bold text-[#6CBE45] shadow-sm transition-colors hover:bg-[#6CBE45] hover:text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F5E3] text-[#6CBE45]">
                <FileUp className="h-4 w-4" />
              </span>
              <span>إدخال الوصفة الطبية</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl border border-[#006464] bg-white p-2.5 text-right text-xs font-bold text-[#006464] shadow-sm transition-colors hover:bg-[#006464] hover:text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#006464]/10 text-[#006464]">
                <Stethoscope className="h-4 w-4" />
              </span>
              <span>طلب استشارة صيدلي</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTracking();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white p-2.5 text-right text-xs font-bold text-[#292933] shadow-sm transition-colors hover:border-[#6CBE45]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F9FAFB] text-[#006464]">
                <PackageSearch className="h-4 w-4" />
              </span>
              <span>تتبع الطلب</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenWishlist();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl border border-[#EAECF0] bg-white p-2.5 text-right text-xs font-bold text-[#292933] shadow-sm transition-colors hover:border-[#6CBE45]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F9FAFB] text-[#6CBE45]">
                <Heart className="h-4 w-4" />
              </span>
              <span>قائمة المفضلة</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
