import {
  Home,
  LayoutGrid,
  ShoppingCart,
  Bell,
  User,
} from 'lucide-react';

export type AppViewMode =
  | 'home'
  | 'category'
  | 'all-categories'
  | 'product'
  | 'prescription'
  | 'consultation'
  | 'login'
  | 'register';

interface MobileBottomNavProps {
  cartCount: number;
  unreadNotifs: number;
  activeView: AppViewMode;
  isCartOpen?: boolean;
  isNotifsOpen?: boolean;
  isAccountOpen?: boolean;
  onGoHome: () => void;
  onOpenAllCategories: () => void;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onOpenAccount: () => void;
}

export function MobileBottomNav({
  cartCount,
  unreadNotifs,
  activeView,
  isCartOpen = false,
  isNotifsOpen = false,
  isAccountOpen = false,
  onGoHome,
  onOpenAllCategories,
  onOpenCart,
  onOpenNotifications,
  onOpenAccount,
}: MobileBottomNavProps) {
  const activeKey = isCartOpen
    ? 'cart'
    : isNotifsOpen
    ? 'notifs'
    : isAccountOpen || activeView === 'login' || activeView === 'register'
    ? 'account'
    : activeView === 'all-categories' || activeView === 'category'
    ? 'cats'
    : 'home';

  const navItems = [
    {
      key: 'home' as const,
      label: 'الرئيسية',
      icon: Home,
      badge: 0,
      onClick: onGoHome,
    },
    {
      key: 'cats' as const,
      label: 'الفئات',
      icon: LayoutGrid,
      badge: 0,
      onClick: onOpenAllCategories,
    },
    {
      key: 'cart' as const,
      label: 'السلة',
      icon: ShoppingCart,
      badge: cartCount,
      onClick: onOpenCart,
    },
    {
      key: 'notifs' as const,
      label: 'الإشعارات',
      icon: Bell,
      badge: unreadNotifs,
      onClick: onOpenNotifications,
    },
    {
      key: 'account' as const,
      label: 'حسابي',
      icon: User,
      badge: 0,
      onClick: onOpenAccount,
    },
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.key === activeKey)
  );

  return (
    <div className="pointer-events-none fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] inset-x-0 z-40 px-2 sm:px-3 lg:hidden">
      <div className="nodsec-animated-border pointer-events-auto mx-auto w-full max-w-md rounded-[24px] sm:rounded-[26px] p-[2.5px] shadow-[0_14px_34px_rgba(0,100,100,0.24)]">
        <nav
          aria-label="شريط التنقل السفلي للهاتف"
          className="relative rounded-[21.5px] sm:rounded-[23.5px] bg-white/95 px-1 sm:px-1.5 py-1.5 backdrop-blur-xl"
        >
          {/* Smooth sliding pill highlight behind active tab */}
          <span
            aria-hidden="true"
            style={{
              right: `calc(${activeIndex * 20}% + 4px)`,
              width: 'calc(20% - 8px)',
            }}
            className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-2xl border border-[#6CBE45]/35 bg-gradient-to-b from-[#E9F5E3] to-[#F3FAF7] shadow-xs transition-all duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          />

          <div className="relative z-10 grid grid-cols-5 items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.key === activeKey;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex flex-col items-center justify-center gap-1 py-1 transition-transform duration-150 active:scale-90"
                >
                  <span
                    className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'nodsec-icon-active bg-gradient-to-br from-[#6CBE45] to-[#006464] text-white shadow-[0_8px_18px_rgba(108,190,69,0.42)] ring-2 ring-white'
                        : 'bg-[#F3F7F4] text-[#006464] group-hover:-translate-y-0.5 group-hover:bg-[#E9F5E3] group-hover:text-[#6CBE45]'
                    }`}
                  >
                    <Icon
                      className="h-4 w-4 sm:h-[18px] sm:w-[18px] transition-transform duration-200 group-hover:scale-110"
                      strokeWidth={isActive ? 2.4 : 2.1}
                    />
                    {item.badge > 0 && (
                      <span
                        className={`font-tabular absolute -top-1.5 -left-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-extrabold text-white ring-2 ring-white shadow-xs ${
                          item.key === 'notifs'
                            ? 'bg-[#EF4444] nodsec-badge-pop'
                            : 'bg-[#006464] nodsec-badge-pop'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </span>

                  <span
                    className={`text-[9.5px] sm:text-[10px] leading-none transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? 'font-extrabold text-[#006464]'
                        : 'font-bold text-[#475467] group-hover:text-[#006464]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
