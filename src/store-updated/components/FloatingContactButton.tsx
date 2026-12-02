import { useEffect, useRef, useState } from 'react';
import { MessageCircle, PhoneCall, X } from 'lucide-react';

const PHARMACY_PHONE_DISPLAY = '772070207';
const PHARMACY_PHONE_TEL = '+967772070207';
const PHARMACY_WHATSAPP_URL = 'https://wa.me/967772070207';

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed left-3.5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-40 sm:left-4 lg:bottom-6 lg:left-6"
    >
      {isOpen && (
        <div
          role="dialog"
          aria-label="خيارات التواصل مع الصيدلية"
          className="nodsec-dropdown-in absolute bottom-16 left-0 w-64 rounded-2xl border border-[#EAECF0] bg-white p-3.5 shadow-[0_18px_40px_rgba(0,100,100,0.22)]"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-[#F2F4F7] pb-2">
            <div>
              <p className="text-xs font-extrabold text-[#1F242D]">
                تواصل مع الصيدلية
              </p>
              <p
                dir="ltr"
                className="font-tabular mt-0.5 text-[11px] font-bold text-[#006464]"
              >
                {PHARMACY_PHONE_DISPLAY}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="إغلاق نافذة التواصل"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F7F8FA] text-[#667085] transition-colors hover:bg-[#EAECF0] hover:text-[#1F242D]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={PHARMACY_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-2.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-md active:scale-98"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div className="text-right">
                <span className="block text-xs font-extrabold leading-tight">
                  تواصل عبر واتساب
                </span>
                <span className="block text-[10px] font-medium text-white/90">
                  رد فوري من الصيدلي
                </span>
              </div>
            </a>

            <a
              href={`tel:${PHARMACY_PHONE_TEL}`}
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-2.5 rounded-xl bg-[#006464] px-3 py-2.5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#004F4F] hover:shadow-md active:scale-98"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <PhoneCall className="h-4 w-4" />
              </span>
              <div className="text-right">
                <span className="block text-xs font-extrabold leading-tight">
                  اتصال مباشر بالصيدلية
                </span>
                <span
                  dir="ltr"
                  className="font-tabular block text-[10px] font-medium text-white/90"
                >
                  {PHARMACY_PHONE_DISPLAY}
                </span>
              </div>
            </a>
          </div>
        </div>
      )}

      <div className="relative">
        <span
          aria-hidden="true"
          className="nodsec-pulse-glow pointer-events-none absolute -inset-1 rounded-2xl bg-[#25D366]/35 blur-sm"
        />
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="الاتصال والتواصل واتساب مع الصيدلية"
          className="relative flex h-12 items-center gap-2 rounded-2xl border-2 border-white bg-gradient-to-br from-[#25D366] via-[#128C7E] to-[#006464] px-3.5 text-white shadow-[0_10px_24px_rgba(0,100,100,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(37,211,102,0.38)] active:scale-95"
        >
          {isOpen ? (
            <X className="h-5 w-5 shrink-0" />
          ) : (
            <div className="flex items-center gap-1.5">
              <MessageCircle className="h-5 w-5 shrink-0" />
              <PhoneCall className="h-4 w-4 shrink-0 opacity-90" />
            </div>
          )}
          <span className="text-xs font-extrabold whitespace-nowrap">
            تواصل معنا
          </span>
        </button>
      </div>
    </div>
  );
}
